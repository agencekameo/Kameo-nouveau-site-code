import type { Realisation } from '@/content/en/realisations';
import { enHref } from '@/lib/i18n';
import { clampText } from '@/lib/text';

/* English mirror of src/lib/realisation-seo.ts. Titles: “<project>: <service> | Kameo”, the service being
   normalized from the `service` field, “website” taking priority. */
const NORMALISE: Record<string, string> = {
  website: 'website design',
  'art direction': 'art direction',
  logo: 'logo design',
};
const len = (s: string) => Array.from(s).length;

export function realisationTitle(r: Realisation): string {
  const parts = r.service.split(',').map((x) => x.trim().toLowerCase());
  let lib = '';
  if (parts.includes('website')) lib = NORMALISE['website'];
  else for (const p of parts) if (NORMALISE[p]) { lib = NORMALISE[p]; break; }
  if (lib) {
    const withBrand = `${r.title}: ${lib} | Kameo`;
    if (len(withBrand) <= 60) return withBrand;
    const noBrand = `${r.title}: ${lib}`;
    if (len(noBrand) <= 60) return noBrand;
  }
  return `${r.title} | Kameo`;
}

/* Meta description taken from the project summary. */
export function realisationDescription(r: Realisation): string {
  return r.description ? clampText(r.description, 158) : `${r.title}, a project delivered by the Kameo agency.`;
}

/* Related services (“A similar project?” block): derived from the project's verified data (technologies,
   redesign, services actually delivered), never from free text. Three at most, linking to English pages. */
export function relatedServices(r: Realisation): [string, string, string][] {
  const tech = r.technologies ?? [];
  const prestations = r.service.toLowerCase().split(',').map((x) => x.trim());
  const out = new Map<string, [string, string]>();
  const add = (path: string, label: string, desc: string) => !out.has(path) && out.set(path, [label, desc]);
  if (r.refonte) add('/refonte-wordpress/', 'WordPress website redesign', 'Modernize without losing your SEO');
  if (tech.includes('WooCommerce') || tech.includes('Shopify'))
    add('/creation-site-ecommerce/', 'E-commerce website design', 'Custom online store, optimized checkout');
  if (tech.includes('WordPress'))
    add('/creation-site-wordpress/', 'WordPress website design', 'Custom business website, SEO included');
  if (!out.has('/creation-site-wordpress/') && !out.has('/creation-site-ecommerce/') && prestations.includes('website'))
    add('/', 'Website design', 'Custom business website or online store');
  if (prestations.some((p) => p === 'art direction' || p === 'logo'))
    add('/expertises-branding/', 'Branding and visual identity', 'Logo, brand guidelines, art direction');
  if (prestations.some((p) => /^(motion|video)/u.test(p)))
    add('/expertises-motion/', 'Motion design', 'Brand animations and videos');
  if (tech.includes('WordPress')) add('/agence-wordpress-paris/', 'WordPress agency in Paris', 'Design, redesign and maintenance');
  if (!out.size) add('/', 'Website design', 'Custom business website or online store');
  return Array.from(out.entries())
    .slice(0, 3)
    .map(([p, [l, d]]) => [enHref(p), l, d]);
}
