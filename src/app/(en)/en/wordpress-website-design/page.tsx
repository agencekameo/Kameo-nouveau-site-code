import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/en/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/app/(site)/creation-site-wordpress/styles';
import { PROOF, TARIFS_WP_AU } from '@/lib/site';
import { pageInfo } from '@/content/pages';

/* English version of /creation-site-wordpress/ (same content, translated). */
const PATH = '/en/wordpress-website-design/';
/* "Updated on … · Written by …" banner: date of the last real change of the French page (src/content/pages.ts). */
const MAJ = pageInfo(PATH)?.modified ?? new Date().toISOString();
const MAJ_TEXTE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(MAJ));
/* Dates in @/lib/site are French strings ("30 novembre 2026"): rendered as "November 30, 2026". */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function enDate(fr: string): string {
  const [d, m, y] = fr.trim().split(/\s+/);
  const i = MOIS.indexOf((m ?? '').toLowerCase());
  if (i < 0) return fr;
  return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(Number(y), i, parseInt(d, 10))),
  );
}
const TARIFS_AU = enDate(TARIFS_WP_AU);
const TITLE = 'WordPress Website Design in Paris: 3 Packages from €1,299 | Kameo';
const DESCRIPTION =
  'WordPress website design in Paris: landing page €1,299, business website €1,999, e-commerce €2,999.99 excl. VAT. Elementor Pro or custom-coded theme, SEO included. Free quote within 24 hours.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'WordPress Agency Paris', path: '/en/wordpress-agency-paris/' },
  { name: 'WordPress Website Design', path: '/en/wordpress-website-design/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function WordpressWebsiteDesignPage() {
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
              WordPress Design <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              WordPress Website Design in Paris: <br />
              <span className="page-hero__title-muted">3 packages, transparent pricing, fast delivery</span>
            </h1>
            <p className="page-hero__text">
              Kameo designs your custom WordPress website at published prices: landing page from €1,299 excl. VAT,
              business website from €1,999 excl. VAT, WooCommerce e-commerce from €2,999.99 excl. VAT. Every site is built
              with Elementor Pro or on a custom-coded theme, and designed for SEO from the strategy stage. Detailed quote
              within 24 hours, delivery in 14 days to 1 month depending on the package.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>★ 4.6/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>50+ websites</strong> delivered since 2023
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>97%</strong> of deadlines met
              </span>
            </div>
            <p style={{ margin: '14px 0 0', fontSize: '13px', opacity: 0.6 }}>
              Updated on <time dateTime={MAJ.slice(0, 10)}>{MAJ_TEXTE}</time>
              <br />
              Written by{' '}
              <Link href="/en/benjamin-dayan/" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                Benjamin Dayan
              </Link>
              , founder of Kameo
            </p>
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
              <a href="#formats" className="page-hero__btn page-hero__btn--secondary">
                See the 3 packages{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ POURQUOI NOUS (6 features création) ============ */}
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Why Kameo for your website</span>
              <h2 className="ccrea-why__title">A WordPress website with no unpleasant surprises</h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-stopwatch" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Detailed quote within 24 hours</h3>
                <p className="ccrea-why__text">
                  After a 30-minute brief, you receive a priced quote with the functional scope, a precise schedule and
                  detailed deliverables. Fixed price, no gray areas.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-calendar-check" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Deadlines met 97% of the time</h3>
                <p className="ccrea-why__text">
                  Our in-house team keeps its commitments. Of the 50+ projects delivered since 2023, 97% were delivered
                  within the timeframe stated in the quote. No middlemen: the two directors manage the projects themselves.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">100% custom WordPress design</h3>
                <p className="ccrea-why__text">
                  No off-the-shelf theme: your Figma mockup is built with Elementor Pro, or on a custom-coded theme when
                  the project calls for it. A fast, secure website that Google indexes without friction.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Built-in SEO from the strategy stage</h3>
                <p className="ccrea-why__text">
                  Keyword research, silo architecture, Schema.org markup, Core Web Vitals 90+: your WordPress website is
                  ready to rank the day it goes live. No SEO patched on after the fact.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-graduation-cap" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Training included</h3>
                <p className="ccrea-why__text">
                  You edit your own text, images and pages, without a developer. 1-hour training session by video call.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-handshake" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Zero subcontracting</h3>
                <p className="ccrea-why__text">
                  Design, development, SEO and copywriting are all handled by the same team. One point of contact, clear accountability, fast decisions.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ 3 FORMATS ============ */}
        <section className="pricing" id="formats">
          <div className="container">
            <header className="pricing__head">
              <span className="pricing__badge">
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-check" />
                </svg>
                Transparent pricing, no surprise quotes{' '}
              </span>
              <h2 className="pricing__title">Our WordPress website packages: landing page, business website, e-commerce</h2>
              <p className="pricing__intro">
                Landing page from <strong>€1,299 excl. VAT</strong>, business website from <strong>€1,999 excl. VAT</strong>,
                e-commerce from <strong>€2,999.99 excl. VAT</strong>. Pay in 3 installments at no extra cost above €3,000 excl. VAT.
                Prices exclude VAT (20% VAT on top) and are valid as of {TARIFS_AU}; hosting, domain name and photo or
                video content are not included.
              </p>
            </header>
            <div className="pricing__wrap">
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-file-lines" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Landing page</h3>
                <p className="pcard-offer__desc">
                  Ideal for creating or redesigning a web page that grabs attention and delivers concrete results with a
                  conversion-optimized design.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">Starting at</span>
                  <p className="pcard-offer__price">
                    €1,299 <small>excl. VAT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                                        1 page
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 14 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Search engine optimization (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Mobile-friendly (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Clean, modern design
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Dynamic animations
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Monthly analytics report
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Easy to use
                  </li>
                </ul>
              </article>
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-heart" />
                  </svg>
                </span>
                <div className="pcard-offer__title-row">
                  <h3 className="pcard-offer__title">Business website</h3>
                  <span className="pcard-offer__badge">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-fire" />
                    </svg>
                    Popular{' '}
                  </span>
                </div>
                <p className="pcard-offer__desc">
                  Designed for companies that want to grow their online presence with a professional website combining
                  design and marketing strategy.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">Starting at</span>
                  <p className="pcard-offer__price">
                    €1,999 <small>excl. VAT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                    Up to 5 pages
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 14 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Search engine optimization (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Mobile-friendly (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Clean, modern design
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Dynamic animations
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Monthly analytics report
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Easy to use
                  </li>
                </ul>
              </article>
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bag-shopping" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">E-commerce</h3>
                <p className="pcard-offer__desc">
                  Built for brands that want to sell online: product catalog, secure payments and a purchase journey
                  optimized to maximize your conversions.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">Starting at</span>
                  <p className="pcard-offer__price">
                    €2,999.99 <small>excl. VAT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                    Unlimited pages &amp; product catalog
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 1 month
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Search engine optimization (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-credit-card" />
                    </svg>
                    Secure, multi-currency payments
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Mobile-friendly (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Clean, modern design
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Monthly analytics report
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Intuitive inventory management
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF DES 3 FORMULES ============ */}
        <section className="ccrea-compare">
          <div className="container">
            <header className="ccrea-compare__head">
              <h2 className="ccrea-compare__title">The 3 packages at a glance</h2>
            </header>
            <div className="ccrea-compare__wrap">
              <table className="ccrea-compare__table">
                <thead>
                  <tr>
                    <th scope="col">What's included</th>
                    <th scope="col">Landing</th>
                    <th scope="col">Business</th>
                    <th scope="col">E-commerce</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Number of pages</th>
                    <td>1</td>
                    <td>5</td>
                    <td>Unlimited + catalog</td>
                  </tr>
                  <tr>
                    <th scope="row">Delivery time</th>
                    <td>14 days</td>
                    <td>14 days</td>
                    <td>1 month</td>
                  </tr>
                  <tr>
                    <th scope="row">Custom WordPress theme</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Figma mockup approved before development</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Technical and content SEO included</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Pre-configured blog</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">WooCommerce (payments, inventory)</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Multilingual (WPML/Polylang)</th>
                    <td>Optional</td>
                    <td>Optional</td>
                    <td>Optional</td>
                  </tr>
                  <tr>
                    <th scope="row">Editing training (1-hour video call)</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Post-launch support</th>
                    <td>30 days</td>
                    <td>30 days</td>
                    <td>30 days</td>
                  </tr>
                  <tr>
                    <th scope="row">Hosting and domain name</th>
                    <td>Not included</td>
                    <td>Not included</td>
                    <td>Not included</td>
                  </tr>
                  <tr>
                    <th scope="row">Photos and videos</th>
                    <td>Not included</td>
                    <td>Not included</td>
                    <td>Not included</td>
                  </tr>
                  <tr>
                    <th scope="row">Starting at (excl. VAT)</th>
                    <td>
                      <strong>€1,299</strong>
                    </td>
                    <td>
                      <strong>€1,999</strong>
                    </td>
                    <td>
                      <strong>€2,999.99</strong>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">That is, including 20% VAT (incl. VAT)</th>
                    <td>€1,558.80</td>
                    <td>€2,398.80</td>
                    <td>€3,599.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ BUDGET SUR 3 ANS ============ */}
        {/* Plan d'action GEO (02/12/2026) : « présenter sur la page de prix un devis type et le coût sur trois ans,
            maintenance comprise », « confirmer le caractère HT ou TTC » et « un encart sur ce qui n'est pas inclus, avec
            un lien vers France Num ». Uniquement des prix publiés sur le site (vitrine, forfaits de maintenance) et les
            repères du guide France Num « Combien payer pour un site web ou un site e-commerce ? » (mis à jour le
            27/10/2026, relu le 02/12/2026). Mêmes chiffres que l'article « Combien coûte un site internet vitrine pour
            une PME ? » (outil de rédaction). TTC = HT × 1,2. */}
        <section className="ccrea-budget" id="budget-3-ans" aria-labelledby="budget-title">
          <div className="container">
            <header className="ccrea-budget__head">
              <h2 className="ccrea-budget__title" id="budget-title">
                How much does a business website cost over 3 years, maintenance included?
              </h2>
              <p className="ccrea-budget__intro">
                A sample quote for a 5-page business website, based on our published prices as of {TARIFS_AU}. All our
                prices exclude VAT: add 20% VAT for the price including VAT.
              </p>
            </header>
            <div className="ccrea-compare__wrap">
              <table className="ccrea-compare__table">
                <caption className="sr-only">
                  Sample quote for a Kameo business website and cost over 3 years with maintenance, excluding and including VAT
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Excl. VAT</th>
                    <th scope="col">Incl. VAT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      Business website design and build
                      <span className="ccrea-budget__detail">
                        Up to 5 pages, Figma mockup, technical SEO, 1-hour training, 30 days of support, delivered in
                        14 days
                      </span>
                    </th>
                    <td>€1,999</td>
                    <td>€2,398.80</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Essential maintenance plan for 36 months
                      <span className="ccrea-budget__detail">€79 excl. VAT per month, no commitment</span>
                    </th>
                    <td>€2,844</td>
                    <td>€3,412.80</td>
                  </tr>
                  <tr className="ccrea-budget__total">
                    <th scope="row">Kameo total over 3 years</th>
                    <td>€4,843</td>
                    <td>€5,811.60</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Hosting and domain name for 3 years (not included)
                      <span className="ccrea-budget__detail">
                        France Num benchmarks: €5 to €50 excl. VAT per month for hosting, €5 to €50 excl. VAT per year for the domain
                      </span>
                    </th>
                    <td>€195 to €1,950</td>
                    <td>€234 to €2,340</td>
                  </tr>
                  <tr className="ccrea-budget__total">
                    <th scope="row">Total over 3 years, hosting and domain included</th>
                    <td>€5,038 to €6,793</td>
                    <td>€6,045.60 to €8,151.60</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Alternative: Kameo total with the Pro maintenance plan
                      <span className="ccrea-budget__detail">
                        €149 excl. VAT per month for 36 months (€5,364 excl. VAT), with 1 hour of development per month;
                        hosting and domain not included
                      </span>
                    </th>
                    <td>€7,363</td>
                    <td>€8,835.60</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="ccrea-budget__grid">
              <div className="ccrea-budget__box">
                <h3>What our prices do not include</h3>
                <ul>
                  <li>Hosting, with the hosting provider of your choice.</li>
                  <li>The domain name, to be registered in your name.</li>
                  <li>Photos and videos (photo shoot or stock images).</li>
                  <li>
                    More than 5 pages, multilingual features, a member area or a CRM integration: custom quote.
                  </li>
                  <li>
                    Maintenance after the 30 days of support: optional, with our{' '}
                    <Link href="/en/wordpress-maintenance/">plans from €79 excl. VAT per month</Link>.
                  </li>
                </ul>
              </div>
              <div className="ccrea-budget__box">
                <h3>Putting this budget in context</h3>
                <p style={{ margin: 0 }}>
                  According to the website purchasing observatory (Observatoire de l&apos;achat de sites internet) cited by{' '}
                  <a
                    href="https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e"
                    target="_blank"
                    rel="noopener"
                  >
                    France Num
                  </a>{' '}
                  (guide updated on October 27, 2026), a fixed-price business website costs a median of €1,200, and
                  maintenance a median of €49 per month, without specifying whether VAT is included. Our business website
                  at €1,999 excl. VAT is above this median: it includes custom design, SEO and training. The other cost
                  items are detailed in our article{' '}
                  <Link href="/blog/combien-coute-un-site-internet-vitrine/">
                    how much a business website costs for an SME (in French)
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* ============ MÉTHODOLOGIE 6 ÉTAPES DÉTAILLÉE ============ */}
        <section className="ccrea-steps">
          <div className="container">
            <header className="ccrea-steps__head">
              <h2 className="ccrea-steps__title">Designing and developing your WordPress website: our 6-step method</h2>
            </header>
            <ol className="ccrea-steps__list">
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">01</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Discovery brief <span className="ccrea-steps__duration">30 min · free</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    A video call. We get to know your business, your audience, your competitors, your business goals and
                    your budget. If we're a good fit, we move ahead. If not, we point you in the right direction,
                    honestly.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>written summary, honest recommendation.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">02</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Detailed quote <span className="ccrea-steps__duration">24 h</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    You receive a priced quote within 24 hours with the functional scope, schedule, deliverables for each
                    stage and a fixed price. Payment terms: 40% on order, 40% on delivery of the mockup, 20% at launch.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>detailed quote, terms of sale, schedule.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">03</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    SEO audit and strategic scoping <span className="ccrea-steps__duration">2 to 3 days</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Keyword research for your industry, SERP analysis, competitor benchmark, sitemap and silo structure.
                    The SEO backbone is defined before any design or code. It's the foundation of a site that will rank.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>SEO report, sitemap, content plan, client sign-off.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">04</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Copywriting and mockups <span className="ccrea-steps__duration">4 to 10 days</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    In parallel: we write the SEO content for each page and our art director designs the Figma mockups.
                    You approve both before we write a single line of code. Up to 2 rounds of feedback included.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>written content, desktop + mobile Figma mockup.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">05</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Custom WordPress development <span className="ccrea-steps__duration">7 to 18 days</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Pixel-perfect build with Elementor Pro, or a custom-coded theme depending on the project, Core Web
                    Vitals optimization, Schema.org markup, security. The site is documented for what comes next.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>site on a staging environment, access for acceptance testing.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">06</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Launch and training <span className="ccrea-steps__duration">1 to 2 days</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Migration to your final hosting, launch, submission to Google Search Console, video training on editing
                    your site (1 hour) and handover of your personalized Notion documentation. Bonus: 30 days of technical
                    support included.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Deliverables:</strong>live site, training, documentation, 30-day support.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        {/* ============ STACK TECHNIQUE ============ */}
        <section className="ccrea-stack">
          <div className="container">
            <header className="ccrea-stack__head">
              <h2 className="ccrea-stack__title">The tech stack behind your WordPress website</h2>
              <p className="ccrea-stack__intro">
                No magic: we use proven tools that we know inside out, and we avoid anything that drags down
                performance or creates needless technical debt.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Front-end</h3>
                <ul className="ccrea-stack__card-list">
                  <li>WordPress 6.x</li>
                  <li>Elementor Pro</li>
                  <li>Custom-coded theme (PHP) depending on the project</li>
                  <li>Modern CSS (variables, grid)</li>
                  <li>Lightweight vanilla JavaScript</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Performance</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Optimized WebP images</li>
                  <li>Native lazy-loading</li>
                  <li>Inlined critical CSS</li>
                  <li>Server cache + CDN</li>
                  <li>Core Web Vitals 90+ on mobile</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">SEO</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Yoast or Rank Math</li>
                  <li>Schema.org JSON-LD</li>
                  <li>Dynamic sitemap.xml</li>
                  <li>Robots.txt and redirects</li>
                  <li>Search Console integration</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Security</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Admin hardening (URL, 2FA)</li>
                  <li>Wordfence or Sucuri</li>
                  <li>Off-site backups</li>
                  <li>Let's Encrypt SSL</li>
                  <li>GDPR (consent, forms)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF VS AUTRES TECHNO ============ */}
        <section className="ccrea-vs" id="comparatif">
          <div className="container">
            <header className="ccrea-vs__head">
              <h2 className="ccrea-vs__title">Custom WordPress vs other solutions</h2>
              <p className="ccrea-vs__intro">
                We've seen every technology come and go. Our conviction is that{' '}
                <strong>custom WordPress still offers the best balance of power, price and longevity</strong> for 90%
                of SME projects. Here is our honest comparison.
              </p>
            </header>
            <div className="ccrea-vs__wrap">
              <table className="ccrea-vs__table">
                <thead>
                  <tr>
                    <th scope="col">Criterion</th>
                    <th scope="col" className="is-winner">
                      <span className="ccrea-vs__winner-badge">
                        <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-crown" />
                        </svg>
                                                Recommended
                      </span>
                      <span className="ccrea-vs__winner-title">Custom WordPress</span>
                    </th>
                    <th scope="col">WP + off-the-shelf theme</th>
                    <th scope="col">Webflow</th>
                    <th scope="col">Wix / Squarespace</th>
                    <th scope="col">Shopify</th>
                    <th scope="col">Framer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Upfront cost</th>
                    <td className="is-winner ccrea-vs__rate--top">€€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                    <td className="ccrea-vs__rate--mid">€€€</td>
                    <td className="ccrea-vs__rate--top">€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                  </tr>
                  <tr>
                    <th scope="row">Recurring cost (subscription)</th>
                    <td className="is-winner ccrea-vs__rate--top">€0</td>
                    <td className="ccrea-vs__rate--top">€0</td>
                    <td className="ccrea-vs__rate--low">~€30/month</td>
                    <td className="ccrea-vs__rate--low">~€25/month</td>
                    <td className="ccrea-vs__rate--low">~€40/month + %</td>
                    <td className="ccrea-vs__rate--low">~€20/month</td>
                  </tr>
                  <tr>
                    <th scope="row">Technical SEO</th>
                    <td className="is-winner ccrea-vs__rate--top">Excellent</td>
                    <td className="ccrea-vs__rate--mid">Good but heavy</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--low">Limited</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                  </tr>
                  <tr>
                    <th scope="row">Performance (CWV)</th>
                    <td className="is-winner ccrea-vs__rate--top">Optimized</td>
                    <td className="ccrea-vs__rate--low">Often slow</td>
                    <td className="ccrea-vs__rate--top">Good</td>
                    <td className="ccrea-vs__rate--mid">Variable</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--top">Excellent</td>
                  </tr>
                  <tr>
                    <th scope="row">Freedom / customization</th>
                    <td className="is-winner ccrea-vs__rate--top">Complete</td>
                    <td className="ccrea-vs__rate--mid">Limited by the theme</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--low">Very limited</td>
                    <td className="ccrea-vs__rate--low">E-commerce framework</td>
                    <td className="ccrea-vs__rate--mid">Design-first</td>
                  </tr>
                  <tr>
                    <th scope="row">Ownership / portability</th>
                    <td className="is-winner ccrea-vs__rate--top">100% yours</td>
                    <td className="ccrea-vs__rate--top">100% yours</td>
                    <td className="ccrea-vs__rate--low">Hosted by Webflow</td>
                    <td className="ccrea-vs__rate--low">Platform lock-in</td>
                    <td className="ccrea-vs__rate--low">Shopify lock-in</td>
                    <td className="ccrea-vs__rate--low">Hosted by Framer</td>
                  </tr>
                  <tr>
                    <th scope="row">Long-term scalability</th>
                    <td className="is-winner ccrea-vs__rate--top">Excellent</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                    <td className="ccrea-vs__rate--low">Hits a ceiling fast</td>
                    <td className="ccrea-vs__rate--mid">Good (e-com)</td>
                    <td className="ccrea-vs__rate--mid">Good</td>
                  </tr>
                  <tr>
                    <th scope="row">Serious e-commerce</th>
                    <td className="is-winner ccrea-vs__rate--top">WooCommerce</td>
                    <td className="ccrea-vs__rate--mid">WooCommerce</td>
                    <td className="ccrea-vs__rate--mid">Webflow Ecommerce</td>
                    <td className="ccrea-vs__rate--low">Limited</td>
                    <td className="ccrea-vs__rate--top">Core business</td>
                    <td className="ccrea-vs__rate--low">Not suitable</td>
                  </tr>
                  <tr>
                    <th scope="row">Best suited for…</th>
                    <td className="is-winner ccrea-vs__rate--top">SMEs, scale-ups, brands</td>
                    <td className="ccrea-vs__rate--mid">Freelancers</td>
                    <td className="ccrea-vs__rate--mid">Design-driven startups</td>
                    <td className="ccrea-vs__rate--mid">Very small projects</td>
                    <td className="ccrea-vs__rate--mid">Pure-play e-commerce</td>
                    <td className="ccrea-vs__rate--mid">Portfolio sites</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ CAS CLIENTS CHIFFRÉS ============ */}
        <section
          className="wp-cases"
          style={{ padding: 'clamp(64px, 8vw, 100px) 0', background: '#fff' }}
          id="cas-clients"
        >
          <div className="container">
            <header style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto clamp(40px, 5vw, 56px)' }}>
              <span className="ccrea-why__eyebrow">Recent case studies</span>
              <h2
                style={{
                  fontSize: 'clamp(28px,3.4vw,44px)',
                  fontWeight: '900',
                  letterSpacing: '-.03em',
                  lineHeight: '1.1',
                  color: '#0f1115',
                  margin: '0',
                }}
              >
                The numbers speak. <br />
                For us.
              </h2>
            </header>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '22px',
                maxWidth: '1000px',
                margin: '0 auto',
              }}
            >
              <article
                style={{
                  background: '#fff',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '22px',
                  padding: 'clamp(22px,2.4vw,30px)',
                  boxShadow: '0 24px 50px -28px rgba(15,17,21,.14)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span style={{ fontWeight: '800', fontSize: '16px', color: '#0f1115' }}>Nexus Games</span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      color: '#ED6E63',
                      background: 'rgba(237,110,99,.1)',
                      border: '1px solid rgba(237,110,99,.25)',
                      padding: '4px 11px',
                      borderRadius: '999px',
                    }}
                  >
                    6 months after launch
                  </span>
                </div>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(15,17,21,.04)',
                    border: '1px solid rgba(15,17,21,.06)',
                    marginBottom: '18px',
                    minHeight: '130px',
                  }}
                >
                  <img
                    src="/images/landing_page/Nexusgames.webp"
                    alt="Google Search Console chart for Nexus Games"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    width="1292"
                    height="394"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×3
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      clicks / day
                      <br />
                      180 → 550
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×10
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      impressions
                      <br />4K → 40K
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      18 → 4
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      average position
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  Nexus Games is a company owned by Benjamin Dayan, founder of Kameo. Its website is built with Next.js,
                  not WordPress: this case shows our SEO work.
                </p>
              </article>
              <article
                style={{
                  background: '#fff',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '22px',
                  padding: 'clamp(22px,2.4vw,30px)',
                  boxShadow: '0 24px 50px -28px rgba(15,17,21,.14)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span style={{ fontWeight: '800', fontSize: '16px', color: '#0f1115' }}>Medical Market</span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      color: '#ED6E63',
                      background: 'rgba(237,110,99,.1)',
                      border: '1px solid rgba(237,110,99,.25)',
                      padding: '4px 11px',
                      borderRadius: '999px',
                    }}
                  >
                    6 months after launch
                  </span>
                </div>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(15,17,21,.04)',
                    border: '1px solid rgba(15,17,21,.06)',
                    marginBottom: '18px',
                    minHeight: '130px',
                  }}
                >
                  <img
                    src="/images/landing_page/MedicalMarket.webp"
                    alt="Medical Market WordPress website by Kameo: Search Console chart"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    width="1280"
                    height="393"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×10
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      clicks
                      <br />6 → 60
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×3.6
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      impressions
                      <br />
                      700 → 2,500
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      +20%
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      online orders
                    </div>
                  </div>
                </div>
                {/* Plan d'action GEO (02/12/2026) : stack et source, reprises de realisations.ts (medical-market). */}
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  WooCommerce store on WordPress, with a custom-coded theme, delivered in 1 month. Clicks and impressions
                  measured in Google Search Console over the 6 months following launch.{' '}
                  <Link href="/en/portfolio/medical-market/" style={{ color: '#0f1115', fontWeight: 700 }}>
                    Read the Medical Market case study
                  </Link>
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ ÉQUIPE ============ */}
        {/* ============ WOOCOMMERCE APPROFONDI ============ */}
        <section className="ccrea-woo">
          <div className="container">
            <header className="ccrea-woo__head">
              <span className="ccrea-woo__eyebrow">WordPress e-commerce</span>
              <h2 className="ccrea-woo__title">
                WooCommerce: why it became the go-to e-commerce solution on WordPress
              </h2>
              <p className="ccrea-woo__intro">
                23% of online stores worldwide run on WooCommerce. That dominance is no accident: here is what
                WooCommerce actually brings to a French online store, and when it makes sense to use it rather than a
                SaaS alternative.
              </p>
            </header>
            <div className="ccrea-woo__grid">
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Payments &amp; checkout</h3>
                <p className="ccrea-woo__card-text">
                  WooCommerce integrates natively with Stripe, PayPal, Mollie, Adyen, Klarna, Apple Pay and Google Pay. The
                  Stripe gateway handles 3D Secure 2, SEPA transfers, interest-free payment in 3 or 4 installments, and
                  recurring subscriptions. Everything is PCI-DSS compliant without you ever storing a single piece of card data.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">VAT &amp; French accounting</h3>
                <p className="ccrea-woo__card-text">
                  Automatic VAT calculation based on the delivery country, multiple rates (5.5% / 10% / 20%), compliant PDF
                  invoices (article 289 of the French General Tax Code), export to French accounting tools: Pennylane,
                  Sellsy, Sage, Cegid via API or Zapier.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Logistics &amp; shipping</h3>
                <p className="ccrea-woo__card-text">
                  Native connection to Chronopost, Colissimo, Mondial Relay, DPD and UPS. Rates calculated by weight and
                  destination, automatic label generation, parcel tracking built into the customer account. For high
                  volumes, integration with WMS tools (Boxtal, ShipStation).
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Inventory &amp; products</h3>
                <p className="ccrea-woo__card-text">
                  Product variations (size, color, finish), stock per warehouse, low-stock alerts, automatic cross-sells
                  and upsells, downloadable products, subscription products. CSV or Excel import / export to update the
                  catalog in bulk.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Built-in e-commerce SEO</h3>
                <p className="ccrea-woo__card-text">
                  Clean URLs, Schema.org Product and Offer markup, review structured data (AggregateRating), a dedicated
                  product sitemap, WebP image optimization, lazy loading. Yoast WooCommerce or Rank Math adds dynamic
                  meta titles and facet control.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Marketing &amp; conversion</h3>
                <p className="ccrea-woo__card-text">
                  Advanced coupons and promotions (first purchase, minimum cart, BOGO), abandoned cart email reminders
                  (Klaviyo, Brevo), exit-intent pop-ups, loyalty program (points, referrals), live chat (Crisp, Tidio).
                  A fully customizable conversion funnel.
                </p>
              </article>
            </div>
            <div className="ccrea-woo__vs">
              <h3 className="ccrea-woo__vs-title">WooCommerce vs Shopify vs Prestashop: our honest take</h3>
              <p className="ccrea-woo__vs-text">
                <strong>WooCommerce</strong> wins on control, flexibility, SEO and recurring cost (no platform
                subscription, just hosting + plugins). Ideal for 50 to 5,000 products, with a strong need for editorial
                content (blog, guides, magazine). <br />
                <br />
                <strong>Shopify</strong> wins on speed of setup and operational robustness, at the cost of a monthly
                subscription + commission, constrained SEO (fixed URLs, limited blog) and strong lock-in. <br />
                <br />
                <strong>Prestashop</strong> remains relevant in France for large B2B catalogs, but suffers from a
                smaller ecosystem than WooCommerce and higher module costs over the long run. <br />
                <br />
                For most French online stores with 50 to 5,000 SKUs,{' '}
                <strong>WooCommerce still offers the best balance of control, cost and SEO</strong>. Our{' '}
                <a href="/en/wordpress-agency-paris/" style={{ color: '#ED6E63', fontWeight: '700' }}>
                  WordPress agency in Paris
                </a>{' '}
                has delivered more than 15 WooCommerce stores since 2023; see our{' '}
                <a href="#cas-clients" style={{ color: '#ED6E63', fontWeight: '700' }}>
                                    Medical Market
                </a>{' '}
                case study for a concrete example.{' '}
              </p>
            </div>
          </div>
        </section>
        <section className="ccrea-team">
          <div className="container">
            <header className="ccrea-team__head">
              <span className="ccrea-team__eyebrow">The team that builds your website</span>
              <h2 className="ccrea-team__title">
                You talk directly to the directors, with no middlemen or subcontracting
              </h2>
              <p className="ccrea-team__intro">
                Kameo is a team of 6&nbsp;people. The project managers are the two directors, Benjamin Dayan and Louison
                Boutet: you work with them from the brief, throughout the project, and they train you at delivery.
              </p>
            </header>
            <div className="ccrea-team__grid">
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/benjamin.webp"
                    alt="Benjamin Dayan, founder of Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Benjamin Dayan</h3>
                <p className="ccrea-team__role">Founder · Strategy &amp; SEO</p>
                <p className="ccrea-team__bio">
                  Leads SEO strategy, project scoping and client relations. Makes sure your WordPress website is built
                  to rank from launch day.
                </p>
              </article>
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/Aysha.webp"
                    alt="Aysha, art director at Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Aysha</h3>
                <p className="ccrea-team__role">Art director</p>
                <p className="ccrea-team__bio">
                  Designs the Figma mockups for your WordPress website. Design that guides the eye, builds trust and
                  prompts action.
                </p>
              </article>
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/Louison.webp"
                    alt="Louison Boutet, managing director of Kameo"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Louison Boutet</h3>
                <p className="ccrea-team__role">Managing director · WordPress project manager</p>
                <p className="ccrea-team__bio">
                  Manages your projects with Benjamin, builds your website (Elementor Pro or custom-coded theme),
                  optimizes Core Web Vitals and handles the launch.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ GARANTIES POST-LIVRAISON ============ */}
        <section className="ccrea-guard">
          <div className="container">
            <div className="ccrea-guard__wrap">
              <div>
                <span className="ccrea-guard__eyebrow">Post-launch guarantees</span>
                <h2 className="ccrea-guard__title">What happens once your website is live</h2>
                <p className="ccrea-guard__text">
                  Many agencies disappear at delivery. Not us. Our post-launch commitment is clearly defined, written into
                  the quote, and applied to the letter. You're never left alone with your website.
                </p>
              </div>
              <ul className="ccrea-guard__list">
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">30 days of technical support included</p>
                    <p className="ccrea-guard__desc">
                      Bug, admin issue, small tweak: we step in free of charge for one month after launch.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Training on editing your website (1-hour video call)</p>
                    <p className="ccrea-guard__desc">
                      We train you on your WordPress admin with real-life use cases: adding a page, editing the menu,
                      publishing a post.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Recovery backup</p>
                    <p className="ccrea-guard__desc">
                      You keep a full backup of the delivered website. If something serious goes wrong, we can restore
                      everything in under an hour.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Optional maintenance from €79 excl. VAT/month</p>
                    <p className="ccrea-guard__desc">
                      To go beyond the 30 free days, our maintenance plan takes over. No commitment, cancel any
                      month.{' '}
                      <Link href="/en/wordpress-maintenance/" style={{ color: '#ED6E63' }}>
                        See the plans
                      </Link>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ============ CARROUSEL PROJETS WP ============ */}
        <section className="carousel" aria-label="Our WordPress projects">
          <div className="carousel__track" id="carouselTrack">
            <article className="pcard">
              <Link href="/en/portfolio/medical-market/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/medical-market.webp"
                    width="800"
                    height="445"
                    alt="Medical Market project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Medical Market</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Website</span>
                      <span>Social media</span>
                      <span>Google Business Profile</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/en/portfolio/dronespec/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/dronespec.webp"
                    width="800"
                    height="600"
                    alt="DroneSpec project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">DroneSpec</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/en/portfolio/les-cars-du-plateau/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/les-cars-du-plateau.webp"
                    width="1535"
                    height="829"
                    alt="Les Cars du Plateau project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Les Cars du Plateau</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/en/portfolio/claimz/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/claimz.webp"
                    width="800"
                    height="454"
                    alt="Claimz project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Claimz</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social Media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Ad performance
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/en/portfolio/medical-market/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/medical-market.webp"
                    width="800"
                    height="445"
                    alt="Medical Market project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Medical Market</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Website</span>
                      <span>Social media</span>
                      <span>Google Business Profile</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/en/portfolio/dronespec/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/dronespec.webp"
                    width="800"
                    height="600"
                    alt="DroneSpec project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">DroneSpec</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/en/portfolio/les-cars-du-plateau/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/les-cars-du-plateau.webp"
                    width="1535"
                    height="829"
                    alt="Les Cars du Plateau project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Les Cars du Plateau</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/en/portfolio/claimz/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/claimz.webp"
                    width="800"
                    height="454"
                    alt="Claimz project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Claimz</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social Media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Ad performance
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          </div>
          <div className="carousel__cta">
            <Link href="/en/portfolio/" className="btn btn--outline-pill">
              See more projects{' '}
              <span className="btn--outline-pill__icon">
                <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-arrow-up-right-from-square" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <GeoPromo variant="wordpress" />
        {/* ============ FAQ création-spécifique ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Frequently asked questions about WordPress website design
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What exactly does the €1,299 price for a WordPress landing page include?{' '}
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
                    The price includes: <strong>a custom WordPress page</strong> (not a template), conversion-focused
                    copywriting by our team, desktop and mobile Figma design, the WordPress build, a connected contact
                    form, GA4 and Meta Pixel tracking, GDPR compliance, technical SEO and launch.{' '}
                    <strong>Not included:</strong> photo/video content, hosting (€50 to €500/year, your choice), the
                    domain name.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What does the €1,999 excl. VAT business website price include? How many pages exactly?{' '}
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
                    The business website package covers <strong>up to 5 pages</strong> agreed in the quote: home, about,
                    services, blog and contact. Beyond 5 pages or for specific features (member area, multilingual, CRM
                    integration), we switch to a custom quote. The 1-hour training on editing the site is included.{' '}
                    <strong>Not included:</strong> hosting, the domain name and photo or video content.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What does the €2,999.99 excl. VAT WooCommerce e-commerce price include?{' '}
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
                    The e-commerce package covers a custom WooCommerce store with <strong>up to 50 product pages</strong>{' '}
                    (manual catalog entry or CSV import), an optimized checkout, Stripe or Mollie payments, inventory
                    management, SEO-friendly product pages, Meta pixel + GA4 e-commerce tracking, and training on
                    managing your catalog. Beyond 50 SKUs or for specific integrations (ERP, marketplace, dropshipping),
                    custom quote. <strong>Not included:</strong> hosting, the domain name and photo or video content.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Elementor Pro or custom-coded theme: how do you choose?{' '}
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
                    It depends on the project. Most of our websites are built with <strong>Elementor Pro</strong>, like{' '}
                    <Link href="/en/portfolio/defikart/">Défikart</Link> or{' '}
                    <Link href="/en/portfolio/axistone-capital/">Axistone Capital</Link>: you edit text, images and
                    pages yourself, visually, and any WordPress provider can take over the site. Some projects, such as{' '}
                    <Link href="/en/portfolio/dronespec/">DroneSpec</Link>{' '}
                    or <Link href="/en/portfolio/medical-market/">Medical Market</Link>, have a{' '}
                    <strong>custom-coded theme</strong>. Either way, the design starts from a Figma mockup created for
                    you, never from an off-the-shelf theme. Our <Link href="/en/portfolio/wordpress/">WordPress portfolio</Link>{' '}
                    shows how each site was built.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens if I want to add pages or features during the project?{' '}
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
                    No problem, but we keep things clear: together we assess the impact on scope, timeline and price. If
                    the addition fits within the planned package, we include it at no extra cost. If it goes beyond, we
                    sign a <strong>written amendment</strong> that prices the extra work precisely. No surprises on the
                    final invoice.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Will my WordPress website be easy to edit myself after delivery?{' '}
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
                    Yes, your content, pages, blog and images can all be edited from the WordPress admin, visually with{' '}
                    <strong>Elementor Pro</strong> on most of our sites. The 1-hour video training gives you all the
                    right habits. For more technical changes (new feature, CRM integration), our{' '}
                    <Link href="/en/wordpress-maintenance/">maintenance</Link> plan takes over.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens after the website is delivered?{' '}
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
                    Included in every package: <strong>30 days of free technical support</strong> (bug, admin issue, small
                    tweak), a 1-hour training session by video call, and a recovery backup. After the 30 days, our{' '}
                    <Link href="/en/wordpress-maintenance/">WordPress maintenance plan</Link> from €79 excl. VAT/month
                    takes over (updates, backups, security, support). No commitment.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* ============ CTA FINAL ============ */}
        <section className="creation-cta">
          <div className="creation-cta__container">
            <div className="creation-cta__box">
              <div className="creation-cta__wrap">
                <h2 className="creation-cta__title">Let's start your WordPress project</h2>
                <p className="creation-cta__text">
                  A free 30-minute discovery brief, with no commitment. You leave with an honest recommendation, even if
                  we don't end up working together. Detailed quote within 24 hours.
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

      <JsonLd data={[...pageSchemas, websiteGraph({ path: PATH, title: TITLE })]} />
    </>
  );
}
