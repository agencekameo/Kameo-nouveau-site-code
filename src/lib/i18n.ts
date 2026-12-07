/**
 * Version anglaise du site (décembre 2026) : toutes les pages anglaises vivent sous /en/, avec des adresses
 * traduites. Cette table relie chaque page française à sa page anglaise : liens de changement de langue,
 * balises hreflang (Google) et sitemap. Une page française absente de la table n'a pas de version anglaise
 * (blog, landings publicitaires, recherche) : le sélecteur de langue mène alors à l'accueil de l'autre langue.
 */
import { abs } from './site';

export type Lang = 'fr' | 'en';

/** Mise en ligne de la version anglaise : date de publication des pages /en/ (données structurées, sitemap, IndexNow). */
export const EN_PUBLISHED = '2026-12-07T10:00:00+00:00';

/** Page française → page anglaise. Les réalisations gardent leur slug : /realisations/x/ → /en/portfolio/x/. */
export const EN_PATHS: Record<string, string> = {
  '/': '/en/',
  '/agence-geo/': '/en/geo-agency/',
  '/audit-geo/': '/en/geo-audit/',
  '/accompagnement-geo/': '/en/geo-support/',
  '/glossaire-geo/': '/en/geo-glossary/',
  '/test-visibilite-ia/': '/en/ai-visibility-test/',
  '/agence-wordpress-paris/': '/en/wordpress-agency-paris/',
  '/creation-site-wordpress/': '/en/wordpress-website-design/',
  '/refonte-wordpress/': '/en/wordpress-redesign/',
  '/maintenance-wordpress/': '/en/wordpress-maintenance/',
  '/creation-site-ecommerce/': '/en/ecommerce-website-design/',
  '/developpement-sur-mesure/': '/en/custom-development/',
  '/creation-saas-ia/': '/en/ai-saas-development/',
  '/creation-marketplace/': '/en/marketplace-development/',
  '/creation-crm-sur-mesure/': '/en/custom-crm-development/',
  '/expertises-branding/': '/en/branding/',
  '/expertises-motion/': '/en/motion-design/',
  '/notre-agence/': '/en/about/',
  '/benjamin-dayan/': '/en/benjamin-dayan/',
  '/contact/': '/en/contact/',
  '/realisations/': '/en/portfolio/',
  '/realisations/wordpress/': '/en/portfolio/wordpress/',
  '/mentions-legales/': '/en/legal-notice/',
  '/politique-de-confidentialite/': '/en/privacy-policy/',
};

const FR_PATHS: Record<string, string> = Object.fromEntries(Object.entries(EN_PATHS).map(([fr, en]) => [en, fr]));

const withSlash = (p: string) => (p.endsWith('/') ? p : p + '/');

export const isEnPath = (pathname: string) => pathname === '/en' || pathname.startsWith('/en/');
export const langOf = (pathname: string): Lang => (isEnPath(pathname) ? 'en' : 'fr');

/** Page anglaise d'une page française, ou undefined s'il n'y en a pas. */
export function toEn(frPath: string): string | undefined {
  const p = withSlash(frPath);
  if (EN_PATHS[p]) return EN_PATHS[p];
  const m = p.match(/^\/realisations\/([^/]+)\/$/);
  return m ? `/en/portfolio/${m[1]}/` : undefined;
}

/** Page française d'une page anglaise, ou undefined. */
export function toFr(enPath: string): string | undefined {
  const p = withSlash(enPath);
  if (FR_PATHS[p]) return FR_PATHS[p];
  const m = p.match(/^\/en\/portfolio\/([^/]+)\/$/);
  return m ? `/realisations/${m[1]}/` : undefined;
}

/** Même page dans l'autre langue ; à défaut, l'accueil de l'autre langue (sélecteur de langue). */
export function switchPath(pathname: string): string {
  return isEnPath(pathname) ? toFr(pathname) ?? '/' : toEn(pathname) ?? '/en/';
}

/** Balises hreflang d'une page qui existe dans les deux langues (le français reste la version par défaut). */
export function hreflang(path: string): Record<string, string> | undefined {
  const fr = isEnPath(path) ? toFr(path) : withSlash(path);
  const en = isEnPath(path) ? withSlash(path) : toEn(path);
  if (!fr || !en) return undefined;
  return { 'fr-FR': abs(fr), en: abs(en), 'x-default': abs(fr) };
}

/** Lien vers une page française depuis une page anglaise : sa version anglaise si elle existe. */
export const enHref = (frPath: string) => toEn(frPath) ?? frPath;
