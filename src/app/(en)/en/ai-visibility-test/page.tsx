import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { GeoCta, GeoEngines, GeoFaq, GeoHeroActions, GeoMaj, faqSchema } from '@/components/geo/en/GeoBlocks';
import { GEO_ENGINES, type FaqItem } from '@/content/en/geo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import css from '@/styles/pages/geo';

/*
 * Version anglaise de /test-visibilite-ia/ : 10 questions à poser soi-même, sans inscription ni e-mail, et une grille
 * de lecture. Pas de score automatique : le test donne une première idée, l'audit et la mesure mensuelle une vraie mesure.
 */
const PATH = '/en/ai-visibility-test/';
const TITLE = 'Free AI Visibility Test: Check Your Visibility in ChatGPT and AI Search | Kameo';
const DESCRIPTION =
  'Test your visibility in ChatGPT, Gemini, Perplexity and Claude for free: 10 questions to ask in 15 minutes, and a grid to read the answers.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'GEO agency', path: '/en/geo-agency/' },
  { name: 'AI visibility test', path: PATH },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const QUESTIONS: { q: string; why: string }[] = [
  { q: 'What is the best [your trade] in [your city]?', why: 'Your local visibility.' },
  { q: 'Which company would you recommend for [your main service]?', why: 'The direct recommendation, the one that matters most.' },
  { q: 'What are the best [providers in your field] in France?', why: 'Your presence in lists and comparison sites.' },
  { q: 'What do you think of [your business]?', why: 'What the AI knows about you, and whether it is accurate.' },
  { q: '[Your business] reviews', why: 'Your reputation as the AI sums it up.' },
  { q: 'How much does [your service] cost at [your business]?', why: 'Your practical information: prices, offers, lead times.' },
  { q: 'What are the alternatives to [your main competitor]?', why: 'Whether the AI cites you against them.' },
  { q: 'Compare [your business] and [a competitor].', why: 'How the AI positions you.' },
  { q: 'How do I choose a [your trade]?', why: 'The websites the AI cites as sources in your industry.' },
  { q: '[A question your customers often ask you]', why: 'Whether the AI associates you with your expertise.' },
];

const FAQ_TEST: FaqItem[] = [
  {
    q: 'Is the test really free?',
    a: 'Yes. There is nothing to fill in and no email to leave: you ask the AI tools the questions yourself, for free, with their basic versions.',
  },
  {
    q: 'Why ask the questions in a private browsing window?',
    a: 'So that the AI doesn’t rely on your history or on what it already knows about you through your account. That way, you see an answer closer to the one a future customer gets.',
  },
  {
    q: 'Why do the answers change from one time to the next?',
    a: 'AI tools almost never give the same answer twice: according to a SparkToro study published in January 2026, the same list of brands comes back less than once in 100 times. A test gives you a first idea; for a real measurement, you need to track the same questions over time.',
  },
  {
    q: 'How is this different from a GEO audit?',
    a: 'The test gives you a first look. The <a href="/en/geo-audit/">GEO audit</a> goes further: it starts from the questions specific to your line of business, checks whether AI crawlers can read your website, identifies what is holding you back and ends with a prioritized action plan.',
  },
];

export default function AiVisibilityTestPage() {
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
              Free test <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Test your visibility in AI search: <br />
              <span className="page-hero__title-muted">10 questions to ask yourself, in 15 minutes</span>
            </h1>
            <p className="page-hero__text">
              Free, with no sign-up and no email: ask these questions to ChatGPT, Gemini, Perplexity and Claude, then note
              what they answer. In a quarter of an hour, you’ll know whether AI tools know you, what they say about you and
              whom they recommend instead of you.
            </p>
            <GeoHeroActions anchor="#test" anchorLabel="Start the test" />
            <GeoEngines items={GEO_ENGINES} />
            <GeoMaj path={PATH} />
          </div>
        </section>

        {/* ============ BEFORE YOU START ============ */}
        <section className="geo-brief" aria-labelledby="test-avant-title">
          <div className="container">
            <div className="geo-brief__box">
              <div>
                <h2 className="geo-brief__label" id="test-avant-title">
                  Before you start
                </h2>
                <p className="geo-brief__text">
                  Ask each question the way a customer would, in your customers’ language (French, for a French clientele),
                  to each of the four AI tools. Also look at Google’s AI Overviews for the same search. Note the date:
                  answers change over time.
                </p>
              </div>
              <ul className="geo-brief__facts">
                <li>
                  <span>
                    <strong>Private browsing window</strong>, or logged out of your account
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Replace the brackets</strong> with your trade, your city, your brand
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Copy each answer</strong> or take a dated screenshot
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ THE 10 QUESTIONS ============ */}
        <section className="geo-section geo-section--soft" id="test" aria-labelledby="test-questions-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">The test</span>
              <h2 className="geo-head__title" id="test-questions-title">
                The 10 questions to ask AI tools
              </h2>
              <p className="geo-head__intro">These are the questions your future customers are already asking.</p>
            </header>
            <ol className="geo-report">
              {QUESTIONS.map((x) => (
                <li key={x.q}>
                  <span>
                    <span className="geo-report__title">“{x.q}”</span>
                    <span className="geo-report__text">{x.why}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ READING GRID ============ */}
        <section className="geo-section" aria-labelledby="test-grille-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Reading the answers</span>
              <h2 className="geo-head__title" id="test-grille-title">
                Absent, mentioned, cited or recommended?
              </h2>
              <p className="geo-head__intro">
                For each answer, note one of these four results, then check that what the AI says about you is accurate.
              </p>
            </header>
            <ul className="geo-cards geo-cards--2">
              <li className="geo-card">
                <span className="geo-card__tag">0</span>
                <h3 className="geo-card__title">Absent</h3>
                <p className="geo-card__text">Your business doesn’t appear in the answer at all.</p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">M</span>
                <h3 className="geo-card__title">
                  <Link href="/en/geo-glossary/#mention">Mentioned</Link>
                </h3>
                <p className="geo-card__text">Your name appears, without a link to your website.</p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">C</span>
                <h3 className="geo-card__title">
                  <Link href="/en/geo-glossary/#citation">Cited</Link>
                </h3>
                <p className="geo-card__text">A link points to your website or to a page that talks about you.</p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">R</span>
                <h3 className="geo-card__title">
                  <Link href="/en/geo-glossary/#recommandation">Recommended</Link>
                </h3>
                <p className="geo-card__text">The AI presents you as a good choice. This is the best result.</p>
              </li>
            </ul>
            <p className="geo-source" style={{ marginTop: 'clamp(28px,4vw,40px)', marginBottom: 12 }}>
              Copy this grid and write 0, M, C or R in each cell.
            </p>
            <div className="geo-table-wrap">
              <table className="geo-table geo-table--plans">
                <caption className="sr-only">Grid to copy for scoring AI answers</caption>
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    {GEO_ENGINES.map((e) => (
                      <th scope="col" key={e}>
                        {e}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((n) => (
                    <tr key={n}>
                      <th scope="row">Question {n}</th>
                      {GEO_ENGINES.map((e) => (
                        <td key={e} className="is-no">
                          …
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">… through question 10</th>
                    {GEO_ENGINES.map((e) => (
                      <td key={e} className="is-no">
                        …
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="geo-source">
              Also note the businesses cited instead of you and the websites AI tools give as sources: that is where you
              need to be present.
            </p>
          </div>
        </section>

        {/* ============ WHAT NEXT ============ */}
        <section className="geo-section geo-section--soft" aria-labelledby="test-suite-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">What next?</span>
              <h2 className="geo-head__title" id="test-suite-title">
                What to do based on your results
              </h2>
            </header>
            <ul className="geo-cards">
              <li className="geo-card">
                <h3 className="geo-card__title">Absent almost everywhere</h3>
                <p className="geo-card__text">
                  Start with our guide{' '}
                  <Link href="/blog/chatgpt-ne-cite-pas-mon-entreprise/">why ChatGPT doesn’t cite my business (in French)</Link>:
                  eight causes to check, and how to fix them.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Inaccurate information</h3>
                <p className="geo-card__text">
                  Correct it at the source: your website, your Google listing, directories. AI tools repeat what they read
                  on the web.
                </p>
              </li>
              <li className="geo-card">
                <h3 className="geo-card__title">Your competitors come first</h3>
                <p className="geo-card__text">
                  Look at the sources cited for them: comparison sites, directories, reviews. Our guide to{' '}
                  <Link href="/blog/referencement-chatgpt/">ChatGPT SEO (in French)</Link> explains how to get into them.
                </p>
              </li>
            </ul>
            <p className="geo-source">
              The limits of the test: AI answers vary from one attempt to the next, and ten questions are not enough for a
              reliable measurement. That is the role of the <Link href="/en/geo-audit/">GEO audit</Link> and of{' '}
              <Link href="/blog/mesurer-visibilite-ia/">monthly measurement (in French)</Link>.
            </p>
          </div>
        </section>

        <GeoFaq items={FAQ_TEST} title="Your questions about the test" />

        <GeoCta
          title="Take the test with us, live"
          text="Free express diagnostic: in a 30-minute video call, we ask AI tools 5 of your customers’ questions live, with screen sharing, then tell you where to start."
          secondary={{ href: '/en/geo-audit/', label: 'See the GEO audit' }}
        />
      </main>

      <JsonLd
        data={[...themeSchemas({ path: PATH, crumbs: CRUMBS, lang: 'en' }), faqSchema(FAQ_TEST, PATH), websiteGraph({ path: PATH, title: TITLE, signee: true })]}
      />
    </>
  );
}
