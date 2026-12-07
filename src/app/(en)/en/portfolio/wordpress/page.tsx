import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import RealisationCard from '@/components/RealisationCard';
import { REALISATIONS, constructionWordPress, technologyLabel } from '@/content/en/realisations';
import { PROOF } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';
import { itemListSchema, themeSchemas, websiteGraph, type Crumb } from '@/lib/schema';

/**
 * English version of /realisations/wordpress/: projects built with WordPress, same order and data as the
 * French page (industry and technologies come from src/content/en/realisations.ts).
 */
const ORDRE = [
  'medical-market', 'dronespec', 'defikart', 'axistone-capital', 'les-cars-du-plateau', 'imperatrice-developpement',
  'casajaia', 'sed-paris', 'villa-de-luxe-bonifacio', 'wineguide', 'claimz', 'agence-marnat', 'qunfil', 'ohvale',
  'paris-production-services',
];
const rang = (slug: string) => (ORDRE.includes(slug) ? ORDRE.indexOf(slug) : ORDRE.length);

const SITES = REALISATIONS.filter((r) => r.technologies?.includes('WordPress'))
  .sort((a, b) => rang(a.slug) - rang(b.slug) || a.order - b.order)
  .map((r) => ({
    slug: r.slug,
    r,
    secteur: r.secteur ?? '',
    shop: !!r.technologies?.includes('WooCommerce'),
    construction: constructionWordPress(r),
  }));
const N = SITES.length;
const N_ELEMENTOR = SITES.filter((s) => s.construction === 'Elementor Pro').length;
const N_CODE = SITES.filter((s) => s.construction === 'Thème codé sur mesure').length;
const N_SHOPS = SITES.filter((s) => s.shop).length;

const PATH = '/en/portfolio/wordpress/';
const TITLE = `Paris WordPress agency portfolio: ${N} sites delivered | Kameo`;
const DESCRIPTION = `${N} WordPress websites delivered by Kameo: business sites and WooCommerce stores, built with Elementor Pro or a custom-coded theme, with industry and case study.`;
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/en/' },
  { name: 'Portfolio', path: '/en/portfolio/' },
  { name: 'WordPress websites', path: PATH },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const css = `
  .rwp-hero .real-hero__desc { max-width: 640px; font-size: 16px; }
  .rwp-facts { padding: 0 0 clamp(40px, 5vw, 64px); }
  .rwp-title { font-family: var(--ff-heading); font-size: clamp(24px, 3vw, 32px); font-weight: 900; letter-spacing: -.02em; line-height: 1.2; color: var(--c-ink); text-align: center; margin: 0 0 12px; }
  .rwp-lead { max-width: 660px; margin: 0 auto 28px; text-align: center; font-size: 15.5px; line-height: 1.6; color: var(--c-muted-2); }
  .rwp-lead a { color: var(--c-ink); font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }
  .rwp-table-wrap { max-width: 1000px; margin: 0 auto; overflow-x: auto; background: #fff; border: 1px solid rgba(15,17,21,.08); border-radius: 18px; }
  .rwp-table { width: 100%; min-width: 680px; border-collapse: collapse; font-size: 14.5px; }
  .rwp-table th, .rwp-table td { padding: 13px 18px; text-align: left; vertical-align: middle; border-bottom: 1px solid rgba(15,17,21,.06); }
  .rwp-table th { background: #F9FAFB; font-size: 12px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: rgba(15,17,21,.55); }
  .rwp-table tr:last-child td { border-bottom: 0; }
  .rwp-table td a { color: var(--c-ink); font-weight: 700; text-decoration: none; }
  .rwp-table td a:hover { color: var(--c-accent); }
  .rwp-table td .rwp-ext { font-weight: 500; color: rgba(15,17,21,.55); font-size: 13.5px; }
  .rwp-tag { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12.5px; font-weight: 600; white-space: nowrap; background: rgba(225,75,137,.08); color: #E14B89; }
  .rwp-tag--code { background: rgba(15,17,21,.06); color: var(--c-ink); }
  .rwp-cta { padding: 0 0 clamp(60px, 8vw, 100px); text-align: center; }
  .rwp-cta__links { display: flex; flex-wrap: wrap; gap: 14px 22px; align-items: center; justify-content: center; }
  .rwp-cta__link { font-weight: 700; color: var(--c-ink); }
  @media (max-width: 640px) {
    .rwp-table { min-width: 0; }
    .rwp-table thead { display: none; }
    .rwp-table tbody, .rwp-table tr, .rwp-table td { display: block; }
    .rwp-table tr { padding: 14px 16px; border-bottom: 1px solid rgba(15,17,21,.06); }
    .rwp-table tr:last-child { border-bottom: 0; }
    .rwp-table td { padding: 2px 0; border: 0; }
    .rwp-table td:first-child { font-size: 16px; margin-bottom: 4px; }
    .rwp-table td[data-label]::before { content: attr(data-label) ': '; color: rgba(15,17,21,.5); }
    .rwp-table td .rwp-tag { margin: 6px 0 4px; }
  }
`;

export default function PortfolioWordPressPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="real-hero rwp-hero">
          <div className="container">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              WordPress portfolio <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="real-hero__title">WordPress portfolio: {N} websites delivered by Kameo</h1>
            <p className="real-hero__desc">
              Business websites and WooCommerce stores designed by our WordPress agency, with Elementor Pro or a
              custom-coded theme. Kameo has delivered more than {PROOF.projetsTotal} websites since 2023, about three quarters
              of them on WordPress.
            </p>
          </div>
        </section>
        {/* ============ TABLE ============ */}
        <section className="rwp-facts">
          <div className="container">
            <h2 className="rwp-title">The {N} websites at a glance</h2>
            <p className="rwp-lead">
              Of these {N} websites, {N_ELEMENTOR} are built with Elementor Pro and {N_CODE} on a custom-coded theme;{' '}
              {N_SHOPS} are WooCommerce stores. Published result: in the six months after its launch,{' '}
              <Link href="/en/portfolio/medical-market/">Medical Market</Link> increased its Google clicks tenfold (measured
              in Google Search Console) and its online orders by 20%.
            </p>
            <div className="rwp-table-wrap">
              <table className="rwp-table">
                <thead>
                  <tr>
                    <th scope="col">Client</th>
                    <th scope="col">Industry</th>
                    <th scope="col">Website type</th>
                    <th scope="col">Build</th>
                    <th scope="col">Website</th>
                  </tr>
                </thead>
                <tbody>
                  {SITES.map((s) => (
                    <tr key={s.slug}>
                      <td>
                        <Link href={`/en/portfolio/${s.slug}/`}>{s.r.title}</Link>
                      </td>
                      <td data-label="Industry">{s.secteur}</td>
                      <td data-label="Type">{s.shop ? 'WooCommerce store' : 'Business website'}</td>
                      <td>
                        {s.construction && (
                          <span className={s.construction === 'Elementor Pro' ? 'rwp-tag' : 'rwp-tag rwp-tag--code'}>
                            {technologyLabel(s.construction)}
                          </span>
                        )}
                      </td>
                      <td>
                        <a className="rwp-ext" href={s.r.siteUrl} target="_blank" rel="noopener">
                          {s.r.siteUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ GRID ============ */}
        <section className="real-grid-section">
          <div className="container">
            <div className="real-grid">
              {SITES.map((s) => (
                <RealisationCard key={s.slug} r={s.r} detailed lang="en" />
              ))}
            </div>
          </div>
        </section>
        {/* ============ NEXT STEP ============ */}
        <section className="rwp-cta">
          <div className="container">
            <h2 className="rwp-title">Planning a WordPress project?</h2>
            <p className="rwp-lead">
              Landing pages from €1,299 excl. VAT, business websites from €1,999 excl. VAT, WooCommerce stores from
              €2,999.99 excl. VAT. Quote within 24 hours.
            </p>
            <div className="rwp-cta__links">
              <Link href="/en/contact/" className="btn btn--primary">
                Request a quote
              </Link>
              <Link href="/en/wordpress-agency-paris/#tarifs" className="rwp-cta__link">
                See our WordPress pricing
              </Link>
              <Link href="/en/portfolio/" className="rwp-cta__link">
                Our full portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
      <JsonLd
        data={[
          ...themeSchemas({
            path: PATH,
            crumbs: CRUMBS,
            lang: 'en',
            extra: [
              itemListSchema(
                SITES.map((s) => ({ path: `/en/portfolio/${s.slug}/`, name: s.r.title })),
                { path: PATH, name: 'Kameo WordPress projects', lang: 'en' },
              ),
            ],
          }),
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
