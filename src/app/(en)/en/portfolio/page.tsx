import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import RealisationCard from '@/components/RealisationCard';
import { REALISATIONS } from '@/content/en/realisations';
import { pageMetadata } from '@/lib/seo';
import { itemListSchema, themeSchemas, websiteGraph, type Crumb } from '@/lib/schema';

const PATH = '/en/portfolio/';
const TITLE = 'Kameo portfolio, GEO and web agency: our client work';
const DESCRIPTION = `Portfolio of the Kameo agency: ${REALISATIONS.length} client projects in web, branding and motion design. SMEs, startups and premium brands supported successfully.`;
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/en/' },
  { name: 'Portfolio', path: '/en/portfolio/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function PortfolioPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="real-hero">
          <div className="container">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Portfolio <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="real-hero__title">
              Ideas turned <br />
              into real-world success{' '}
            </h1>
            <p className="real-hero__desc">Explore our projects, where creative boldness meets measurable performance.</p>
            <p className="real-hero__desc" style={{ marginTop: '12px' }}>
              <Link href="/en/portfolio/wordpress/" style={{ fontWeight: 700, color: 'var(--c-ink)' }}>
                See only our WordPress websites →
              </Link>
            </p>
          </div>
        </section>
        {/* ============ PROJECT GRID ============ */}
        <section className="real-grid-section">
          <div className="container">
            <div className="real-grid">
              {REALISATIONS.map((r) => (
                <RealisationCard key={r.slug} r={r} detailed lang="en" />
              ))}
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
                REALISATIONS.map((r) => ({ path: `/en/portfolio/${r.slug}/`, name: r.title })),
                { path: PATH, name: 'Kameo portfolio', lang: 'en' },
              ),
            ],
          }),
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
