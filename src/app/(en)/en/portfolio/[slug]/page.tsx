import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import RealisationCard from '@/components/RealisationCard';
import { REALISATIONS, getRealisation, prestations, technologyLabel, type Img, type Realisation } from '@/content/en/realisations';
import { enHref } from '@/lib/i18n';
import { realisationDescription, realisationTitle, relatedServices } from '@/lib/en/realisation-seo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, type Crumb } from '@/lib/schema';
import { CONTACT, SITE_URL, abs } from '@/lib/site';

/* Case study, English version of src/app/(site)/realisations/[slug]/page.tsx (same projects, same logic). */

export const dynamicParams = false;
export function generateStaticParams() {
  return REALISATIONS.map((r) => ({ slug: r.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getRealisation((await params).slug);
  if (!r) return {};
  return pageMetadata({
    path: `/en/portfolio/${r.slug}/`,
    title: realisationTitle(r),
    description: realisationDescription(r),
    image: r.hero ? abs(r.hero.src) : undefined,
    imageAlt: r.title,
    imageWidth: r.hero?.width,
    imageHeight: r.hero?.height,
  });
}

const Picture = ({ img, alt }: { img: Img; alt: string }) => (
  <img src={img.src} alt={alt} loading="lazy" width={img.width} height={img.height} />
);

/* “Other projects”: same selection as the French page (the 2 most recent projects, then the 2 neighbors in the portfolio). */
const MOST_RECENT = ['defikart', 'le-101', 'medical-market', 'claimz', 'les-cars-du-plateau'];
function otherProjects(r: Realisation): Realisation[] {
  const i = REALISATIONS.findIndex((x) => x.slug === r.slug);
  const n = REALISATIONS.length;
  const recents = MOST_RECENT.map((slug) => getRealisation(slug)!);
  const voisins = i >= 0 && n > 2 ? [REALISATIONS[(i + 1) % n], REALISATIONS[(i - 1 + n) % n]] : [];
  const out: Realisation[] = [];
  for (const p of [...recents.filter((x) => x.slug !== r.slug).slice(0, 2), ...voisins, ...recents]) {
    if (p && p.slug !== r.slug && !out.some((q) => q.slug === p.slug)) out.push(p);
  }
  return out.slice(0, 4);
}

/* “See also” line of the “Project at a glance” block: offers matching the project, derived only from verified data. */
function offerLinks(r: Realisation): [string, string][] {
  const tech = r.technologies ?? [];
  const wp = tech.includes('WordPress');
  const out: [string, string][] = [];
  if (wp && r.refonte) out.push(['/refonte-wordpress/', 'WordPress website redesign']);
  if (tech.includes('WooCommerce') || tech.includes('Shopify')) out.push(['/creation-site-ecommerce/', 'E-commerce website design']);
  if (wp && !r.refonte) out.push(['/creation-site-wordpress/', 'WordPress website design']);
  if (/\b(?:art direction|logo)\b/i.test(r.service)) out.push(['/expertises-branding/', 'Branding and visual identity']);
  if (wp) out.push(['/realisations/wordpress/', 'Our other WordPress projects']);
  return out.slice(0, 3).map(([href, label]): [string, string] => [enHref(href), label]);
}

/* “Art direction, Website, Social media” → “Art direction, website, social media” (proper nouns such as Google kept). */
const prestationsPhrase = (list: string[]) =>
  list.map((p, i) => (i === 0 || /^Google\b/.test(p) ? p : p.charAt(0).toLowerCase() + p.slice(1))).join(', ');

function creativeWork(r: Realisation) {
  const url = abs(`/en/portfolio/${r.slug}/`);
  const cw: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': url + '#projet',
    name: r.title,
    url,
    inLanguage: 'en',
    creator: { '@id': SITE_URL + '/#organization' },
    provider: { '@id': SITE_URL + '/#organization' },
    datePublished: r.date,
    dateModified: r.modified,
    isPartOf: { '@type': 'CollectionPage', name: 'Portfolio', url: abs('/en/portfolio/') },
  };
  if (r.description) cw.description = r.description;
  if (r.hero) cw.image = abs(r.hero.src);
  const prest = prestations(r);
  if (prest.length) cw.about = prest;
  if (r.technologies?.length) cw.keywords = r.technologies.map(technologyLabel);
  if (r.client) cw.sourceOrganization = { '@type': 'Organization', name: r.client };
  if (r.siteUrl) cw.workExample = { '@type': 'WebSite', url: r.siteUrl };
  return cw;
}

/* Icons of the “Project at a glance” block. */
const ICONS = {
  client: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </>
  ),
  secteur: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 13h18" />
    </>
  ),
  duree: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  suivi: (
    <>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 4v5h-5" />
    </>
  ),
  refonte: (
    <>
      <path d="M4 8h14l-3.5-3.5" />
      <path d="M20 16H6l3.5 3.5" />
    </>
  ),
  prestations: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  technologies: (
    <>
      <path d="M8.5 7L3.5 12l5 5" />
      <path d="M15.5 7l5 5-5 5" />
    </>
  ),
  resultats: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 6-6.5" />
    </>
  ),
};

type BriefEntry = { key: string; label: string; icon: React.ReactNode; value: React.ReactNode };

/* Project sheet: only the data that is filled in (same layout as the French page). */
function ProjectBrief({ r }: { r: Realisation }) {
  const prest = prestations(r);
  const short: BriefEntry[] = [{ key: 'client', label: 'Client', icon: ICONS.client, value: r.client || r.title }];
  if (r.secteur) short.push({ key: 'secteur', label: 'Industry', icon: ICONS.secteur, value: r.secteur });
  if (r.duree) short.push({ key: 'duree', label: 'Turnaround time', icon: ICONS.duree, value: r.duree });
  if (r.suivi) short.push({ key: 'suivi', label: 'Support after launch', icon: ICONS.suivi, value: r.suivi });
  const long: BriefEntry[] = [];
  if (r.refonte) long.push({ key: 'refonte', label: 'Project type', icon: ICONS.refonte, value: r.refonte });
  if (prest.length)
    long.push({ key: 'prestations', label: 'What Kameo delivered', icon: ICONS.prestations, value: prestationsPhrase(prest) });
  if (r.technologies?.length)
    long.push({
      key: 'technologies',
      label: 'Technologies',
      icon: ICONS.technologies,
      value: (
        <ul className="proj-meta__tags">
          {r.technologies.flatMap((t, i) => [i > 0 ? ' ' : null, <li className="proj-meta__tag" key={t}>{technologyLabel(t)}</li>])}
        </ul>
      ),
    });
  const links = offerLinks(r);
  return (
    <section className="proj-brief" aria-labelledby="projet-en-bref">
      <h2 className="proj-brief__title" id="projet-en-bref">
        Project at a glance
      </h2>
      <dl className="proj-meta">
        {short.map((e) => (
          <BriefItem key={e.key} entry={e} span={Math.floor(12 / short.length)} />
        ))}
        {long.map((e) => (
          <BriefItem key={e.key} entry={e} span={Math.floor(12 / long.length)} />
        ))}
        {r.resultats && r.resultats.length > 0 && (
          <BriefItem
            entry={{ key: 'resultats', label: 'Measured results', icon: ICONS.resultats, value: <Results r={r} /> }}
            span={12}
            className="proj-meta__item--results"
          />
        )}
      </dl>
      {links.length > 0 && (
        <p className="proj-links">
          <span className="proj-links__label">See also:</span>
          {links.map(([href, label]) => (
            <Fragment key={href}>
              {' '}
              <Link href={href} className="proj-links__link">
                {label}
              </Link>
            </Fragment>
          ))}
        </p>
      )}
    </section>
  );
}

function BriefItem({ entry, span, className }: { entry: BriefEntry; span: number; className?: string }) {
  return (
    <div
      className={className ? `proj-meta__item ${className}` : 'proj-meta__item'}
      style={{ '--span': span } as React.CSSProperties}
    >
      <dt className="proj-meta__label">
        <span className="proj-meta__icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {entry.icon}
          </svg>
        </span>
        {entry.label}
      </dt>
      <dd className="proj-meta__value">{entry.value}</dd>
    </div>
  );
}

/* Measured results: figures, measurement period and source, then the tool screenshot when there is one. */
function Results({ r }: { r: Realisation }) {
  return (
    <div className="proj-results">
      <div className="proj-results__main">
        <ul className="proj-results__list">
          {r.resultats!.map((x) => (
            <li className="proj-results__item" key={x.libelle}>
              <span className="proj-results__value">{x.valeur}</span>{' '}
              <span className="proj-results__label">{x.libelle}</span>
              {x.detail && (
                <>
                  {' '}
                  <span className="proj-results__detail">({x.detail})</span>
                </>
              )}
            </li>
          ))}
        </ul>
        {(r.periodeResultats || r.sourceResultats) && (
          <p className="proj-results__note">
            {r.periodeResultats && <>Measurement period: {r.periodeResultats}.</>}
            {r.periodeResultats && r.sourceResultats && ' '}
            {r.sourceResultats && <>Source: {r.sourceResultats}.</>}
          </p>
        )}
      </div>
      {r.preuveResultats && (
        <figure className="proj-results__proof">
          <img
            src={r.preuveResultats.img.src}
            alt={r.preuveResultats.legende}
            loading="lazy"
            width={r.preuveResultats.img.width}
            height={r.preuveResultats.img.height}
          />
          <figcaption>{r.preuveResultats.legende}</figcaption>
        </figure>
      )}
    </div>
  );
}

export default async function PortfolioProjectPage({ params }: Props) {
  const r = getRealisation((await params).slug);
  if (!r) notFound();
  const path = `/en/portfolio/${r.slug}/`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/en/' },
    { name: 'Portfolio', path: '/en/portfolio/' },
    { name: r.title, path },
  ];
  const others = otherProjects(r);
  const related = relatedServices(r);

  return (
    <>
      <Breadcrumb items={crumbs} lang="en" />
      <main id="main">
        <div className="container">
          <Link href="/en/portfolio/" className="proj-back">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
            Back to portfolio{' '}
          </Link>
          {/* ── Project card ── */}
          <div className="proj-card">
            <div className="proj-card__top">
              <h1 className="proj-header__title">{r.title}</h1>
              {r.description && <p className="proj-header__desc">{r.description}</p>}
              {r.siteUrl && (
                <a href={r.siteUrl} className="proj-header__cta" target="_blank" rel="noopener">
                  Visit the website{' '}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" />
                  </svg>
                </a>
              )}
            </div>
            {r.hero && (
              <div className="proj-hero">
                <img src={r.hero.src} alt={`${r.title}, project preview`} fetchPriority="high" decoding="sync" width={r.hero.width} height={r.hero.height} />
              </div>
            )}
            {/* Project at a glance */}
            <ProjectBrief r={r} />
          </div>
        </div>
        {/* ── Content sections ── */}
        <div className="container">
          {r.sections.map((sec, idx) =>
            idx === 2 ? (
              <TextOnly key={idx} sec={sec} solo={r.solo} title={r.title} />
            ) : (
              <div className="proj-section-stack" key={idx}>
                {(sec.title || sec.body) && (
                  <div className="proj-section-stack__text">
                    {sec.title && <h2 className="proj-section__title">{sec.title}</h2>}
                    {sec.body && <p className="proj-section__body">{sec.body}</p>}
                  </div>
                )}
                {(sec.img1 || sec.img2) && (
                  <div className="proj-section-stack__imgs">
                    {sec.img1 && (
                      <div className="proj-section-stack__img">
                        <Picture img={sec.img1} alt={r.title} />
                      </div>
                    )}
                    {sec.img2 && (
                      <div className="proj-section-stack__img">
                        <Picture img={sec.img2} alt={r.title} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            ),
          )}
          {/* Client quote (translated from French) */}
          {r.quote && (
            <div className="proj-section-stack__text" style={{ margin: 'clamp(40px,5vw,72px) auto clamp(40px,5vw,64px)' }}>
              <blockquote className="proj-quote">
                <p className="proj-quote__text">{r.quote}</p>
                {r.quoteAuthor && <p className="proj-quote__author">{r.quoteAuthor}</p>}
              </blockquote>
            </div>
          )}
          {/* Full-width final image */}
          {r.fullImg && (
            <div className="proj-fullimg" style={{ marginBottom: '0' }}>
              <Picture img={r.fullImg} alt={`${r.title}, full image`} />
            </div>
          )}
        </div>
        {/* ── CTA ── */}
        <div className="container">
          <div className="proj-page-cta">
            <a href={CONTACT.calendly} target="_blank" rel="noopener" className="proj-page-cta__btn">
              Book a free call with us{' '}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 11L11 3M11 3H6M11 3V8" />
              </svg>
            </a>
          </div>
        </div>
        {/* ── Other projects ── */}
        <div className="container">
          <section className="proj-other">
            <h2 className="proj-other__head">Other projects</h2>
            <div className="proj-other__grid">
              {others.map((o) => (
                <RealisationCard key={o.slug} r={o} lang="en" />
              ))}
            </div>
          </section>
        </div>
        {/* ── Related services ── */}
        <section className="proj-related">
          <div className="container">
            <h2 className="proj-related__head">A similar project?</h2>
            <p className="proj-related__intro">
              Our services for a comparable project. Let’s talk about yours: a free, no-commitment 30-minute discovery
              call.
            </p>
            <div className="proj-related__grid">
              {related.map(([href, label, desc]) => (
                <Link href={href} className="proj-related__card" key={href}>
                  <span className="proj-related__card-title">{label}</span>
                  <span className="proj-related__card-desc">{desc}</span>
                  <span className="proj-related__card-arrow" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <JsonLd
        data={[
          ...themeSchemas({ path, crumbs, lang: 'en' }),
          creativeWork(r),
        ]}
      />
    </>
  );
}

/* Third section: full-width solo image, then text only. */
function TextOnly({ sec, solo, title }: { sec: Realisation['sections'][number]; solo: Img | null; title: string }) {
  return (
    <>
      {solo && (
        <div className="proj-section-stack__imgs" style={{ marginBottom: '16px' }}>
          <div className="proj-section-stack__img" style={{ gridColumn: '1/-1', aspectRatio: '4/3' }}>
            <Picture img={solo} alt={title} />
          </div>
        </div>
      )}
      <div className="proj-section-stack__text" style={{ margin: 'clamp(40px,5vw,72px) auto clamp(40px,5vw,64px)' }}>
        {sec.title && <h2 className="proj-section__title">{sec.title}</h2>}
        {sec.body && <p className="proj-section__body">{sec.body}</p>}
      </div>
    </>
  );
}
