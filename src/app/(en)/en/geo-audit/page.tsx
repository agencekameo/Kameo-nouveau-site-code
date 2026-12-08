import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { GeoCta, GeoEngines, GeoFaq, GeoFiche, GeoHeroActions, GeoMaj, GeoMidCta, GeoOfferCard, faqSchema } from '@/components/geo/en/GeoBlocks';
import { GEO_DELAIS_AUDIT, GEO_ENGINES, auditsGeo, euros, faqAudit } from '@/content/en/geo';
import { enHref } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import css from '@/styles/pages/geo';

/* Version anglaise de /audit-geo/. */
const PATH = '/en/geo-audit/';
/* Audit prices for the title and description; card contents are read at render time. */
const [EXPRESS0, COMPLET0] = auditsGeo();
const TITLE = `GEO Audit from ${euros(EXPRESS0.price)} excl. VAT: Your Visibility in AI Search | Kameo`;
const DESCRIPTION = `GEO audit: what ChatGPT, Gemini, Perplexity and Claude say about you, and a prioritized action plan. Express ${euros(EXPRESS0.price)}, Complete ${euros(COMPLET0.price)} excl. VAT.`;
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'GEO agency', path: '/en/geo-agency/' },
  { name: 'GEO audit', path: PATH },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const BOTH = 'Express and Complete';

export default function GeoAuditPage() {
  const [EXPRESS, COMPLET] = auditsGeo();
  const faq = faqAudit();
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
              GEO audit · AI visibility <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              GEO audit: find out what <br />
              <span className="page-hero__title-muted">AI tools say about your business</span>
            </h1>
            <p className="page-hero__text">
              Kameo’s GEO audit measures whether ChatGPT, Gemini, Perplexity and Claude cite your business, what they say
              about you and whom they recommend instead of you, then gives you a prioritized action plan, from{' '}
              {euros(EXPRESS.price)}&nbsp;excl. VAT, within {GEO_DELAIS_AUDIT.express}&nbsp;business days ({GEO_DELAIS_AUDIT.complet} for the
              Complete audit). Your customers are already asking them which provider to choose.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                Express <strong>{euros(EXPRESS.price)} excl. VAT</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Complete <strong>{euros(COMPLET.price)} excl. VAT</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Price <strong>deducted</strong> if you continue with us
              </span>
            </div>
            <GeoHeroActions anchor="#audits" anchorLabel="Compare the 2 audits" cta="Request my audit" />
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
                  The GEO audit at a glance
                </h2>
                <p className="geo-brief__text">
                  A <strong>GEO audit</strong>, or AI visibility audit, measures where a business stands in the answers of
                  generative AI tools and identifies what keeps it from being cited.
                </p>
                <p className="geo-brief__text">
                  Kameo offers two formats: the <strong>{EXPRESS.name}</strong> at {euros(EXPRESS.price)} excl. VAT, to find
                  out where you stand and what to fix first, and the <strong>{COMPLET.name}</strong> at{' '}
                  {euros(COMPLET.price)} excl. VAT, to understand why your competitors get cited before you.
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
                    <strong>Technical diagnostic</strong> of what keeps AI tools from understanding you properly
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Prioritized action plan</strong>, to carry out yourself or with us
                  </span>
                </li>
                <li>
                  <span>
                    <strong>One-time payment</strong>, price deducted if you move on to a monthly plan within the month
                  </span>
                </li>
                <li>
                  <span>
                    <strong>
                      Report within {GEO_DELAIS_AUDIT.express} or {GEO_DELAIS_AUDIT.complet}&nbsp;business days
                    </strong>{' '}
                    of the kickoff call, depending on the audit
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============ THE 2 AUDITS ============ */}
        <section className="geo-section geo-section--soft" id="audits" aria-labelledby="geo-audits-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Pricing</span>
              <h2 className="geo-head__title" id="geo-audits-title">
                Two GEO audits, two levels of detail
              </h2>
              <p className="geo-head__intro">
                Take stock once, with no subscription. Prices excluding VAT, one-time payment. To compare them with the
                market, read our <Link href="/blog/prix-geo/">2026 GEO pricing barometer (in French)</Link>.
              </p>
            </header>
            <div className="geo-plans__grid geo-plans__grid--2">
              <GeoOfferCard offer={EXPRESS} />
              <GeoOfferCard offer={COMPLET} badge="Most complete" />
            </div>
            <ul className="geo-terms">
              <li>
                <span className="geo-terms__icon" aria-hidden="true">
                  <Icon name="credit-card" />
                </span>
                <span>
                  <strong>One-time payment</strong>, no subscription or commitment.
                </span>
              </li>
              <li>
                <span className="geo-terms__icon" aria-hidden="true">
                  <Icon name="percent" />
                </span>
                <span>
                  <strong>Price deducted</strong> if you move on to a <Link href="/en/geo-support/">monthly plan</Link>{' '}
                  within a month of your audit.
                </span>
              </li>
              <li>
                <span className="geo-terms__icon" aria-hidden="true">
                  <Icon name="list-check" />
                </span>
                <span>
                  <strong>The plan is yours</strong>: carry it out yourself, with your web provider or with us.
                </span>
              </li>
            </ul>
            <GeoFiche ailleurs />
          </div>
        </section>

        {/* ============ WHAT THE AUDIT ANALYZES ============ */}
        <section className="geo-section" aria-labelledby="geo-scope-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">What’s in the audit</span>
              <h2 className="geo-head__title" id="geo-scope-title">
                What the GEO audit analyzes
              </h2>
              <p className="geo-head__intro">
                What AI tools answer, what is holding back your website, and, for the Complete audit, what makes your
                competitors win.
              </p>
            </header>
            <ul className="geo-cards">
              <li className="geo-card">
                <span className="geo-card__tag">{BOTH}</span>
                <h3 className="geo-card__title">Your visibility in the 4 AI tools</h3>
                <p className="geo-card__text">
                  We ask ChatGPT, Gemini, Perplexity and Claude the questions your customers ask them: “which provider
                  should I choose for…”, “best … in Lyon”, “reviews of your brand”. For each answer: are you absent,
                  mentioned, cited or recommended?
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">{BOTH}</span>
                <h3 className="geo-card__title">What AI tools say about you</h3>
                <p className="geo-card__text">
                  Your services, your prices, your area, your reviews: do AI tools present them correctly? False or
                  outdated information is spotted, then corrected at the source.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">{BOTH}</span>
                <h3 className="geo-card__title">AI crawler access</h3>
                <p className="geo-card__text">
                  Do your robots.txt, your hosting provider or your firewall block the crawlers of OpenAI, Perplexity,
                  Anthropic or Google? Cloudflare, for example, blocked them by default on new websites starting in July
                  2025, before relaxing these settings: better to check yours. And does your content stay readable without
                  JavaScript, which most of these crawlers don’t run?
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">{BOTH}</span>
                <h3 className="geo-card__title">Your website’s structure</h3>
                <p className="geo-card__text">
                  Pages that answer questions clearly, structured data (business, services, prices, frequently asked
                  questions), identical information on your website, your Google listing and directories.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Complete</span>
                <h3 className="geo-card__title">Your 3 direct competitors</h3>
                <p className="geo-card__text">
                  Whom do AI tools cite instead of you, on which questions, and thanks to what: reviews, directories,
                  content, press? You see exactly the gap to close.
                </p>
              </li>
              <li className="geo-card">
                <span className="geo-card__tag">Complete</span>
                <h3 className="geo-card__title">Your industry’s sources</h3>
                <p className="geo-card__text">
                  The list of websites, directories, comparison sites and media that AI tools cite as sources in your
                  industry: the places where your business needs to be present.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* ============ PROCESS ============ */}
        <section className="expertise-process" aria-labelledby="process-title" style={{ background: '#F9FAFB' }}>
          <div className="container">
            <header className="expertise-process__head">
              <span className="expertise-process__eyebrow">
                <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
                Process <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="expertise-process__title" id="process-title">
                How your GEO audit works
              </h2>
              <p className="expertise-process__intro">
                Four steps, by video call and remotely: there is nothing technical for you to prepare.
              </p>
            </header>
            <ol className="expertise-process__steps">
              <li className="expertise-process__step">
                <span className="expertise-process__num">01</span>
                <h3 className="expertise-process__step-title">Scoping</h3>
                <p className="expertise-process__step-text">
                  A video call about your services, your customers and the questions they ask; for the Complete audit, the
                  choice of your 3 direct competitors.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">02</span>
                <h3 className="expertise-process__step-title">Testing in AI tools</h3>
                <p className="expertise-process__step-text">
                  Your customers’ questions asked to ChatGPT, Gemini, Perplexity and Claude, with answers recorded and
                  analyzed one by one.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">03</span>
                <h3 className="expertise-process__step-title">Website diagnostic</h3>
                <p className="expertise-process__step-text">
                  Crawler access, content, structure and data of your website, consistency of your information across the
                  web.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">04</span>
                <h3 className="expertise-process__step-title">Report and action plan</h3>
                <p className="expertise-process__step-text">
                  The report and the prioritized action plan, within {GEO_DELAIS_AUDIT.express}&nbsp;business days for the Express audit
                  and {GEO_DELAIS_AUDIT.complet} for the Complete one; for the Complete audit, a one-hour video call to go through it
                  together.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <GeoMidCta
          title="What happens after the audit?"
          text="Carry out the plan yourself, or hand it over to us: if you start a GEO support plan within the month, the audit fee is deducted."
          href="/en/geo-support/"
          label="See GEO support"
        />

        {/* ============ WORKED EXAMPLE ============ */}
        {/* Version anglaise du bloc « Exemple chiffré » de /audit-geo/ (07/12/2026) : chiffres de l'étude de cas CDP69. */}
        <section className="geo-section geo-section--soft" id="exemple" aria-labelledby="geo-example-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Worked example</span>
              <h2 className="geo-head__title" id="geo-example-title">
                From the starting measurement to the first results: the CDP69 case
              </h2>
              <p className="geo-head__intro">
                The first measurement of an audit gives you your starting point, question by question. A real example,
                published with the client’s consent.
              </p>
            </header>
            <article className="geo-case" aria-labelledby="exemple-cdp69-title">
              <div className="geo-case__top">
                <div>
                  <span className="geo-card__tag">Coaches · Lyon</span>
                  <h3 className="geo-case__title" id="exemple-cdp69-title">
                    <Link href={enHref('/realisations/les-cars-du-plateau/')}>CDP69 (Les Cars du Plateau)</Link>
                  </h3>
                </div>
                <p className="geo-case__since">Tracked since November&nbsp;16, 2026</p>
              </div>
              <p className="geo-result__figure">From 12.5% to 33% of answers</p>
              <p className="geo-result__lead">
                Share of answers from ChatGPT, Gemini, Perplexity and Claude that name CDP69 or cite cdp69.com, on
                4&nbsp;questions asked 3&nbsp;times to each AI: 6&nbsp;answers out of 48 on November&nbsp;16, 2026, 16 out of 48 on
                November&nbsp;30.
              </p>
              <div className="geo-table-wrap">
                <table className="geo-table">
                  <caption className="sr-only">
                    CDP69: answers that name it or cite its website, out of 12 per question, on November 16 and 30, 2026
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Question tracked</th>
                      <th scope="col">Start, Nov. 16</th>
                      <th scope="col">Nov. 30</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Coach hire with driver in Lyon</th>
                      <td className="geo-case__n">0 out of 12</td>
                      <td className="geo-case__n">4 out of 12</td>
                    </tr>
                    <tr>
                      <th scope="row">School transport and educational trips in Lyon</th>
                      <td className="geo-case__n">1 out of 12</td>
                      <td className="geo-case__n">6 out of 12</td>
                    </tr>
                    <tr>
                      <th scope="row">Coach hire for a corporate retreat</th>
                      <td className="geo-case__n">5 out of 12</td>
                      <td className="geo-case__n">6 out of 12</td>
                    </tr>
                    <tr>
                      <th scope="row">Price to hire a 50-seat bus</th>
                      <td className="geo-case__n">0 out of 12</td>
                      <td className="geo-case__n">0 out of 12</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="geo-case__grid">
                <div>
                  <h4 className="geo-case__h">What Kameo did</h4>
                  <ul className="geo-result__list">
                    <li>
                      An article on school transport and educational trips in Lyon, the weakest question at the start,
                      published on November&nbsp;20.
                    </li>
                    <li>Redesign of the WordPress website, management of its Google listing and technical maintenance.</li>
                    <li>GEO support and regular measurements since November&nbsp;16, 2026.</li>
                  </ul>
                </div>
                <div>
                  <h4 className="geo-case__h">Limits</h4>
                  <ul className="geo-result__list">
                    <li>
                      Only two weeks of tracking, and several actions carried out at the same time: the increase can’t be
                      attributed to any single one.
                    </li>
                    <li>One question is still at zero. No result is guaranteed: AI tools choose their own sources.</li>
                  </ul>
                </div>
              </div>
              <p className="geo-result__src">
                Measurements from Kameo’s GEO tracking tool on November 16 and 30, 2026. Published with CDP69’s consent.
                AI-by-AI details in the <Link href="/en/geo-agency/#cas-cdp69">full case study</Link>.
              </p>
            </article>
          </div>
        </section>

        {/* ============ FREE OR PAID ============ */}
        <section className="geo-section" aria-labelledby="geo-free-title">
          <div className="container">
            <header className="geo-head">
              <span className="geo-head__eyebrow">Free or paid audit</span>
              <h2 className="geo-head__title" id="geo-free-title">
                Why an audit rather than a free score?
              </h2>
            </header>
            <div className="geo-prose">
              <p>
                Online tools give a free AI visibility score. It is useful for a first idea, but they mostly test generic
                questions and stop at the observation: they tell you neither why AI tools ignore you nor what to fix first
                on your website.
              </p>
              <p>
                Kameo’s GEO audit starts from <strong>your customers’ questions</strong>, checks your website point by
                point and ends with a <strong>prioritized action plan</strong> you can start applying the next day. For a
                first idea on your own, take our <Link href="/en/ai-visibility-test/">free 10-question test</Link>; and
                if you want to talk it through, the 30-minute express diagnostic is free.
              </p>
              <p>
                To run a first test yourself, follow our guide to{' '}
                <Link href="/blog/referencement-chatgpt/">ChatGPT SEO (in French)</Link>; the full method is presented on
                our <Link href="/en/geo-agency/">GEO agency</Link> page.
              </p>
            </div>
          </div>
        </section>

        <GeoFaq items={faq} title="Your questions about the GEO audit" />

        <GeoCta
          title="Find out what AI tools say about you"
          text="Free express diagnostic: a 30-minute video call to ask AI tools 5 of your customers’ questions live, with screen sharing, and choose the audit that fits your situation."
          secondary={{ href: '/en/geo-support/', label: 'See GEO support' }}
        />
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'audit-geo', lang: 'en' }),
          faqSchema(faq, PATH),
          websiteGraph({ path: PATH, title: TITLE, signee: true }),
        ]}
      />
    </>
  );
}
