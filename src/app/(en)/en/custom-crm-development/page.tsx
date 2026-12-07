import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/styles/pages/dev-silo';

const PATH = '/en/custom-crm-development/';
const TITLE = 'Custom CRM Development in Paris: a Salesforce Alternative | Kameo';
const DESCRIPTION =
  'Custom CRM development in Paris: a pipeline built around your business, Pennylane and Aircall integrations, hosting in France. No per-user fees.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Custom development', path: '/en/custom-development/' },
  { name: 'Custom CRM development', path: '/en/custom-crm-development/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function CustomCrmDevelopmentPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Custom CRM development{' '}
              <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Custom CRM development in Paris: <br />
              <span className="page-hero__title-muted">the proprietary alternative to Salesforce &amp; HubSpot</span>
            </h1>
            <p className="page-hero__text">
              Your sales process doesn’t fit the Salesforce mold, HubSpot costs you €25k/year in licenses, or you want
              to host your customer data in France under your exclusive control. Kameo builds the CRM that fits your
              pipeline, with your integrations, on your infrastructure. Cost-effective from €15k excl. VAT/year in
              licenses.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                Cost-effective from <strong>€15k/year</strong> in license savings
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>Hosting in France</strong> (OVH, Scaleway)
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>No limit</strong> on users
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
              <a href="#stack" className="page-hero__btn page-hero__btn--secondary">
                See the stack
              </a>
            </div>
          </div>
        </section>
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Why a custom CRM</span>
              <h2 className="ccrea-why__title">The opposite of off-the-shelf SaaS: we start from your process</h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-diagram-project" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">A pipeline modeled on your business</h3>
                <p className="ccrea-why__text">
                  Your sales stages, your statuses, your custom fields, your assignment rules: the CRM fits your
                  process, not the other way around. No more side Excel spreadsheets to fill the SaaS gaps.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-piggy-bank" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Zero per-user fees</h3>
                <p className="ccrea-why__text">
                  Salesforce Enterprise = €150 excl. VAT/user/month. HubSpot Sales Hub Pro = €90 excl. VAT/user/month. A
                  custom CRM = the same price for 5, 50 or 500 users. Break-even in 8-12 months.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-plug" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Native business integrations</h3>
                <p className="ccrea-why__text">
                  Pennylane, Sage, Brevo, Aircall, Ringover, Yousign, DocuSign, Metabase, Power BI, your in-house ERP.
                  We build the missing connectors, which Salesforce won’t do.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">GDPR &amp; sovereignty</h3>
                <p className="ccrea-why__text">
                  Hosting of your choice: OVH, Scaleway, AWS EU. Record of processing activities, standard DPA,
                  automated right to be forgotten, data export, timestamped audit log. No US transfers by default.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-key" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Your data stays with you</h3>
                <p className="ccrea-why__text">
                  You own 100% of your customer database. No risk of the SaaS being shut down, no risk of an
                  acquisition or license change, no lock-in if you cancel.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-mobile-screen" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">An interface designed around each role</h3>
                <p className="ccrea-why__text">
                  Each profile (field sales, inside sales, manager, leadership) gets a dashboard suited to its tasks,
                  not a single generic interface that has to be learned by heart.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-midcta">
          <div className="container">
            <div className="ccrea-midcta__box">
              <div className="ccrea-midcta__left">
                <h3 className="ccrea-midcta__title">Paying more than €15k/year in CRM licenses?</h3>
                <p className="ccrea-midcta__text">
                  In a 30-minute brief, we calculate exactly how much a custom CRM will save you over 3 years.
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
        <section className="ccrea-stack" id="stack">
          <div className="container">
            <header className="ccrea-stack__head">
              <h2 className="ccrea-stack__title">The tech stack behind your CRM</h2>
              <p className="ccrea-stack__intro">
                A stack proven on 12+ delivered CRM projects. We adapt it to your technical team and your integration
                needs.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-brands-php" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Laravel back end</p>
                <ul className="ccrea-stack__card-list">
                  <li>Mature ecosystem</li>
                  <li>Eloquent ORM</li>
                  <li>Built-in security</li>
                  <li>Queue jobs &amp; scheduler</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-brands-node" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Node.js back end</p>
                <ul className="ccrea-stack__card-list">
                  <li>NestJS + TypeScript</li>
                  <li>Real-time WebSocket</li>
                  <li>GraphQL API</li>
                  <li>Horizontal scaling</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-brands-react" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">React front end</p>
                <ul className="ccrea-stack__card-list">
                  <li>Vite + TypeScript</li>
                  <li>TanStack Query</li>
                  <li>shadcn components</li>
                  <li>Responsive dashboard</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-database" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Database &amp; infra</p>
                <ul className="ccrea-stack__card-list">
                  <li>PostgreSQL 16</li>
                  <li>Redis (cache + queue)</li>
                  <li>OVH / Scaleway</li>
                  <li>Daily backups</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-cases">
          <div className="container">
            <header className="ccrea-cases__head">
              <h2 className="ccrea-cases__title">3 types of custom CRM</h2>
            </header>
            <div className="ccrea-cases__grid">
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">B2B</span>
                <h3 className="ccrea-cases__name">B2B sales CRM with a long cycle</h3>
                <p className="ccrea-cases__text">
                  3-12 month sales cycle, accounts with multiple decision-makers, structured sales proposals, quote
                  management, weighted opportunity tracking, quarterly forecast. Integrations: Aircall, Yousign,
                  Pennylane.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Field</span>
                <h3 className="ccrea-cases__name">CRM for field sales reps</h3>
                <p className="ccrea-cases__text">
                  A mobile-first interface for teams on the move: customer geolocation, route planning, offline order
                  taking, e-signature on tablets, automatic sync when the network comes back.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Service</span>
                <h3 className="ccrea-cases__name">After-sales / customer service CRM</h3>
                <p className="ccrea-cases__text">
                  Ticketing, contract tracking, SLAs, internal knowledge base, customer portal, phone + email + WhatsApp
                  Business integration, resolution time reporting, customer satisfaction.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about custom CRM development
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Is a custom CRM cost-effective compared with Salesforce or HubSpot?{' '}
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
                    It becomes cost-effective as soon as you pay <strong>€15,000 excl. VAT/year</strong> in Salesforce
                    or HubSpot licenses, or the SaaS blocks an essential workflow. A custom CRM starts at €7,999 excl.
                    VAT in development (one-off), then costs €100-300 excl. VAT/month in hosting. Salesforce Enterprise
                    at €150 excl. VAT/user/month × 15 users = €27,000 excl. VAT/year, for life. Break-even in 4 months,
                    then lasting savings.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can data be migrated from an existing CRM?{' '}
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
                    Yes, we always plan a migration phase at the end of development: export from Salesforce / HubSpot
                    / Pipedrive / Zoho via their API or a CSV file, field mapping to your new data model, controlled
                    import with an error report, manual validation on a sample, then full migration. No data lost.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Where will the CRM be hosted, and under what compliance framework?{' '}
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
                    Hosting of your choice: <strong>OVH</strong> (Roubaix/Gravelines data centers),{' '}
                    <strong>Scaleway</strong> (Paris), <strong>Clever Cloud</strong>, or <strong>AWS EU (Paris)</strong>{' '}
                    / <strong>Azure EU</strong>. Encryption at rest (AES-256) and in transit (TLS 1.3), timestamped
                    audit logs, GDPR baked in (record of processing activities, DPA, automated right to be forgotten,
                    data export). We provide the complete compliance documentation.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can we integrate our business tools (accounting, marketing, telephony)?{' '}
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
                    Yes, it is actually the main advantage. Native integration or via webhook / API with:{' '}
                    <strong>accounting</strong> (Pennylane, Sage, EBP, Cegid), <strong>marketing</strong> (Brevo,
                    Mailchimp, Sarbacane), <strong>telephony</strong> (Aircall, Ringover, RingCentral),{' '}
                    <strong>calendar</strong> (Google, Outlook), <strong>e-signature</strong> (DocuSign, Yousign),{' '}
                    <strong>documents</strong> (Google Drive, SharePoint), <strong>data</strong> (Metabase, Looker,
                    Power BI).
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How many users can be connected to the custom CRM?{' '}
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
                    There is no technical limit and, above all, <strong>no per-user fee</strong>. With Salesforce or
                    HubSpot you pay for every user you add; on your custom CRM, 5, 50 or 500 users cost the same.
                    Permissions are managed by role (admin, manager, sales, marketing, read-only) and by team. New users
                    are added from the admin back office in 30 seconds.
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
                <h2 className="creation-cta__title">Let’s talk about your CRM</h2>
                <p className="creation-cta__text">
                  A 30-minute discovery brief: mapping of your pipeline, comparison with your current licenses, quote
                  within 24 hours.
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
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'creation-crm-sur-mesure', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
