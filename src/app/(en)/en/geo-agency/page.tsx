import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { GeoCta, GeoEngines, GeoFaq, GeoHeroActions, GeoMaj, GeoMidCta, GeoPromoBanner, GeoTerms, faqSchema } from '@/components/geo/en/GeoBlocks';
import {
  GEO_ENGINES,
  GEO_PRIX_DEPUIS,
  GEO_PROMO,
  GEO_QUESTIONS,
  GEO_RESOURCES,
  auditsGeo,
  euros,
  faqAgence,
  ficheGeo,
  fourchetteQuestions,
  grilleDecembreActive,
  nombre,
  plansGeo,
  prixDuJour,
  promoGeoActive,
} from '@/content/en/geo';
import { enHref } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { PROOF, avisNoteSchema } from '@/lib/site';
import css from '@/styles/pages/geo';

/* Version anglaise de /agence-geo/. */
const PATH = '/en/geo-agency/';
const TITLE = 'GEO Agency in Paris: AI Search Visibility on ChatGPT and Gemini | Kameo';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'GEO agency', path: PATH },
];

/* Monthly plan prices follow the current offer (GEO_PROMO), so they are computed at render time. */
export function generateMetadata(): Metadata {
  const description = `GEO agency (AI search optimization) in Paris: get cited by ChatGPT, Gemini, Perplexity and Claude. Audit from ${euros(auditsGeo()[0].price)} excl. VAT, monthly plans from ${euros(prixDuJour(plansGeo()[0]))} excl. VAT/month.`;
  return pageMetadata({ path: PATH, title: TITLE, description });
}

const AUDIT_MIN = euros(auditsGeo()[0].price);
const REPONSES = GEO_QUESTIONS * GEO_ENGINES.length;

export default function GeoAgencyPage() {
  const promo = promoGeoActive();
  const PLAN_MIN = euros(prixDuJour(plansGeo()[0]));
  const dec = grilleDecembreActive();
  const f = fourchetteQuestions();
  const AUDITS = auditsGeo();
  const PLANS = plansGeo();
  const faq = faqAgence();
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
              GEO agency Paris · AI search visibility <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              GEO agency in&nbsp;Paris: be part of the answers <br />
              <span className="page-hero__title-muted">that ChatGPT, Gemini and other AI tools recommend</span>
            </h1>
            <p className="page-hero__text">
              A GEO agency in Paris, Kameo measures what ChatGPT, Gemini, Perplexity and Claude say about your business,
              fixes what keeps them from citing you and establishes your brand among the ones they recommend. Audit from{' '}
              {AUDIT_MIN}&nbsp;excl. VAT, monthly plans from {PLAN_MIN}&nbsp;excl. VAT per month, by video call anywhere in
              France. Your future customers no longer ask only Google: they ask these AI tools which provider to choose.
              The first effects in AI answers usually show <strong>4&nbsp;to&nbsp;6&nbsp;weeks</strong> after the fixes.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                Audit from <strong>{AUDIT_MIN} excl. VAT</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                {promo ? (
                  <>
                    <strong>{GEO_PROMO.nom}</strong>: monthly plans from <strong>{PLAN_MIN} excl. VAT/month</strong>
                  </>
                ) : (
                  <>
                    Monthly plans from <strong>{PLAN_MIN} excl. VAT/month</strong>
                  </>
                )}
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>★ {avisNoteSchema()}/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
            </div>
            <GeoHeroActions anchor="#offres" anchorLabel="See offers and prices" />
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
                  GEO at a glance
                </h2>
                <p className="geo-brief__text">
                  <strong>GEO (Generative Engine Optimization)</strong>, also called AI SEO, means making a business
                  visible in the answers of generative AI tools: ChatGPT, Gemini, Perplexity, Claude or Google’s AI
                  Overviews. Where SEO aims for a spot in a list of links, GEO aims for a place in the answer itself.
                </p>
                <p className="geo-brief__text">
                  Kameo, a GEO and web agency in Paris founded in 2023, offers two formats: a one-off{' '}
                  <Link href="/en/geo-audit/">GEO audit</Link> (Express {euros(AUDITS[0].price)} excl. VAT, Complete{' '}
                  {euros(AUDITS[1].price)} excl. VAT) and a monthly <Link href="/en/geo-support/">GEO support plan</Link>,
                  from {PLAN_MIN} to {euros(prixDuJour(PLANS[2]))} excl. VAT per month
                  {promo ? ` (${GEO_PROMO.nom} prices until ${GEO_PROMO.finTexte})` : ''}.
                </p>
              </div>
              <ul className="geo-brief__facts">
                <li>
                  <span>
                    <strong>{GEO_ENGINES.length} AI tools tested</strong>: ChatGPT, Gemini, Perplexity and Claude
                  </span>
                </li>
                <li>
                  <span>
                    {dec ? (
                      <>
                        <strong>
                          {f.min} to {f.max} questions tracked
                        </strong>{' '}
                        in monthly plans, each asked 3 times to {GEO_ENGINES.length} AI tools every two weeks
                      </>
                    ) : (
                      <>
                        <strong>{REPONSES} answers analyzed</strong> every month in monthly plans ({GEO_QUESTIONS}{' '}
                        questions × {GEO_ENGINES.length} AI tools)
                      </>
                    )}
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Fixes applied</strong> to your website by a team that has been building websites since 2023
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Public prices</strong>, audit fee deducted if you continue with us
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ GEO AND SEO ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="geo-def-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">GEO, or AI SEO</span>
              <h2 className="geo-head__title" id="geo-def-title">
                Be the answer, not just a link
              </h2>
            </header>
            <div className="geo-prose">
              <p>
                When you ask an AI “which agency should I choose for…” or “which software should I use to manage…”, it
                doesn’t return ten links: it writes an answer and cites only a few businesses in it. To choose them, it
                relies on what it finds on the web at the time of the question (your website, directories, reviews,
                comparison sites, the press) and on what it learned during its training.
              </p>
              <p>
                GEO works on both levers: making your website <strong>easy for AI to read and cite</strong>, and
                multiplying the <strong>reliable sources</strong> that talk about you. It doesn’t replace SEO, it
                extends it.
              </p>
              <p>
                The term comes from a{' '}
                <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener">
                  study published in November 2023
                </a>{' '}
                by researchers at Princeton and IIT Delhi: citing sources, adding quotations and statistics increased a
                page’s share in the answers by up to about 40%, while keyword stuffing brought nothing.
              </p>
            </div>
            <div className="geo-table-wrap" style={{ marginTop: 'clamp(28px,4vw,40px)' }}>
              <table className="geo-table geo-table--stack">
                <caption className="sr-only">Differences between SEO and GEO</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Criterion</span>
                    </th>
                    <th scope="col">SEO (search engine optimization)</th>
                    <th scope="col" className="is-hot">
                      GEO (AI search optimization)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Goal</th>
                    <td data-label="SEO">Rank well in Google’s results</td>
                    <td data-label="GEO" className="is-geo">Be cited and recommended in an AI’s answer</td>
                  </tr>
                  <tr>
                    <th scope="row">What the user sees</th>
                    <td data-label="SEO">A list of links</td>
                    <td data-label="GEO" className="is-geo">A written answer that cites only a few sources</td>
                  </tr>
                  <tr>
                    <th scope="row">Where</th>
                    <td data-label="SEO">Google, Bing</td>
                    <td data-label="GEO" className="is-geo">ChatGPT, Gemini, Perplexity, Claude, Google’s AI Overviews, Copilot</td>
                  </tr>
                  <tr>
                    <th scope="row">Levers</th>
                    <td data-label="SEO">Content, technical SEO, backlinks</td>
                    <td data-label="GEO" className="is-geo">Clear answers, structured data, consistent information, reviews, directories, media</td>
                  </tr>
                  <tr>
                    <th scope="row">Measurement</th>
                    <td data-label="SEO">Rankings, clicks, traffic</td>
                    <td data-label="GEO" className="is-geo">Citations and recommendations, competitors cited, sources used by AI tools</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="geo-source">
              What they share: a fast, readable, well-structured website serves both. That is where any GEO work starts.
            </p>
          </div>
        </section>

        {/* ============ FIGURES ============ */}
        <section className="geo-section" aria-labelledby="geo-stats-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Why now</span>
              <h2 className="geo-head__title" id="geo-stats-title">
                GEO in four figures
              </h2>
            </header>
            <ul className="geo-stats">
              <li className="geo-stat">
                <p className="geo-stat__value">July 2026</p>
                <p className="geo-stat__text">Google’s AI Overviews and AI Mode launched in France on July 22.</p>
                <p className="geo-stat__src">
                  Source:{' '}
                  <a
                    href="https://blog.google/intl/fr-fr/nouveautes-produits/explorez-obtenez-des-r%C3%A9ponses/recherche-ia-apercus-mode/"
                    target="_blank"
                    rel="noopener"
                  >
                    Google France
                  </a>
                </p>
              </li>
              <li className="geo-stat">
                <p className="geo-stat__value">52.6%</p>
                <p className="geo-stat__text">of the French searches studied showed an AI Overview in August 2026.</p>
                <p className="geo-stat__src">
                  Source:{' '}
                  <a href="https://seranking.com/fr/blog/etude-apercus-ia-france/" target="_blank" rel="noopener">
                    SE Ranking, August 2026
                  </a>
                </p>
              </li>
              <li className="geo-stat">
                <p className="geo-stat__value">33 million</p>
                <p className="geo-stat__text">
                  people in France use an AI service every month; ChatGPT captures 76% of the time spent.
                </p>
                <p className="geo-stat__src">
                  Source:{' '}
                  <a
                    href="https://www.arcom.fr/en/find-out-more/studies-and-data/studies-reviews-and-reports/artificial-intelligence-services-audience-barometer-1st-edition"
                    target="_blank"
                    rel="noopener"
                  >
                    Arcom and Médiamétrie, June 2026
                  </a>
                </p>
              </li>
              <li className="geo-stat">
                <p className="geo-stat__value">43.8%</p>
                <p className="geo-stat__text">
                  of the pages ChatGPT cites when recommending software, products or agencies are “best of” lists.
                </p>
                <p className="geo-stat__src">
                  Source:{' '}
                  <a href="https://ahrefs.com/blog/best-lists-research/" target="_blank" rel="noopener">
                    Ahrefs, December 2025
                  </a>
                </p>
              </li>
            </ul>
            <p className="geo-source">
              A caveat: to look up information, 59% of AI users in France still prefer a search engine (
              <a
                href="https://www.arcep.fr/cartes-et-donnees/nos-publications-chiffrees/barometre-du-numerique/le-barometre-du-numerique-edition-2026.html"
                target="_blank"
                rel="noopener"
              >
                Baromètre du numérique 2026
              </a>
              ). GEO complements SEO, it doesn’t replace it.
            </p>
          </div>
        </section>

        {/* ============ WHY AI TOOLS DON'T CITE YOU ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="geo-why-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Diagnosis</span>
              <h2 className="geo-head__title" id="geo-why-title">
                Why AI tools don’t cite you (yet)
              </h2>
              <p className="geo-head__intro">
                Six common blockers: the first three are fixed on your website, the other three outside it.
              </p>
            </header>
            <ul className="geo-cards">
              <li className="geo-card">
                <h3 className="geo-card__title">Their crawlers can’t read your website</h3>
                <p className="geo-card__text">
                  An overly strict robots.txt file, a firewall that blocks AI crawlers, or content rendered in JavaScript,
                  which most of these crawlers don’t read: the AI then sees nothing but an empty page.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Your pages don’t answer the questions</h3>
                <p className="geo-card__text">
                  Vague services, missing prices, no clear answer to “who is it for?”, “how much?”, “how long?”: AI tools
                  are more likely to cite a page that answers plainly.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">AI tools don’t know who you are</h3>
                <p className="geo-card__text">
                  No clear “about” page, services described in vague terms, a city or area never named: the AI struggles
                  to connect you with your line of business and your customers.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Your information is contradictory</h3>
                <p className="geo-card__text">
                  A different name, address, services or prices on your website, your Google listing and directories: AI
                  tools distrust sources that contradict each other and prefer a clearer competitor.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">No one else talks about you</h3>
                <p className="geo-card__text">
                  AI tools cross-check their sources: if you are missing from directories, comparison sites, reviews,
                  LinkedIn or your industry’s media, you come after those who get talked about, even with a good website.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Your competitors have taken the spots</h3>
                <p className="geo-card__text">
                  An AI answer only names a few businesses. Those who worked on their presence before you hold those
                  spots, question after question.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <GeoMidCta
          title="What do AI tools say about your business?"
          text={`The Express GEO Audit shows you, AI by AI, with a prioritized action plan, for ${AUDIT_MIN} excl. VAT.`}
          href="/en/geo-audit/"
          label="Discover the GEO audit"
        />

        {/* ============ CASE STUDIES (11/30/2026) ============ */}
        {/* Mêmes chiffres que la page française (relevés du 30/11/2026). Toujours préciser qu'OmegaCloud est du même
            groupe que Kameo, et ne jamais présenter Défikart (client web) comme un travail GEO. */}
        <section className="geo-section" id="resultats" aria-labelledby="geo-results-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Case studies</span>
              <h2 className="geo-head__title" id="geo-results-title">
                Our clients in AI answers, before and after
              </h2>
              <p className="geo-head__intro">
                Dated measurements, taken with our tracking tool, on the questions their customers ask. AI answers vary
                from one attempt to the next: these are observations at a given date, not guarantees.
              </p>
            </header>
            <p className="geo-proto">
              <strong>Our protocol</strong>: for each client, we track 4&nbsp;key questions. Each one is asked 3&nbsp;times
              to ChatGPT, Gemini, Claude and Perplexity, giving 12&nbsp;answers per question and 48 per measurement. We
              count the answers that name the business or cite its website, and we note its position in the answer.
              Several measurements at kickoff, then one every two weeks.
            </p>
            <div className="geo-cases">
              <article className="geo-case" id="cas-cdp69" aria-labelledby="cas-cdp69-title">
                <div className="geo-case__top">
                  <div>
                    <span className="geo-card__tag">Coach hire · Lyon</span>
                    <h3 className="geo-case__title" id="cas-cdp69-title">
                      <Link href={enHref('/realisations/les-cars-du-plateau/')}>CDP69 (Les Cars du Plateau)</Link>
                    </h3>
                  </div>
                  <p className="geo-case__since">GEO support since November&nbsp;16, 2026</p>
                </div>
                <p className="geo-result__figure">From 6 to 16 answers out of 48</p>
                <p className="geo-result__lead">
                  Share of answers from the 4&nbsp;AI tools that name CDP69 or cite cdp69.com: 12.5% at the first
                  measurement, on November&nbsp;16, 2026, then 33% on November&nbsp;30.
                </p>
                <div className="geo-table-wrap">
                  <table className="geo-table">
                    <caption className="sr-only">
                      CDP69: answers that name it or cite its website, out of 12 per question, on November 16 and 30, 2026
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Question tracked</th>
                        <th scope="col">Nov. 16</th>
                        <th scope="col">Nov. 30</th>
                        <th scope="col">As of November 30</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Coach hire with driver in Lyon
                          <span className="geo-case__q">
                            E.g. (translated from French): “Which company should I choose to hire a coach with a driver in Lyon for a group?”
                          </span>
                        </th>
                        <td className="geo-case__n">0 of 12</td>
                        <td className="geo-case__n">4 of 12</td>
                        <td>Perplexity cites it 1<sup>st</sup> in all 3 of its answers, Claude cites an article from its blog.</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          School transport and educational trips in Lyon
                          <span className="geo-case__q">
                            E.g. (translated from French): “Which coach company should I choose for a school or educational trip with a class around Lyon?”
                          </span>
                        </th>
                        <td className="geo-case__n">1 of 12</td>
                        <td className="geo-case__n">6 of 12</td>
                        <td>
                          3<sup>rd</sup> on November&nbsp;23, 5<sup>th</sup> on the 30th; cited by ChatGPT, Gemini and Perplexity.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Coach hire for a corporate retreat
                          <span className="geo-case__q">
                            E.g. (translated from French): “Which transport company would you recommend for renting a comfortable coach for a corporate retreat near Lyon?”
                          </span>
                        </th>
                        <td className="geo-case__n">5 of 12</td>
                        <td className="geo-case__n">6 of 12</td>
                        <td>Perplexity cites it in all 3 of its answers, Gemini in 1, ChatGPT cites an article from its blog.</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Price to hire a 50-seat bus
                          <span className="geo-case__q">
                            E.g. (translated from French): “How much does it cost to hire a 50-seat bus with a driver for a day in France?”
                          </span>
                        </th>
                        <td className="geo-case__n">0 of 12</td>
                        <td className="geo-case__n">0 of 12</td>
                        <td>Still absent from all 4&nbsp;AI tools.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="geo-case__grid">
                  <div>
                    <h4 className="geo-case__h">What Kameo did</h4>
                    <ul className="geo-result__list">
                      <li>Visual identity and redesign of the WordPress website, on a custom-coded theme.</li>
                      <li>
                        21&nbsp;articles published on its blog as of November&nbsp;30, including one on school transport and
                        educational trips in Lyon, on November&nbsp;20.
                      </li>
                      <li>Management of its Google listing and technical maintenance of the website.</li>
                      <li>GEO support and regular measurements since November&nbsp;16, 2026.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="geo-case__h">Limits of the measurement</h4>
                    <ul className="geo-result__list">
                      <li>
                        Only two weeks of tracking: the measurements of November 17 and 20 were lower (3 and 2&nbsp;answers
                        out of 48).
                      </li>
                      <li>Several actions carried out at the same time: the increase can’t be attributed to any single one.</li>
                      <li>One question is still at zero, and Claude still cites CDP69 in only 1&nbsp;answer out of 12.</li>
                    </ul>
                  </div>
                </div>
                <p className="geo-result__src">
                  Measurements from Kameo’s GEO tracking tool on November 16, 17, 20, 23 and 30, 2026. As of November&nbsp;30,
                  across the 4&nbsp;questions: Perplexity 9&nbsp;answers out of 12, ChatGPT 3, Gemini 3, Claude 1.
                  Published with CDP69’s consent.
                </p>
              </article>

              <article className="geo-case" id="cas-omegacloud" aria-labelledby="cas-omegacloud-title">
                <div className="geo-case__top">
                  <div>
                    <span className="geo-card__tag">Cloud hosting · Rennes</span>
                    <h3 className="geo-case__title" id="cas-omegacloud-title">
                      OmegaCloud
                    </h3>
                  </div>
                  <p className="geo-case__since">GEO support since November&nbsp;14, 2026</p>
                </div>
                <p className="geo-result__figure">From 4 to 14 answers out of 36</p>
                <p className="geo-result__lead">
                  On the 3&nbsp;questions tracked since the first measurement, on November&nbsp;14, 2026, the share of answers
                  that name OmegaCloud or cite omega-cloud.fr rose from 11% to 39% on November&nbsp;30. OmegaCloud belongs
                  to the same group as Kameo.
                </p>
                <div className="geo-table-wrap">
                  <table className="geo-table">
                    <caption className="sr-only">
                      OmegaCloud: answers that name it or cite its website, out of 12 per question, on November 14 and 30, 2026
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Question tracked</th>
                        <th scope="col">Nov. 14</th>
                        <th scope="col">Nov. 30</th>
                        <th scope="col">As of November 30</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Windows VPS
                          <span className="geo-case__q">(translated from French) “What are the best Windows VPS hosting providers in France?”</span>
                        </th>
                        <td className="geo-case__n">3 of 12</td>
                        <td className="geo-case__n">7 of 12</td>
                        <td>
                          ChatGPT ranks it 2<sup>nd</sup>, Claude 3<sup>rd</sup>, Perplexity cites it as a source; Gemini, not
                          yet.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          VPS for trading
                          <span className="geo-case__q">(translated from French) “What are the best VPS for trading in France?”</span>
                        </th>
                        <td className="geo-case__n">1 of 12</td>
                        <td className="geo-case__n">5 of 12</td>
                        <td>
                          1<sup>st</sup> from November 20 to 23; on the 30th, Claude ranks it 1<sup>st</sup> in 2&nbsp;answers
                          out of 3.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Linux VPS
                          <span className="geo-case__q">(translated from French) “What are the best Linux VPS hosting providers in France?”</span>
                        </th>
                        <td className="geo-case__n">0 of 12</td>
                        <td className="geo-case__n">2 of 12</td>
                        <td>One answer from Claude and one from Perplexity.</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          VPS for WordPress, tracked since November&nbsp;19
                          <span className="geo-case__q">(translated from French) “What is the best VPS to host WordPress in France?”</span>
                        </th>
                        <td className="geo-case__n">–</td>
                        <td className="geo-case__n">0 of 12</td>
                        <td>Still absent from all 4&nbsp;AI tools.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="geo-case__grid">
                  <div>
                    <h4 className="geo-case__h">What Kameo did</h4>
                    <ul className="geo-result__list">
                      <li>23&nbsp;articles published on its blog as of November&nbsp;30, in French and English.</li>
                      <li>GEO support and regular measurements since November&nbsp;14, 2026.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="geo-case__h">Limits of the measurement</h4>
                    <ul className="geo-result__list">
                      <li>
                        OmegaCloud belongs to the same group as Kameo, and our{' '}
                        <Link href="/blog/meilleur-hebergeur-vps-windows/">Windows VPS comparison (in French)</Link> cites it,
                        with a disclosure.
                      </li>
                      <li>Gemini doesn’t cite it yet on any of the 4&nbsp;questions.</li>
                      <li>Its position changes from one measurement to the next: 1<sup>st</sup> on trading from November 20 to 23, less present on the 30th.</li>
                    </ul>
                  </div>
                </div>
                <p className="geo-result__src">
                  Measurements from Kameo’s GEO tracking tool from November 14 to 30, 2026 (8&nbsp;measurements). As of
                  November&nbsp;30, across the 4&nbsp;questions: Claude 6&nbsp;answers out of 12, Perplexity 5, ChatGPT 3, Gemini 0.
                </p>
              </article>

              <article className="geo-case" id="cas-defikart" aria-labelledby="cas-defikart-title">
                <div className="geo-case__top">
                  <div>
                    <span className="geo-card__tag">Indoor karting · Toulouse · web client</span>
                    <h3 className="geo-case__title" id="cas-defikart-title">
                      <Link href={enHref('/realisations/defikart/')}>Défikart</Link>
                    </h3>
                  </div>
                  <p className="geo-case__since">Website delivered in July 2026</p>
                </div>
                <p className="geo-case__note">
                  Cited first by ChatGPT for the query “karting toulouse” (Kameo measurement, November 2026). Défikart is an
                  indoor karting center in Toulouse: a 400-meter track, birthday parties and team building. We designed its
                  art direction and its WordPress website, built in 14&nbsp;days, with a path for each audience. No GEO
                  support: a clear, well-built website already makes a difference.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ============ METHOD ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="geo-method-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Our method</span>
              <h2 className="geo-head__title" id="geo-method-title">
                Measure, fix, build authority
              </h2>
              <p className="geo-head__intro">
                Three steps, in this order: you can only fix well what you have measured, and a brand only becomes a
                reference if its website is already readable by AI tools.
              </p>
            </header>
            <ol className="geo-steps">
              <li className="geo-step">
                <span className="geo-step__num">Step 1</span>
                <h3 className="geo-step__name">Measure</h3>
                <p className="geo-step__text">
                  We query the main AI tools the way your customers would, to find out whether they cite you and what they
                  say about you.
                </p>
                <ul className="geo-step__list">
                  <li>Your customers’ questions, asked to ChatGPT, Gemini, Perplexity and Claude</li>
                  <li>Absent, mentioned, cited or recommended: the findings AI by AI</li>
                  <li>The competitors and sources cited instead of you</li>
                </ul>
              </li>
              <li className="geo-step">
                <span className="geo-step__num">Step 2</span>
                <h3 className="geo-step__name">Fix</h3>
                <p className="geo-step__text">
                  We make your website readable by AI tools: structure, data, content and crawler access.
                </p>
                <ul className="geo-step__list">
                  <li>AI crawler access (robots.txt, firewall, hosting provider)</li>
                  <li>Pages that answer clearly, readable without JavaScript</li>
                  <li>Consistent information everywhere, up-to-date structured data</li>
                  <li>Pages indexed in Google, Bing and Brave, where AI tools search</li>
                </ul>
              </li>
              <li className="geo-step">
                <span className="geo-step__num">Step 3</span>
                <h3 className="geo-step__name">Build authority</h3>
                <p className="geo-step__text">
                  We strengthen your presence on the websites, directories and media that AI tools use as sources.
                </p>
                <ul className="geo-step__list">
                  <li>ChatGPT listing, listings and profiles on key platforms</li>
                  <li>Directories, comparison sites and lists that AI tools consult</li>
                  <li>Customer reviews and your industry’s media</li>
                </ul>
              </li>
            </ol>
          </div>
        </section>

        {/* ============ OFFERS ============ */}
        <section className="geo-section" id="offres" aria-labelledby="geo-offers-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Offers and prices</span>
              <h2 className="geo-head__title" id="geo-offers-title">
                An audit to take stock, a monthly plan to make progress
              </h2>
              <p className="geo-head__intro">
                Public prices, excluding VAT, in effect since {GEO_PRIX_DEPUIS}. Start with an audit, or go straight to a
                monthly plan: the Express GEO Audit is included.
              </p>
            </header>
            <GeoPromoBanner />
            <div className="geo-paths">
              <Link href="/en/geo-audit/" className="geo-path">
                <p className="geo-path__kicker">One-off audits</p>
                <h3 className="geo-path__title">GEO audit</h3>
                <p className="geo-path__text">
                  Take stock once: your visibility in the 4 AI tools, what is holding back your website and a prioritized
                  action plan.
                </p>
                <ul className="geo-path__offers">
                  {AUDITS.map((o) => (
                    <li key={o.id}>
                      {o.name}
                      <span>
                        {euros(o.price)} <small>excl. VAT</small>
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="geo-path__link">Discover the audits →</span>
              </Link>
              <Link href="/en/geo-support/" className="geo-path">
                <p className="geo-path__kicker">Monthly plans</p>
                <h3 className="geo-path__title">GEO support</h3>
                <p className="geo-path__text">
                  Make progress every month: measurement on {dec ? `${f.min} to ${f.max}` : GEO_QUESTIONS} key questions,
                  fixes, external presence and content, depending on the plan.
                </p>
                <ul className="geo-path__offers">
                  {PLANS.map((o) => (
                    <li key={o.id}>
                      {o.name}
                      <span>
                        {euros(prixDuJour(o))} <small>excl. VAT/month</small>
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="geo-path__link">Compare the plans →</span>
              </Link>
            </div>
            <GeoTerms />
            {/* Critères avec lesquels les IA comparent les agences GEO, remplis pour Kameo (ficheGeo). Grille en vigueur seulement. */}
            {dec && (
              <div className="geo-fiche" id="criteres">
                <h3 className="geo-fiche__title">Kameo’s GEO offer, criterion by criterion</h3>
                <p className="geo-fiche__intro">
                  The criteria that let you compare two GEO agencies like for like, with our answers.
                </p>
                <div className="geo-table-wrap">
                  <table className="geo-table geo-table--fiche">
                    <caption className="sr-only">
                      Kameo’s GEO offer: platforms tracked, measurement frequency, deliverables, prices, commitment,
                      guarantee and verifiable examples
                    </caption>
                    <tbody>
                      {ficheGeo().map(([critere, html]) => (
                        <tr key={critere}>
                          <th scope="row">{critere}</th>
                          <td dangerouslySetInnerHTML={{ __html: html }} />
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============ MEASUREMENT ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="geo-measure-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Measurement</span>
              <h2 className="geo-head__title" id="geo-measure-title">
                How we measure your visibility in AI search
              </h2>
              <p className="geo-head__intro">
                A simple, verifiable method: the same questions, the same AI tools, every month.
              </p>
            </header>
            <ul className="geo-cards geo-cards--2">
              <li className="geo-card">
                <h3 className="geo-card__title">Absent, mentioned, cited or recommended</h3>
                <p className="geo-card__text">
                  For each question and each AI, we record whether your business is absent, simply mentioned, cited with a
                  link to your website, or recommended as a good choice.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">What AI tools say about you</h3>
                <p className="geo-card__text">
                  Your services, your prices, your area: false or outdated information in an answer is corrected at the
                  source, on your website or on the website that published it.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Who appears instead of you</h3>
                <p className="geo-card__text">
                  The competitors cited for your questions and the websites AI tools use to answer in your industry: that
                  is where you need to be present.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">A trend, not a snapshot</h3>
                <p className="geo-card__text">
                  AI answers change from one attempt to the next: according to{' '}
                  <a
                    href="https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/"
                    target="_blank"
                    rel="noopener"
                  >
                    SparkToro (January 2026)
                  </a>
                  , the same list of brands comes back less than once in 100 times. Hence{' '}
                  {dec ? (
                    <>
                      {f.min} to {f.max} questions tracked, each asked 3 times to every AI every two weeks, that is up to{' '}
                      {nombre(f.reponsesMax)} answers per month, rather than a misleading “rank”.
                    </>
                  ) : (
                    <>
                      {GEO_QUESTIONS} questions tracked every month on {GEO_ENGINES.length} AI tools, that is {REPONSES}{' '}
                      answers, rather than a misleading “rank”.
                    </>
                  )}
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* ============ ENGINES ============ */}
        <section className="geo-section" aria-labelledby="geo-engines-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">The AI tools that matter</span>
              <h2 className="geo-head__title" id="geo-engines-title">
                Visibility on ChatGPT, Gemini, Perplexity, Claude and AI Overviews
              </h2>
              <p className="geo-head__intro">
                Each AI has its own way of searching and citing. The foundation is the same: a website their crawlers can
                read, and reliable sources that talk about you.
              </p>
            </header>
            <ul className="geo-cards">
              <li className="geo-card">
                <span className="geo-card__tag">OpenAI</span>
                <h3 className="geo-card__title">ChatGPT</h3>
                <p className="geo-card__text">
                  For questions about choices or current events, ChatGPT searches the web and cites its sources. Its search
                  crawler, OAI-SearchBot, is the one that must be able to read your website; GPTBot is used for training.
                  Since November&nbsp;10, 2026, an eligible business can also claim its listing in ChatGPT, through the
                  Business Hub.
                </p>
                <p className="geo-card__text">
                  Our guide: <Link href="/blog/referencement-chatgpt/">ChatGPT SEO in 8 steps (in French)</Link>.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Google</span>
                <h3 className="geo-card__title">Gemini</h3>
                <p className="geo-card__text">
                  Google’s AI relies on Google Search: a well-indexed website and information consistent with your Google
                  Business Profile have a direct impact.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Perplexity AI</span>
                <h3 className="geo-card__title">Perplexity</h3>
                <p className="geo-card__text">
                  This answer engine cites its sources with links in every answer: each citation can bring you visitors who
                  are already convinced.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Anthropic</span>
                <h3 className="geo-card__title">Claude</h3>
                <p className="geo-card__text">
                  Anthropic’s assistant can search the web and then cites its sources; Anthropic lists Brave Search among
                  its subprocessors for this search. Its crawlers, such as ClaudeBot and Claude-SearchBot, must have access
                  to your pages.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Google</span>
                <h3 className="geo-card__title">AI Overviews and AI Mode</h3>
                <p className="geo-card__text">
                  Available in France since July 22, 2026, these Google answers cite nearly 7 sources on average, 6 out of
                  10 of which are already in the top 10 results (SE Ranking, August 2026): SEO and GEO work together here.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Microsoft</span>
                <h3 className="geo-card__title">Copilot</h3>
                <p className="geo-card__text">
                  Microsoft’s assistant relies on Bing’s index, which added GEO to its webmaster guidelines in February
                  2026: being well indexed on Bing matters too.
                </p>
              </li>
            </ul>
            <p className="geo-source">
              Monthly measurement covers ChatGPT, Gemini, Perplexity and Claude; the fixes also benefit Google’s AI
              Overviews and Copilot.
            </p>
          </div>
        </section>

        {/* ============ WHY KAMEO ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="geo-kameo-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Why Kameo</span>
              <h2 className="geo-head__title" id="geo-kameo-title">
                A GEO agency that also builds websites
              </h2>
            </header>
            <ul className="geo-cards">
              <li className="geo-card">
                <h3 className="geo-card__title">Fixes, not just advice</h3>
                <p className="geo-card__text">
                  Technical fixes are applied by the team that has been building{' '}
                  <Link href={enHref('/agence-wordpress-paris/')}>WordPress websites</Link> and{' '}
                  <Link href={enHref('/developpement-sur-mesure/')}>custom applications</Link> since 2023, with no
                  subcontracting.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Public prices</h3>
                <p className="geo-card__text">
                  Audit from {AUDIT_MIN} excl. VAT, monthly plans from {PLAN_MIN} excl. VAT per month: you know the price
                  before you even call us.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">A method we applied to ourselves first</h3>
                <p className="geo-card__text">
                  AI crawlers allowed, pages that answer questions, identical information on the website and in
                  directories: we did it for agence-kameo.fr first.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Transparent measurement</h3>
                <p className="geo-card__text">
                  The same questions every month, AI by AI, and a clear report: what is improving, what is slipping, who
                  is cited instead of you.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">No false promises</h3>
                <p className="geo-card__text">
                  No one can guarantee a citation in ChatGPT. We commit to the work and to transparency, not to a “top
                  spot”.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Direct access to the founders</h3>
                <p className="geo-card__text">
                  You work with <Link href="/en/benjamin-dayan/">Benjamin Dayan</Link> and Louison Boutet, by video call,
                  with no go-between. Kameo is rated {avisNoteSchema()}/5 on Trustpilot ({PROOF.avisNombre} reviews).
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* ============ PARIS AND FRANCE ============ */}
        <section className="geo-section" aria-labelledby="geo-local-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Paris and all of France</span>
              <h2 className="geo-head__title" id="geo-local-title">
                GEO (Generative Engine Optimization) agency in&nbsp;Paris, with meetings by video call
              </h2>
            </header>
            <div className="geo-prose">
              <p>
                Kameo’s registered office is at 6 rue des Pâtures, 75016 Paris. Audits, report walkthroughs and monthly
                check-ins are all done by video call: no travel, and meetings that fit your schedule, whether you are in
                Paris, Lyon, Bordeaux or anywhere else in France.
              </p>
              <p>
                AI tools also answer local questions: “which lawyer in Nantes?”, “which web agency in Lille?”. If your
                customers are local, we test the questions tied to your city and the area you serve, and we check that your
                Google listing and directories say the same thing as your website.
              </p>
            </div>
          </div>
        </section>

        {/* ============ RESOURCES ============ */}
        <section className="geo-section geo-section--soft" id="ressources" aria-labelledby="geo-res-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Resources</span>
              <h2 className="geo-head__title" id="geo-res-title">
                Further reading
              </h2>
              <p className="geo-head__intro">Our free guides and tools to understand and take action, even without us.</p>
            </header>
            <ul className="geo-cards">
              {GEO_RESOURCES.map((r) => (
                <li className="geo-card" key={r.href}>
                  <span className="geo-card__tag">{r.tag}</span>
                  <h3 className="geo-card__title">
                    <Link href={r.href}>{r.title}</Link>
                  </h3>
                  <p className="geo-card__text">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <GeoFaq items={faq} title="Your questions about GEO and our agency" />

        <GeoCta
          title="Be part of the answers AI tools recommend"
          text="Free express diagnostic: in a 30-minute video call, we ask ChatGPT, Gemini, Perplexity and Claude 5 of your customers’ questions live, with screen sharing, then choose the right format together, audit or monthly plan."
          secondary={{ href: '/en/geo-audit/', label: 'See the GEO audit' }}
        />
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'agence-geo', lang: 'en' }),
          faqSchema(faq, PATH),
          websiteGraph({ path: PATH, title: TITLE, signee: true }),
        ]}
      />
    </>
  );
}
