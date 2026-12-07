import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/en/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/styles/pages/dev-silo';

const PATH = '/en/ecommerce-website-design/';
const TITLE = 'E-commerce website design in Paris: WooCommerce & Shopify | Kameo';
const DESCRIPTION =
  'Custom e-commerce website design in Paris: WooCommerce, Shopify or headless. Conversion-optimized checkout, built-in SEO. Delivered in 1 month.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Custom development', path: '/en/custom-development/' },
  { name: 'E-commerce website design', path: '/en/ecommerce-website-design/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function EcommerceWebsiteDesignPageEn() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              E-commerce design <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Custom e-commerce website design in Paris: <br />
              <span className="page-hero__title-muted">WooCommerce, Shopify, Prestashop or headless</span>
            </h1>
            <p className="page-hero__text">
              You want an online store that converts, not a generic Shopify theme that clones your competitors. Kameo designs your e-commerce site starting from your sales funnel, your business rules and your SEO strategy. WooCommerce store with up to 50 products for €2,999.99 excl. VAT, delivered in 1 month; fully custom e-commerce from €12,000 excl. VAT. Detailed quote within 24 hours.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>3-click checkout</strong> optimized for conversion
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                SEO baked in <strong>from sprint 1</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Delivered in <strong>1 month</strong>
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
                See the stacks
              </a>
            </div>
          </div>
        </section>
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Why Kameo for your e-commerce</span>
              <h2 className="ccrea-why__title">
                E-commerce built to convert, not just to display a catalog
              </h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Obsessive performance</h3>
                <p className="ccrea-why__text">
                  Core Web Vitals 90+, LCP under 1.5 s, WebP/AVIF images, CDN, smart lazy-loading. A fast catalog page = 20% more conversions, according to Google.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">SEO baked in from sprint 1</h3>
                <p className="ccrea-why__text">
                  Product and category keyword research, siloed URL architecture, schema.org Product + Offer + AggregateRating, enriched product pages. Your catalog launches ready to rank.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cart-shopping" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Conversion-optimized checkout</h3>
                <p className="ccrea-why__text">
                  Persistent cart, one-page checkout, progress indicators, smart contextual upsells, abandoned cart email/SMS reminders. Every friction point we identify gets removed.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-mobile-screen" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Truly mobile-first</h3>
                <p className="ccrea-why__text">
                  70% of e-commerce visits are on mobile. We design the mobile checkout first, for one thumb, on an average 4G connection. Desktop follows. Zero UX regrets on mobile.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-plug" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Business integrations</h3>
                <p className="ccrea-why__text">
                  Connection to your ERP (Odoo, SAP, Cegid), accounting (Pennylane, Sage), CRM, WMS, payment methods (Stripe, Mollie, Adyen, Alma) and carriers (Colissimo, Chronopost, Mondial Relay).
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-graduation-cap" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Catalog management training</h3>
                <p className="ccrea-why__text">
                  2-hour admin training by video call: adding products, stock management, promotions, order management, reporting. You become autonomous on 100% of day-to-day tasks.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-stack" id="stack">
          <div className="container">
            <header className="ccrea-stack__head">
              <h2 className="ccrea-stack__title">Choosing the right e-commerce stack</h2>
              <p className="ccrea-stack__intro">
                We recommend the platform based on your volume, your UX ambitions and the weight of your business rules. No dogma: every project has its ideal stack.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bag-shopping" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Shopify Plus</p>
                <ul className="ccrea-stack__card-list">
                  <li>Fast to launch (4 wks)</li>
                  <li>B2C up to €500k/year</li>
                  <li>Rich app ecosystem</li>
                  <li>Ideal for DTC &amp; fashion</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-brands-wordpress" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">WooCommerce</p>
                <ul className="ccrea-stack__card-list">
                  <li>Best SEO control</li>
                  <li>Flexible business rules</li>
                  <li>Comfortable up to €1M/year</li>
                  <li>100% code ownership</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cube" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Prestashop</p>
                <ul className="ccrea-stack__card-list">
                  <li>B2B and large catalogs</li>
                  <li>Native multi-store</li>
                  <li>Strong in France</li>
                  <li>French ecosystem</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-layer-group" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Headless Next.js</p>
                <ul className="ccrea-stack__card-list">
                  <li>Maximum performance</li>
                  <li>Medusa, Saleor, Sanity</li>
                  <li>Premium experience</li>
                  <li>Scales to millions of €/year</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-cases" id="woocommerce" aria-labelledby="woocommerce-title">
          <div className="container">
            <header className="ccrea-cases__head">
              <span className="ccrea-why__eyebrow">WooCommerce</span>
              <h2 className="ccrea-cases__title" id="woocommerce-title">
                Our live WooCommerce stores
              </h2>
              <p className="ccrea-stack__intro" style={{ marginTop: '14px' }}>
                WooCommerce is the e-commerce extension for WordPress, the platform behind roughly three quarters of the sites we deliver. Our WooCommerce package: a store with up to 50 products for €2,999.99 excl. VAT, delivered in 1 month (
                <Link
                  href="/en/wordpress-website-design/#formats"
                  style={{ color: '#0f1115', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  what the package includes
                </Link>
                ). Three stores from our portfolio:
              </p>
            </header>
            <div className="ccrea-cases__grid">
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Medical supplies</span>
                <h3 className="ccrea-cases__name">Medical Market</h3>
                <p className="ccrea-cases__text">
                  WooCommerce store on a custom-coded theme. Over the six months after launch: Google clicks ×10, impressions ×3.6 and online orders +20%.
                </p>
                <Link
                  href="/en/portfolio/medical-market/"
                  style={{ display: 'inline-block', marginTop: '16px', fontSize: '14px', fontWeight: 800, color: '#ED6E63' }}
                >
                  Medical Market case study →
                </Link>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Home and lifestyle</span>
                <h3 className="ccrea-cases__name">CasaJaia</h3>
                <p className="ccrea-cases__text">
                  WooCommerce store built with Elementor Pro, for the world of home living and hospitality.
                </p>
                <Link
                  href="/en/portfolio/casajaia/"
                  style={{ display: 'inline-block', marginTop: '16px', fontSize: '14px', fontWeight: 800, color: '#ED6E63' }}
                >
                  CasaJaia case study →
                </Link>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Material handling equipment</span>
                <h3 className="ccrea-cases__name">SED Manutention</h3>
                <p className="ccrea-cases__text">
                  WooCommerce store built with Elementor Pro: a technical catalog of material handling equipment for professionals.
                </p>
                <Link
                  href="/en/portfolio/sed-paris/"
                  style={{ display: 'inline-block', marginTop: '16px', fontSize: '14px', fontWeight: 800, color: '#ED6E63' }}
                >
                  SED Manutention case study →
                </Link>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-midcta">
          <div className="container">
            <div className="ccrea-midcta__box">
              <div className="ccrea-midcta__left">
                <h3 className="ccrea-midcta__title">Not sure which platform is right for you?</h3>
                <p className="ccrea-midcta__text">
                  In a 30-minute brief, we tell you exactly which stack fits your volume, your team and your budget.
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
        <section className="ccrea-cases">
          <div className="container">
            <header className="ccrea-cases__head">
              <h2 className="ccrea-cases__title">3 types of e-commerce projects</h2>
            </header>
            <div className="ccrea-cases__grid">
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">B2C</span>
                <h3 className="ccrea-cases__name">DTC (Direct-to-Consumer) store</h3>
                <p className="ccrea-cases__text">
                  Fashion, cosmetics, food or lifestyle brand. Premium showcase site + optimized conversion funnel + strong product storytelling. Target volume: €100k to €2M/year in the first year.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">B2B</span>
                <h3 className="ccrea-cases__name">B2B catalog with online quotes</h3>
                <p className="ccrea-cases__text">
                  Distributor, wholesaler, manufacturer: customer-specific pricing, quotas, tiered discounts, quote requests, 30-day payment terms. WooCommerce or Prestashop depending on complexity.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Marketplace-ready</span>
                <h3 className="ccrea-cases__name">Multi-brand or multi-category site</h3>
                <p className="ccrea-cases__text">
                  Retailer with several in-house brands, or a niche site with a large catalog. Siloed SEO architecture, advanced filters, personalized recommendations, cross-category upsells.
                </p>
              </article>
            </div>
          </div>
        </section>
        <GeoPromo variant="ecommerce" />
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about e-commerce website design
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What budget do I need for a custom e-commerce site?{' '}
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
                    A custom e-commerce site starts at <strong>€12,000 excl. VAT</strong> for a catalog of up to 100 products (Shopify Plus or custom WooCommerce), rises to €25,000–40,000 excl. VAT for a large multi-category catalog with a connected ERP, and €50,000+ for a headless Next.js/Medusa build with a premium experience. Detailed quote within 24 hours of the discovery brief.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Which e-commerce platform should I choose: Shopify, WooCommerce or headless?{' '}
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
                    It depends on your volume and ambitions. <strong>Shopify</strong>: fast to launch, very clean for B2C up to €500k/year, but with per-transaction fees and rigid business rules.{' '}<strong>WooCommerce</strong>: more flexible, better SEO control, ideal up to €1M/year when you want to own your stack. <strong>Headless (Next.js + Medusa/Sanity)</strong>: maximum performance and a premium experience, when you are aiming for €1M+ and a site with strong UX/branding. We recommend the stack after the brief.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Are you a specialist WooCommerce agency?{' '}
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
                    Yes. WooCommerce, the e-commerce extension for WordPress, is part of our core business: roughly three quarters of the sites we deliver run on WordPress, and our portfolio includes three WooCommerce stores: Medical Market, CasaJaia and SED Manutention. Our WooCommerce package costs{' '}<strong>€2,999.99 excl. VAT</strong> for a store with up to 50 products, delivered in 1 month. Beyond 50 products or for specific integrations, we provide a custom quote; a fully custom e-commerce site starts at €12,000 excl. VAT. And if Shopify is a better fit for your project, we’ll tell you from the brief.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long does it take to deliver an e-commerce site?{' '}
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
                    A simple catalog (up to 100 SKUs): <strong>1 month</strong>. A large multi-category catalog: <strong>8 to 10 weeks</strong>. A premium headless Next.js build: <strong>10 to 14 weeks</strong>. These timelines include strategy, checkout UX design, technical integration, payment method setup, testing and admin training.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Will the conversion funnel be optimized?{' '}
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
                    Yes, it’s at the heart of the project. We design a checkout of 3 clicks maximum, with a persistent cart, one-page checkout, progress indicators, smart upsells and abandoned cart reminders by email/SMS. We measure the conversion rate before/after and iterate during the first 30 days to maximize revenue per visitor.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How does integration with my accounting software and ERP work?{' '}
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
                    We connect the e-commerce back office to your accounting tool (Pennylane, Sage, EBP, QuickBooks) via API or webhook to automatically sync orders, invoices and discounts. Same for your ERP (Odoo, SAP, Cegid): stock, catalog and order statuses stay aligned in real time. Zero double entry.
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
                <h2 className="creation-cta__title">Ready to launch your e-commerce site?</h2>
                <p className="creation-cta__text">
                  Free 30-minute discovery brief. We study your catalog, your market and your business rules. Detailed quote within 24 hours.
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
                    View our portfolio{' '}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'creation-site-ecommerce', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
