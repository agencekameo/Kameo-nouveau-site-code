import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/styles/pages/dev-silo';

const PATH = '/en/marketplace-development/';
const TITLE = 'Multi-Vendor Marketplace Development in Paris | Kameo';
const DESCRIPTION =
  'Multi-vendor marketplace development in Paris: Stripe Connect split payments, vendor KYC, flexible commissions. MVP in 2 months.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Custom development', path: '/en/custom-development/' },
  { name: 'Marketplace development', path: '/en/marketplace-development/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function MarketplaceDevelopmentPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Marketplace development{' '}
              <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Custom marketplace development: <br />
              <span className="page-hero__title-muted">a multi-vendor platform with split payments</span>
            </h1>
            <p className="page-hero__text">
              You are launching a B2C, B2B or services marketplace: multi-vendor catalog, automatically redistributed
              payments, KYC, commission management, a complete admin dashboard. A solid technical architecture,
              designed to scale from the MVP. Priced quote within 24 hours.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>Stripe Connect</strong> or Mangopay built in
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>Automatic KYC</strong> or admin dashboard
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                MVP delivered in <strong>2 months</strong>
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
              <span className="ccrea-why__eyebrow">Why Kameo for your marketplace</span>
              <h2 className="ccrea-why__title">A serious marketplace from the MVP, not a cheap patchwork</h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-people-arrows" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Clean multi-tenancy from sprint 1</h3>
                <p className="ccrea-why__text">
                  The back-end architecture cleanly separates the platform, vendors and buyers, with granular
                  role-based permissions. This isolation can’t be patched in later, so we do it right from the start to
                  avoid technical debt.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-money-bill-transfer" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Automatic split payments</h3>
                <p className="ccrea-why__text">
                  Stripe Connect (international) or Mangopay (French market): each customer payment lands in your
                  account, then is automatically redistributed to vendors minus your commission. PSD2 and anti-money
                  laundering compliance is delegated to the payment provider.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-id-card" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Built-in KYC</h3>
                <p className="ccrea-why__text">
                  Vendor identity verification via the Stripe Connect SDK (ID upload + selfie, approval within 24 hours)
                  or a dedicated partner (Ubble, Onfido). Vendors are verified before their first sale, with AML
                  compliance guaranteed.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-percent" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Highly flexible commissions</h3>
                <p className="ccrea-why__text">
                  Fixed, tiered, sliding-scale or per-category commissions, or a vendor subscription + reduced
                  commission. The business model is coded to your exact needs, and can then be changed from the back
                  office without redeploying.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Escrow &amp; fraud prevention</h3>
                <p className="ccrea-why__text">
                  Escrow (payment held for 7 days or until delivery is confirmed) on Mangopay, a vendor rating system,
                  detection of suspicious patterns (multiple accounts, cascading refunds), automatic blocking.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Complete admin dashboard</h3>
                <p className="ccrea-why__text">
                  An admin interface to run the platform: vendor approval, dispute management, product moderation,
                  revenue reporting, per-vendor statistics, refund management, history of every Stripe payment.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-midcta">
          <div className="container">
            <div className="ccrea-midcta__box">
              <div className="ccrea-midcta__left">
                <h3 className="ccrea-midcta__title">A marketplace project? We’ll price it within 24 hours.</h3>
                <p className="ccrea-midcta__text">
                  A free discovery brief. We analyze your model (B2C/B2B/services), the complexity of the split
                  payments and the expected number of vendors.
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
              <h2 className="ccrea-stack__title">Choosing the right marketplace foundation</h2>
              <p className="ccrea-stack__intro">
                Depending on your ambition and the complexity of your model: specialized SaaS, open-source fork or 100%
                custom. We recommend after analysis.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-boxes-stacked" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Sharetribe Flex</p>
                <ul className="ccrea-stack__card-list">
                  <li>MVP in 4-6 weeks</li>
                  <li>Services marketplaces</li>
                  <li>Rigid on business rules</li>
                  <li>Monthly fee for life</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cube" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">CS-Cart Multi-Vendor</p>
                <ul className="ccrea-stack__card-list">
                  <li>Classic B2C products</li>
                  <li>One-time license</li>
                  <li>Active community</li>
                  <li>Custom Kameo skin</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Custom Node.js</p>
                <ul className="ccrea-stack__card-list">
                  <li>100% custom</li>
                  <li>Native Stripe/Mangopay</li>
                  <li>Scales to millions</li>
                  <li>100% code ownership</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-brands-python" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Custom Django</p>
                <ul className="ccrea-stack__card-list">
                  <li>Robust, proven stack</li>
                  <li>B2B &amp; complex</li>
                  <li>Powerful ORM</li>
                  <li>Rich ecosystem</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-cases">
          <div className="container">
            <header className="ccrea-cases__head">
              <h2 className="ccrea-cases__title">3 types of marketplaces</h2>
            </header>
            <div className="ccrea-cases__grid">
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Services</span>
                <h3 className="ccrea-cases__name">Services marketplace</h3>
                <p className="ccrea-cases__text">
                  Connecting freelancers, craftspeople, coaches, therapists. A vendor subscription + per-job commission
                  model. Stripe Connect + booking calendar + internal messaging. Escrow recommended to secure payments.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Products</span>
                <h3 className="ccrea-cases__name">Multi-vendor product marketplace</h3>
                <p className="ccrea-cases__text">
                  A retailer bringing together brands or vendors, or a vertical specialist (fashion, home decor, crafts,
                  second-hand). Multi-vendor catalog, single cart, split payments, decentralized shipping management.
                  Ideal for €500k to €5M/year.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">B2B</span>
                <h3 className="ccrea-cases__name">B2B / procurement marketplace</h3>
                <p className="ccrea-cases__text">
                  A distributor connecting its suppliers with its business customers. Contract-negotiated pricing,
                  online quotes, 30-day payment terms, multi-user accounts. Often a subscription model rather than
                  commissions.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about marketplace development
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What budget should you plan for a custom marketplace?{' '}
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
                    An initial scope starts at <strong>€8,000 excl. VAT</strong>. A complete marketplace (vendor
                    onboarding, catalog, multi-vendor cart, Stripe Connect, admin dashboard) comes to around €25,000
                    excl. VAT, rising to €40,000-60,000 excl. VAT for a full production version with built-in KYC,
                    escrow, vendor ratings and internal messaging. The complexity of multi-tenancy calls for a solid
                    architecture from the start, not a cheap patchwork.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How do split payments between vendors work?{' '}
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
                    We integrate <strong>Stripe Connect</strong> (or Mangopay for the French market): each vendor
                    creates a connected account (through an onboarding flow built into your marketplace), buyer payments
                    land in your platform account, then Stripe automatically pays each vendor what they are owed minus
                    your commission. Zero manual handling, with PSD2 and anti-money laundering compliance handled by
                    Stripe.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How do you handle vendor identity verification (KYC)?{' '}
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
                    Three options: <strong>native Stripe Connect KYC</strong> (the simplest, ID upload + selfie through
                    their SDK, approval within 24 hours), <strong>dedicated KYC</strong> with a specialized partner
                    (Ubble, Onfido, Yousign) for a customized experience, or <strong>manual KYC</strong> for MVPs, with
                    a dedicated admin dashboard. We recommend based on your expected volume and risk level.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can commission models vary from one vendor to another?{' '}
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
                    Yes, it is actually one of the advantages of going custom. Fixed commission (%), tiered commission
                    (10% up to €1k, 8% above), commission by product category, sliding commission based on seniority,
                    monthly vendor subscription + reduced commission, temporary promotional offers. The logic is coded
                    to your exact needs, which an off-the-shelf SaaS like Sharetribe does not allow.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can the marketplace be B2B (businesses) or only B2C?{' '}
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
                    Both are possible. For <strong>B2B</strong>, we add: manual approval of vendors and buyers,
                    contract-negotiated pricing, online quotes, business invoicing with 30-day payment terms, multi-user
                    accounts per client company. B2B marketplaces account for 60% of our marketplace projects, often
                    with a subscription business model rather than commissions.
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
                <h2 className="creation-cta__title">Let’s talk about your marketplace</h2>
                <p className="creation-cta__text">
                  A 30-minute discovery brief. We analyze your model and the ideal stack, and price the MVP within 24
                  hours.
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
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'creation-marketplace', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
