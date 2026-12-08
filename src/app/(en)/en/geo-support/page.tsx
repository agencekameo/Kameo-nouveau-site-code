import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import {
  GeoCta,
  GeoEngines,
  GeoFaq,
  GeoFiche,
  GeoHeroActions,
  GeoMaj,
  GeoMidCta,
  GeoOfferCard,
  GeoPromoBanner,
  GeoTerms,
  faqSchema,
} from '@/components/geo/en/GeoBlocks';
import {
  GEO_ENGAGEMENTS,
  GEO_ENGINES,
  GEO_MIN_MONTHS,
  GEO_PROMO,
  GEO_QUESTIONS,
  GEO_RAPPORT,
  auditsGeo,
  euros,
  faqAccompagnement,
  fourchetteQuestions,
  grilleDecembreActive,
  nombre,
  plansGeo,
  prixApresOffre,
  prixDuJour,
  promoGeoActive,
  reponsesParMois,
} from '@/content/en/geo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import css from '@/styles/pages/geo';

/* Version anglaise de /accompagnement-geo/. */
const PATH = '/en/geo-support/';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'GEO agency', path: '/en/geo-agency/' },
  { name: 'GEO support', path: PATH },
];

/* Title and description follow the current offer (GEO_PROMO) and the price grid: computed at render time. */
const titre = () => {
  const [essentiel] = plansGeo();
  return promoGeoActive()
    ? `${GEO_PROMO.nom}: Monthly GEO Support from ${euros(prixDuJour(essentiel))} excl. VAT/Month | Kameo`
    : `Monthly GEO Support from ${euros(prixDuJour(essentiel))} excl. VAT/Month, Audit Included | Kameo`;
};
const description = () => {
  const plans = plansGeo();
  const de = `3 plans from ${euros(prixDuJour(plans[0]))} to ${euros(prixDuJour(plans[2]))} excl. VAT/month, `;
  const dec = grilleDecembreActive();
  const debut = dec
    ? 'Monthly GEO support: 20 to 60 questions tracked on ChatGPT, Gemini, Perplexity and Claude.'
    : 'Monthly GEO support: monthly measurement on ChatGPT, Gemini, Perplexity and Claude, fixes and reputation building.';
  if (promoGeoActive()) return `${debut} ${de}${GEO_PROMO.nom} offer until ${GEO_PROMO.finTexte}.`;
  return `${debut} ${de}${dec ? '6-month commitment.' : 'audit included.'}`;
};

export function generateMetadata(): Metadata {
  return pageMetadata({ path: PATH, title: titre(), description: description() });
}

const REPONSES = GEO_QUESTIONS * GEO_ENGINES.length;
const YES = '✓';
const NO = '—';

/* Plan comparison: [row, Essential, Growth, Authority]; a cell is included (✓), absent (—) or described. */
type Cell = boolean | string;
type Row = [string, Cell, Cell, Cell];
/* Comparison blocks: an optional title and its rows. */
type Groupe = { titre?: string; rows: Row[] };
const ROWS_NOVEMBRE: Row[] = [
  ['Express GEO Audit and action plan included at kickoff', true, true, true],
  ['Technical fixes applied to your website', true, true, true],
  [`Monthly measurement: ${GEO_QUESTIONS} key questions × ${GEO_ENGINES.length} AI tools`, true, true, true],
  ['Results analysis and monthly report', true, true, true],
  ['Reputation strategy (listings, reviews, comparison sites)', true, true, true],
  ['Listings and profiles created, up to 3 per month', false, true, true],
  ['Listing in the directories and comparison sites AI tools consult', false, true, true],
  ['Customer review collection strategy', false, true, true],
  ['Content optimized for AI, up to 5 pieces per month', false, false, true],
  ['Monthly map of the media cited by AI tools', false, false, true],
  ['Monthly follow-up call', false, false, true],
];
/* Current grid: first what the 3 plans share, then what changes, plan by plan. */
const GROUPES_DECEMBRE: Groupe[] = [
  {
    titre: 'Included in all 3 plans',
    rows: [
      ['Technical fixes to your website', true, true, true],
      ['Indexing in Google, Bing and Brave', true, true, true],
      ['AI errors corrected at the source', true, true, true],
      ['Monthly report', true, true, true],
    ],
  },
  {
    titre: 'What increases from one plan to the next',
    rows: [
      ['Audit included at kickoff', 'Express GEO Audit', 'Complete GEO Audit', 'Extended Complete GEO Audit (60 questions, 5 competitors)'],
      ['Questions tracked on the 4 AI tools', '20', '40', '60'],
      ['Answers analyzed every month', nombre(reponsesParMois(20)), nombre(reponsesParMois(40)), nombre(reponsesParMois(60))],
      ['Competitors tracked', 'Those cited instead of you', '3, chosen with you', '5, chosen with you'],
      ['Existing pages improved every month', '3', '5', '10'],
      ['Video call', 'At kickoff and at the 3-month review', '30 minutes every month', '1 hour every month with the founder'],
    ],
  },
  {
    titre: 'Added from Growth up',
    rows: [
      ['ChatGPT listing (Business Hub)', false, true, true],
      ['New content', false, '2 per month, approved by you', '4 per month, approved by you'],
      ['Directories and review sites', 'Done by you, copy ready', '1 listing per month', '1 listing per month'],
      ['Comparison sites, media and partners', false, '3 outreach actions per month, no paid placement', '3 outreach actions per month, no paid placement'],
    ],
  },
  {
    titre: 'Added with Authority',
    rows: [
      ['Google and Bing listings', 'Done by you, copy ready', 'Done by you, copy ready', 'Created or taken over, then kept up to date'],
    ],
  },
  {
    titre: 'How to choose',
    rows: [['Who it’s for', 'One main line of business, in one area or across France', 'Up to 3 services or 3 cities', 'Up to 6 services or cities, or a highly competitive industry']],
  },
];

export default function GeoSupportPage() {
  const promo = promoGeoActive();
  const dec = grilleDecembreActive();
  const [ESSENTIEL, CROISSANCE, AUTORITE] = plansGeo();
  const [EXPRESS, COMPLET] = auditsGeo();
  const f = fourchetteQuestions();
  const groupes: Groupe[] = dec ? GROUPES_DECEMBRE : [{ rows: ROWS_NOVEMBRE }];
  const faq = faqAccompagnement();
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              GEO support <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Monthly GEO support: make progress every month <br />
              <span className="page-hero__title-muted">in AI answers</span>
            </h1>
            <p className="page-hero__text">
              Measure, fix, build authority: every month, Kameo tracks your visibility in ChatGPT, Gemini, Perplexity and
              Claude, applies the fixes to your website and builds your presence on the websites AI tools use as sources.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                {promo ? (
                  <>
                    <strong>{GEO_PROMO.nom}</strong>: from <strong>{euros(prixDuJour(ESSENTIEL))} excl. VAT/month</strong>
                  </>
                ) : (
                  <>
                    From <strong>{euros(prixDuJour(ESSENTIEL))} excl. VAT/month</strong>
                  </>
                )}
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                {dec ? 'Audit' : 'Express audit'} <strong>included</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                {dec ? (
                  <>
                    <strong>
                      {f.min} to {f.max} questions
                    </strong>{' '}
                    tracked on 4 AI tools
                  </>
                ) : (
                  <>
                    <strong>{REPONSES} answers</strong> analyzed every month
                  </>
                )}
              </span>
            </div>
            <GeoHeroActions anchor="#formules" anchorLabel="See the 3 plans" />
            <GeoEngines items={GEO_ENGINES} />
            <GeoMaj path={PATH} />
          </div>
        </section>

        {/* ============ AT A GLANCE ============ */}
        <section className="geo-brief" aria-labelledby="geo-brief-title">
          <div className="container">
            <div className="geo-brief__box">
              <div>
                <h2 className="geo-brief__label" id="geo-brief-title">
                  GEO support at a glance
                </h2>
                <p className="geo-brief__text">
                  A <strong>GEO support plan</strong> is monthly tracking of your visibility in the answers of AI tools,
                  together with the work that improves it: website fixes, presence on the platforms AI tools consult,
                  customer reviews and content.
                </p>
                <p className="geo-brief__text">
                  Kameo offers three plans: <strong>{ESSENTIEL.name}</strong> at {euros(prixDuJour(ESSENTIEL))} excl. VAT,{' '}
                  <strong>{CROISSANCE.name}</strong> at {euros(prixDuJour(CROISSANCE))} excl. VAT and{' '}
                  <strong>{AUTORITE.name}</strong> at {euros(prixDuJour(AUTORITE))} excl. VAT per month,{' '}
                  {dec ? <>with a 6-month commitment, then no commitment.</> : <>with a {GEO_MIN_MONTHS}-month minimum commitment.</>}
                  {promo && (
                    <>
                      {' '}
                      These are the {GEO_PROMO.nom} prices, for any contract signed by {GEO_PROMO.finTexte}; from{' '}
                      {GEO_PROMO.repriseTexte}: {euros(ESSENTIEL.price)}, {euros(CROISSANCE.price)} and{' '}
                      {euros(AUTORITE.price)} excl. VAT per month.
                    </>
                  )}
                </p>
              </div>
              <ul className="geo-brief__facts">
                {promo && (
                  <li>
                    <span>
                      <strong>{GEO_PROMO.nom} offer</strong>: from {euros(prixDuJour(ESSENTIEL))}&nbsp;excl. VAT/month for any
                      contract signed by {GEO_PROMO.finTexte}, price locked in for the whole commitment
                      {dec ? <>, 6&nbsp;months minimum</> : null}
                    </span>
                  </li>
                )}
                {dec ? (
                  <>
                    <li>
                      <span>
                        <strong>Audit included</strong> at kickoff (worth {euros(EXPRESS.price)} to {euros(COMPLET.price)} excl. VAT)
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>
                          {f.min} to {f.max} questions
                        </strong>{' '}
                        asked 3 times to {GEO_ENGINES.length} AI tools every two weeks
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>Indexing</strong> in Google, Bing and Brave and <strong>AI errors corrected</strong>, in all 3 plans
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>6-month commitment</strong>, then no commitment
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>Deliverables guarantee</strong>: a missing deliverable is deducted from the invoice
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>12 months for the price of 11</strong>
                      </span>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <span>
                        <strong>Express GEO Audit included</strong> at kickoff (worth {euros(EXPRESS.price)} excl. VAT)
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>
                          {GEO_QUESTIONS} questions × {GEO_ENGINES.length} AI tools
                        </strong>{' '}
                        measured every month, that is {REPONSES} answers
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>Clear monthly report</strong>: what is improving, what is slipping, who is cited instead of you
                      </span>
                    </li>
                    <li>
                      <span>
                        <strong>1 month free</strong> with any annual commitment
                      </span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ 3 PLANS ============ */}
        <section className="geo-section geo-section--soft" id="formules" aria-labelledby="geo-plans-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Pricing</span>
              <h2 className="geo-head__title" id="geo-plans-title">
                3 GEO support plans
              </h2>
              <p className="geo-head__intro">
                Make progress every month, with the audit included at kickoff. Prices excluding VAT, per month. Market
                benchmarks are in our <Link href="/blog/prix-geo/">2026 GEO pricing barometer (in French)</Link>.
              </p>
            </header>
            <GeoPromoBanner />
            <div className="geo-plans__grid">
              <GeoOfferCard offer={ESSENTIEL} />
              <GeoOfferCard offer={CROISSANCE} badge="Recommended" />
              <GeoOfferCard offer={AUTORITE} />
            </div>
            <GeoTerms />
          </div>
        </section>

        {/* ============ COMPARISON ============ */}
        <section className="geo-section" aria-labelledby="geo-compare-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Comparison</span>
              <h2 className="geo-head__title" id="geo-compare-title">
                What each plan includes
              </h2>
            </header>
            <div className="geo-table-wrap">
              <table className="geo-table geo-table--plans">
                <caption className="sr-only">
                  Comparison of the {ESSENTIEL.name}, {CROISSANCE.name} and {AUTORITE.name} plans
                </caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Service</span>
                    </th>
                    <th scope="col">{ESSENTIEL.name}</th>
                    <th scope="col" className="is-hot">
                      {CROISSANCE.name}
                    </th>
                    <th scope="col">{AUTORITE.name}</th>
                  </tr>
                </thead>
                {groupes.map((g, gi) => (
                  <tbody key={g.titre ?? gi}>
                    {g.titre && (
                      <tr className="geo-table__group">
                        <th colSpan={4} scope="rowgroup">
                          {g.titre}
                        </th>
                      </tr>
                    )}
                    {g.rows.map(([label, ...cells]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {cells.map((on, i) =>
                          typeof on === 'string' ? (
                            <td key={i} className="is-txt">
                              {on}
                            </td>
                          ) : (
                            <td key={i} className={on ? 'is-yes' : 'is-no'}>
                              <span aria-hidden="true">{on ? YES : NO}</span>
                              <span className="sr-only">{on ? 'Included' : 'Not included'}</span>
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                    {gi === groupes.length - 1 && (
                      <tr className="geo-table__price">
                        <th scope="row">Price per month</th>
                        {[ESSENTIEL, CROISSANCE, AUTORITE].map((p) => {
                          const apres = prixApresOffre(p);
                          return (
                            <td key={p.id}>
                              {euros(prixDuJour(p))} excl. VAT
                              {apres !== null && (
                                <small>
                                  {euros(apres)} from {GEO_PROMO.repriseCourte.replace(' ', ' ')}
                                </small>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    )}
                  </tbody>
                ))}
              </table>
            </div>
            {dec && (
              <p className="geo-table__note">
                {ESSENTIEL.name} and {CROISSANCE.name}: 3 actions per month for you to carry out (Google and Bing listings,
                directories, reviews), with ready-to-use copy. ChatGPT listing: if your business is eligible.
              </p>
            )}
          </div>
        </section>

        {/* ============ EVERY MONTH ============ */}
        <section className="expertise-process" aria-labelledby="process-title" style={{ background: '#F9FAFB' }}>
          <div className="container">
            <header className="expertise-process__head">
              <span className="expertise-process__eyebrow">
                <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
                Every month <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="expertise-process__title" id="process-title">
                A monthly cycle, from findings to actions
              </h2>
              <p className="expertise-process__intro">
                {`The first month starts with ${dec ? 'the audit' : 'the Express GEO Audit'} and its action plan; after that, the same cycle repeats every month.`}
              </p>
            </header>
            <ol className="expertise-process__steps">
              <li className="expertise-process__step">
                <span className="expertise-process__num">01</span>
                <h3 className="expertise-process__step-title">Measure</h3>
                <p className="expertise-process__step-text">
                  {dec
                    ? `Your ${f.min} to ${f.max} key questions asked 3 times to ChatGPT, Gemini, Perplexity and Claude, every two weeks: absent, mentioned, cited or recommended, AI by AI.`
                    : `Your ${GEO_QUESTIONS} key questions asked to ChatGPT, Gemini, Perplexity and Claude: absent, mentioned, cited or recommended, AI by AI.`}
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">02</span>
                <h3 className="expertise-process__step-title">Analyze</h3>
                <p className="expertise-process__step-text">
                  What improved or slipped, the competitors cited instead of you and the sources AI tools used.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">03</span>
                <h3 className="expertise-process__step-title">Act</h3>
                <p className="expertise-process__step-text">
                  Fixes to your website, then, depending on the plan: listings and directories, review collection, content
                  optimized for AI.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">04</span>
                <h3 className="expertise-process__step-title">Report</h3>
                <p className="expertise-process__step-text">
                  {dec
                    ? `A clear monthly report and the priorities for the next month; a video call every month with ${CROISSANCE.name} and ${AUTORITE.name}.`
                    : `A clear monthly report and the priorities for the next month; with the ${AUTORITE.name} plan, a call to discuss it.`}
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* ============ WHY THE COMMITMENT ============ */}
        <section className="geo-section" aria-labelledby="geo-time-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Commitment</span>
              <h2 className="geo-head__title" id="geo-time-title">
                {dec ? <>Why a 6-month commitment?</> : <>Why a {GEO_MIN_MONTHS}-month minimum?</>}
              </h2>
            </header>
            <div className="geo-prose">
              <p>
                AI tools don’t pick up your changes overnight: the first effects usually show 4&nbsp;to&nbsp;6&nbsp;weeks
                after the fixes. A fixed page has to be re-read by their crawlers, a new listing has to be indexed, reviews
                have to build up, and each AI refreshes its sources at its own pace.
              </p>
              {dec ? (
                <p>
                  Their answers also vary from one attempt to the next: a single measurement proves nothing. Six months
                  means twelve measurements: enough to tell real progress from a passing fluctuation, AI by AI. After that,
                  the plan has no commitment: you stay if you’re happy with the work, and you can cancel by simple email,
                  with 30&nbsp;days’ notice.
                </p>
              ) : (
                <p>
                  Their answers also vary from one attempt to the next: a single month proves nothing. Tracking the same{' '}
                  {GEO_QUESTIONS} questions for {GEO_MIN_MONTHS} months makes it possible to tell real progress from a
                  passing fluctuation. It is the realistic timeframe to judge the work, and we say so before we start.
                </p>
              )}
            </div>
          </div>
        </section>

        {dec && (
          <>
            {/* ============ MONTHLY REPORT ============ */}
            <section className="geo-section geo-section--soft" aria-labelledby="geo-report-title">
              <div className="container">
                <header className="geo-head">
                  <span className="geo-head__eyebrow">Monthly report</span>
                  <h2 className="geo-head__title" id="geo-report-title">
                    What you see every month
                  </h2>
                  <p className="geo-head__intro">In every plan, a clear report, AI by AI.</p>
                </header>
                <div className="geo-table-wrap">
                  <table className="geo-table">
                    <caption className="sr-only">Contents of the monthly report</caption>
                    <tbody>
                      {GEO_RAPPORT.map(([titreLigne, texte]) => (
                        <tr key={titreLigne}>
                          <th scope="row">{titreLigne}</th>
                          <td>{texte}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* ============ OUR COMMITMENTS ============ */}
            <section className="geo-section" aria-labelledby="geo-commit-title">
              <div className="container">
                <header className="geo-head">
                  <span className="geo-head__eyebrow">Our commitments</span>
                  <h2 className="geo-head__title" id="geo-commit-title">
                    What is guaranteed, and what isn’t
                  </h2>
                </header>
                <ul className="geo-cards geo-cards--2">
                  {GEO_ENGAGEMENTS.map(([titreCarte, texte]) => (
                    <li key={titreCarte} className="geo-card">
                      <h3 className="geo-card__title">{titreCarte}</h3>
                      <p className="geo-card__text">{texte}</p>
                    </li>
                  ))}
                </ul>
                <GeoFiche ailleurs />
              </div>
            </section>
          </>
        )}

        <GeoMidCta
          title="Not sure which plan to choose yet?"
          text="Start with a GEO audit: you’ll know where you stand, and its price is deducted if you start a monthly plan within the month."
          href="/en/geo-audit/"
          label="See the GEO audit"
        />

        <GeoFaq items={faq} title="Your questions about GEO support" />

        <GeoCta
          title="Choose your GEO support plan"
          text="Free express diagnostic: a 30-minute video call to see, live, what AI tools say about you and choose the plan that suits you."
          secondary={{ href: '/en/geo-agency/', label: 'Our approach to GEO' }}
        />
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'accompagnement-geo', lang: 'en' }),
          faqSchema(faq, PATH),
          websiteGraph({ path: PATH, title: titre(), signee: true }),
        ]}
      />
    </>
  );
}
