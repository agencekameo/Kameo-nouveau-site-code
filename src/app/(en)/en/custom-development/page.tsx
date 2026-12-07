import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/en/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/styles/pages/dev-silo';

const PATH = '/en/custom-development/';
const TITLE = 'Custom Development in Paris: E-commerce, CRM, AI SaaS | Kameo';
const DESCRIPTION =
  'Custom application development in Paris: e-commerce, marketplaces, CRM and AI-powered SaaS. Code you own, detailed quote within 24 hours.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Web', path: '/en/wordpress-agency-paris/' },
  { name: 'Custom development', path: '/en/custom-development/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function CustomDevelopmentPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Custom development <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Custom application development in Paris: <br />
              <span className="page-hero__title-muted">e-commerce, marketplaces, CRM, AI SaaS</span>
            </h1>
            <p className="page-hero__text">
              Do you have a need that off-the-shelf SaaS can’t cover? Shopify too rigid, HubSpot too expensive,
              Salesforce too heavy, no AI SaaS that fits your use case? Kameo designs and builds the application you
              need, from your own code, with your name on the source code. Detailed quote within 24 hours.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>50+ projects</strong> delivered since 2023
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>97%</strong> of deadlines met
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Source code <strong>100% yours</strong>
              </span>
            </div>
            <div className="page-hero__actions">
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="page-hero__btn"
              >
                Book my free brief{' '}
                <span className="page-hero__btn-arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
              <a href="#content" className="page-hero__btn page-hero__btn--secondary">
                See our 4 areas of expertise
              </a>
            </div>
          </div>
        </section>
        <section className="silo-hub" id="content">
          <div className="container">
            <header className="silo-hub__head">
              <span className="silo-hub__eyebrow">Our 4 areas of expertise</span>
              <h2 className="silo-hub__title">What is your project?</h2>
              <p className="silo-hub__intro">
                Four complementary areas of expertise, one shared methodology: from product strategy to production
                deployment, a single integrated team.
              </p>
            </header>
            <div className="silo-hub__grid">
              <Link href="/en/ecommerce-website-design/" className="silo-hub__card">
                <span className="silo-hub__card-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cart-shopping" />
                  </svg>
                </span>
                <h3 className="silo-hub__card-title">E-commerce website design</h3>
                <p className="silo-hub__card-text">
                  Custom online store: catalog, optimized checkout, payments, inventory management. Shopify,
                  WooCommerce, PrestaShop or headless.
                </p>
                <span className="silo-hub__card-link">
                  Discover{' '}
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
              <Link href="/en/marketplace-development/" className="silo-hub__card">
                <span className="silo-hub__card-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shop" />
                  </svg>
                </span>
                <h3 className="silo-hub__card-title">Marketplace development</h3>
                <p className="silo-hub__card-text">
                  B2C or B2B multi-vendor platform: vendor onboarding, Stripe Connect split payments, KYC, automatic
                  commissions.
                </p>
                <span className="silo-hub__card-link">
                  Discover{' '}
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
              <Link href="/en/custom-crm-development/" className="silo-hub__card">
                <span className="silo-hub__card-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-users-gear" />
                  </svg>
                </span>
                <h3 className="silo-hub__card-title">Custom CRM development</h3>
                <p className="silo-hub__card-text">
                  A CRM built around your sales pipeline: contacts, tasks, deals, reporting, business integrations,
                  GDPR-ready by design.
                </p>
                <span className="silo-hub__card-link">
                  Discover{' '}
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
              <Link href="/en/ai-saas-development/" className="silo-hub__card">
                <span className="silo-hub__card-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-brain" />
                  </svg>
                </span>
                <h3 className="silo-hub__card-title">AI SaaS development</h3>
                <p className="silo-hub__card-text">
                  SaaS application with generative AI: Claude/GPT integration, RAG, agents, multi-tenant auth, Stripe
                  billing. MVP in 2 months.
                </p>
                <span className="silo-hub__card-link">
                  Discover{' '}
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Why go custom</span>
              <h2 className="ccrea-why__title">Custom development, when SaaS is no longer enough</h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">You own the code</h3>
                <p className="ccrea-why__text">
                  On delivery, all the source code, the database and the technical documentation are handed over to you
                  in a private Git repository. No vendor lock-in, no hidden subscription to keep using your app.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-sliders" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Features built around you</h3>
                <p className="ccrea-why__text">
                  Your unusual business rules (multi-step workflows, complex commission calculations, French ERP
                  integrations, specific AI use cases) are exactly what off-the-shelf SaaS refuses to build. We start
                  from your process, not the other way around.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-piggy-bank" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">No recurring license fees</h3>
                <p className="ccrea-why__text">
                  Multi-user SaaS bills per seat, per module, per volume. Custom development is paid for once, then you
                  only keep hosting and maintenance. Cost-effective from €15k excl. VAT/year in license savings.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Security &amp; GDPR by design</h3>
                <p className="ccrea-why__text">
                  Hosting in France (OVH, Scaleway) or the EU, encryption at rest and in transit, audit logging, GDPR
                  baked in from the design stage. No transfers to non-EU third parties without your explicit approval.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Performance &amp; scalability</h3>
                <p className="ccrea-why__text">
                  Modern stack (Node.js, Python, PostgreSQL, Redis), an architecture designed to scale from the MVP,
                  real-time monitoring and built-in alerts. No “glass ceiling” like with low-end SaaS.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-handshake" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">No subcontracting</h3>
                <p className="ccrea-why__text">
                  Design, front-end and back-end development, AI and project management are all handled by the same
                  team. One point of contact, clear accountability, fast decisions.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-midcta">
          <div className="container">
            <div className="ccrea-midcta__box">
              <div className="ccrea-midcta__left">
                <h3 className="ccrea-midcta__title">Have a project in mind? Let’s talk for 30 minutes.</h3>
                <p className="ccrea-midcta__text">
                  A free discovery brief, no strings attached. You leave with an honest recommendation, even if we don’t
                  end up working together.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="ccrea-midcta__btn"
              >
                Book a brief{' '}
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                  <path
                    d="M4 12 L12 4 M6 4 H12 V10"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="ccrea-steps">
          <div className="container">
            <header className="ccrea-steps__head">
              <h2 className="ccrea-steps__title">Our 5-step methodology</h2>
            </header>
            <ol className="ccrea-steps__list">
              <li className="ccrea-steps__item">
                <div className="ccrea-steps__num">01</div>
                <div>
                  <h3 className="ccrea-steps__name">
                    Discovery &amp; scoping<span className="ccrea-steps__duration">1 week</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    We start from your business problem, not from a technical solution. Team interviews, workflow
                    mapping, identification of friction points, prioritization of MVP features. The goal: a
                    prioritized backlog that becomes the project’s single source of truth.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverable:</strong>Prioritized backlog, low-fi wireframes, detailed schedule
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <div className="ccrea-steps__num">02</div>
                <div>
                  <h3 className="ccrea-steps__name">
                    UX/UI design<span className="ccrea-steps__duration">1 to 2 weeks</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Detailed Figma mockups of the critical user journeys. We test the flows with 3-5 target users
                    before writing any code. A lightweight but consistent design system, tailored to the application
                    and responsive from the start.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverable:</strong>High-fi Figma mockups + design system + clickable prototype
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <div className="ccrea-steps__num">03</div>
                <div>
                  <h3 className="ccrea-steps__name">
                    Development<span className="ccrea-steps__duration">4 to 12 weeks</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    1-week sprints, weekly demos, a staging environment available at all times. Clean code, automated
                    tests on critical journeys, systematic code review. You see the product move forward every week.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverable:</strong>Source code in a private Git repository + live staging environment
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <div className="ccrea-steps__num">04</div>
                <div>
                  <h3 className="ccrea-steps__name">
                    Acceptance testing &amp; QA<span className="ccrea-steps__duration">1 to 2 weeks</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Functional testing on target browsers and devices, load testing, security audit (OWASP Top 10),
                    GDPR check, RGAA/WCAG accessibility testing. All blocking and major bugs fixed before going live.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverable:</strong>QA report + security audit + GDPR compliance certificate
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <div className="ccrea-steps__num">05</div>
                <div>
                  <h3 className="ccrea-steps__name">
                    Go-live &amp; training<span className="ccrea-steps__duration">1 week</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Deployment on your infrastructure (OVH, Scaleway, AWS EU or Azure EU, your choice). A 1-hour admin
                    training session by video call, complete Notion documentation, handover of credentials. 30 days of
                    technical support included.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverable:</strong>Application in production + training + complete documentation
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <GeoPromo variant="sur-mesure" />
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about custom development
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Why choose custom development over off-the-shelf SaaS?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Off-the-shelf SaaS (Shopify, HubSpot, Salesforce) is fast and cheap to start with, but you are a
                    tenant. You pay for as long as you use it, you have no access to the code, and you are limited to
                    the features the vendor provides. <strong>Custom</strong> development makes you the owner of the
                    code, supports business rules no SaaS covers (complex multi-tenancy, unusual workflows, French ERP
                    integrations), and removes usage-based recurring fees. It pays off as soon as you exceed ~€15,000
                    excl. VAT/year in licenses or the SaaS blocks a key feature.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What is the average budget for a custom development project?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    It depends heavily on scope. Ballpark figures: <strong>custom e-commerce website</strong> from
                    €12,000 excl. VAT, <strong>multi-vendor marketplace</strong> from €8,000 excl. VAT,{' '}
                    <strong>custom CRM</strong> from €7,999 excl. VAT, <strong>AI-powered SaaS</strong> from €8,000
                    excl. VAT. After a free discovery brief, we send you a{' '}
                    <strong>detailed quote within 24 hours</strong>, with the scope priced line by line.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long does a custom development project take?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    A custom e-commerce website: from <strong>1 month</strong>. A marketplace (MVP):{' '}
                    <strong>2 months</strong>. A custom CRM: <strong>8 to 12 weeks</strong>. An AI-powered SaaS MVP:{' '}
                    <strong>2 months</strong>. These timelines include discovery, UX design, development, acceptance
                    testing and delivery. We meet 97% of our deadlines, with an integrated team, no subcontracting and
                    no middlemen.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Who owns the source code on delivery?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    You do, 100%. The source code, the database, the infrastructure credentials and the technical
                    documentation are delivered to you in a private Git repository that belongs to you. No
                    intellectual property clause, no hidden subscription to keep using your own application. You can
                    extend it, migrate it or hand the project over to another team at any time.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens after delivery in terms of maintenance?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Included in every package: <strong>30 days of free technical support</strong> (bugs, adjustments,
                    admin training), complete Notion documentation, a 1-hour training session by video call. After
                    that, a maintenance plan from €149 excl. VAT/month depending on criticality (security updates,
                    monitoring, backups, priority support). No commitment. You can also take things over in-house:
                    everything is documented and the code is clean.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you work with freelancers or in-house?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Exclusively in-house, with our own team: design, front-end and back-end development, AI and project
                    management. No subcontracting, no offshore team, no freelance platforms. This lets us take
                    end-to-end responsibility, communicate directly with you and meet our deadlines.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="creation-cta">
          <div className="creation-cta__container">
            <div className="creation-cta__box">
              <div className="creation-cta__wrap">
                <h2 className="creation-cta__title">Let’s get your project started</h2>
                <p className="creation-cta__text">
                  A 30-minute discovery brief, free and with no commitment. You leave with an honest recommendation,
                  even if we don’t end up working together. Detailed quote within 24 hours.
                </p>
                <div className="creation-cta__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="creation-cta__btn creation-cta__btn--primary"
                  >
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-calendar-check" />
                    </svg>
                    Book my discovery brief{' '}
                  </a>
                  <Link href="/en/portfolio/" className="creation-cta__btn creation-cta__btn--secondary">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-eye" />
                    </svg>
                    See our work{' '}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'developpement-sur-mesure', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
