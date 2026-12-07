import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { GeoCta } from '@/components/geo/en/GeoBlocks';
import { GLOSSAIRE, GLOSSAIRE_MAJ, GLOSSAIRE_TERMS } from '@/content/en/geo-glossaire';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { abs } from '@/lib/site';
import css from '@/styles/pages/geo';

/* Version anglaise de /glossaire-geo/. */
const PATH = '/en/geo-glossary/';
const N = GLOSSAIRE_TERMS.length;
const TITLE = `GEO Glossary: ${N} AI Search Optimization Terms Explained | Kameo`;
const DESCRIPTION = `GEO and AI search glossary: ${N} short, sourced definitions to understand how ChatGPT and other AI tools choose which businesses to cite.`;
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'GEO agency', path: '/en/geo-agency/' },
  { name: 'GEO glossary', path: PATH },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const MAJ = new Date(GLOSSAIRE_MAJ + 'T12:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

/* DefinedTermSet: each term has its own anchor on the page. */
function glossarySchema(): object {
  const url = abs(PATH);
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': url + '#glossaire',
    name: 'GEO glossary',
    description: DESCRIPTION,
    url,
    inLanguage: 'en',
    hasDefinedTerm: GLOSSAIRE_TERMS.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${url}#${t.id}`,
      name: t.name,
      description: plain(t.def),
      url: `${url}#${t.id}`,
      inDefinedTermSet: { '@id': url + '#glossaire' },
    })),
  };
}

export default function GeoGlossaryPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              GEO glossary <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              GEO glossary: <br />
              <span className="page-hero__title-muted">the vocabulary of AI search, explained simply</span>
            </h1>
            <p className="page-hero__text">
              {N} short definitions to understand how ChatGPT, Gemini and other AI tools choose the businesses they cite.
              Dated, sourced figures, updated on {MAJ}.
            </p>
          </div>
        </section>

        {/* ============ CONTENTS ============ */}
        <section className="geo-brief" aria-label="Glossary contents">
          <div className="container">
            <nav className="glo-index">
              {GLOSSAIRE.map((g) => (
                <div key={g.id}>
                  <p className="glo-index__title">
                    <a href={`#${g.id}`}>{g.title}</a>
                  </p>
                  <ul className="glo-index__list">
                    {g.terms.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`}>{t.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </section>

        {/* ============ DEFINITIONS ============ */}
        <section className="geo-section geo-section--soft">
          <div className="container">
            {GLOSSAIRE.map((g) => (
              <div className="glo-group" key={g.id} id={g.id}>
                <h2 className="glo-group__title">{g.title}</h2>
                {g.terms.map((t) => (
                  <div className="glo-term" id={t.id} key={t.id}>
                    <h3 className="glo-term__name">{t.name}</h3>
                    <p className="glo-term__def" dangerouslySetInnerHTML={{ __html: t.def }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <GeoCta
          title="From theory to practice"
          text="Free express diagnostic: in a 30-minute video call, we ask AI tools 5 of your customers’ questions live and tell you where to start."
          secondary={{ href: '/en/geo-audit/', label: 'See the GEO audit' }}
        />
      </main>

      <JsonLd data={[...themeSchemas({ path: PATH, crumbs: CRUMBS, lang: 'en' }), glossarySchema(), websiteGraph({ path: PATH, title: TITLE })]} />
    </>
  );
}
