import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/en/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/app/(site)/agence-wordpress-paris/styles';
import { CHIFFRES_AU, PROOF, TARIFS_WP_AU } from '@/lib/site';
import { pageInfo } from '@/content/pages';
import { NB_WOOCOMMERCE, REALISATIONS_WORDPRESS } from '@/content/en/realisations';

/* English version of /agence-wordpress-paris/ (same content, translated). */
const PATH = '/en/wordpress-agency-paris/';
/* Displayed update date: the one in src/content/pages.ts, never written by hand. */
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
const CHIFFRES_DATE = enDate(CHIFFRES_AU);
const TARIFS_DATE = enDate(TARIFS_WP_AU);
const AVIS_NOTE = PROOF.avisNote.replace(',', '.');
const TITLE = 'WordPress Agency in Paris: Websites from €1,299 excl. VAT | Kameo';
const DESCRIPTION =
  'WordPress agency in Paris: custom website design, redesign and maintenance. Published prices from €1,299 excl. VAT, business website delivered in 14 days, quote within 24 hours.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'WordPress Agency Paris', path: '/en/wordpress-agency-paris/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function WordpressAgencyParisPage() {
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
              WordPress Agency <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              WordPress Agency in Paris: <br />
              <span className="page-hero__title-muted">custom websites that convert</span>
            </h1>
            <p className="page-hero__text">
              Kameo is a WordPress agency founded in 2023, with an address in Paris's 16th arrondissement. We design,
              redesign and maintain custom WordPress websites for SMEs, startups and demanding brands, at published
              prices: landing page €1,299 excl. VAT, business website €1,999 excl. VAT, WooCommerce e-commerce €2,999.99
              excl. VAT. Business website delivered in 14 days, quote within 24 hours. As of {CHIFFRES_DATE}, more than{' '}
              {PROOF.projetsTotal} websites delivered since 2023, about three quarters of them on WordPress.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>★ 4.6/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>50+ companies</strong> supported since 2023
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                6 rue des Pâtures,{' '}
                <strong>
                  Paris 16<sup>th</sup>
                </strong>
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
            <a
              href="https://calendly.com/contact-agence-kameo/30min"
              target="_blank"
              rel="noopener"
              className="page-hero__btn"
            >
              Start my WordPress project{' '}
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
          </div>
        </section>
        {/* ============ POURQUOI NOUS ============ */}
        <section className="features">
          <div className="container">
            <h2 className="sr-only">Why choose our WordPress agency in Paris</h2>
            <div className="features__wrap">
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-people-group" />
                    </svg>
                  </span>
                  <h3 className="feature__title">A dedicated WordPress team, a single point of contact</h3>
                </div>
                <p className="feature__text">
                  Design, WordPress development and SEO are handled by the same team, which stays with you from the
                  brief to maintenance. No middleman watering down your brief: a single point of contact, meetings by
                  video call, a project that moves fast and straight.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-code" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Custom WordPress, not a dressed-up ready-made theme</h3>
                </div>
                <p className="feature__text">
                  Every site starts from a Figma mockup created for you, then is built with Elementor Pro, or on a
                  custom-coded theme when the project calls for it. Semantic structure, optimized speed, content you edit
                  yourself. The result: a fast, secure website that is easy to evolve and that Google indexes without
                  friction.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                  </span>
                  <h3 className="feature__title">SEO built in from the design stage, not an add-on</h3>
                </div>
                <p className="feature__text">
                  Keyword research, SERP analysis, silo architecture, Schema.org markup, optimized Core Web Vitals, XML
                  sitemap, robots.txt management: your WordPress website is delivered ready to rank. Our clients see
                  their first Google rankings move within 3 to 6 months of launch.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-bullseye" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Built to convert, not just to look good</h3>
                </div>
                <p className="feature__text">
                  A beautiful website that doesn't convert is useless. Every page is structured according to proven
                  copywriting and UX principles: visual hierarchy, social proof, removed micro-frictions, tested CTAs. Our
                  WordPress websites are designed to turn traffic into quote requests, purchases or booked appointments.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-bolt" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Performance and Core Web Vitals in the green</h3>
                </div>
                <p className="feature__text">
                  Optimized WebP images, lazy-loading, inlined critical CSS, minimal JavaScript, server cache and CDN. Our
                  WordPress websites score 90+ on PageSpeed mobile and pass Google's Core Web Vitals without breaking a
                  sweat. Speed is a direct ranking factor and a massive conversion lever.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-shield-halved" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Security, GDPR and long-term maintenance</h3>
                </div>
                <p className="feature__text">
                  Controlled WordPress updates, automatic backups, admin hardening, GDPR compliance (cookies, forms,
                  data). And after launch, we remain your point of contact to evolve the site, add sections and launch
                  campaigns. No website delivered and then abandoned.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ 3 SERVICES WORDPRESS (silo enfants) ============ */}
        <section className="wp-services" id="services">
          <div className="container">
            <header className="wp-services__head">
              <span className="wp-services__eyebrow">Our WordPress services</span>
              <h2 className="wp-services__title">WordPress website design, redesign and maintenance</h2>
              <p className="wp-services__intro">
                Whether you're launching a new business, modernizing an aging website or looking for a reliable partner
                to look after your existing installation, our Paris WordPress agency covers your website's entire
                lifecycle.
              </p>
            </header>
            <div className="wp-services__grid">
              <article className="wp-service-card">
                <span className="wp-service-card__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-rocket" />
                  </svg>
                </span>
                <h3 className="wp-service-card__title">WordPress website design</h3>
                <p className="wp-service-card__text">
                  A brand-new WordPress website, custom-designed for your brand, your audience and your business goals.
                  From SEO strategy to launch, delivered in 14 days to 1 month depending on the scope.
                </p>
                <ul className="wp-service-card__list">
                  <li>Business website, e-commerce or landing page</li>
                  <li>Custom design + mockup approved before development</li>
                  <li>Elementor Pro or custom-coded theme</li>
                  <li>Technical and content SEO included</li>
                  <li>Training on editing the site</li>
                </ul>
                <Link href="/en/wordpress-website-design/" className="wp-service-card__cta">
                  See our website packages{' '}
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 8h8M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </article>
              <article className="wp-service-card">
                <span className="wp-service-card__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrows-rotate" />
                  </svg>
                </span>
                <h3 className="wp-service-card__title">WordPress website redesign</h3>
                <p className="wp-service-card__text">
                  Your current WordPress website is slow, dated, poorly ranked on Google or no longer converts. We rethink
                  it in depth without breaking your existing SEO, with a carefully managed 301 redirect plan.
                </p>
                <ul className="wp-service-card__list">
                  <li>Full audit of the existing site</li>
                  <li>301 redirect plan with no SEO loss</li>
                  <li>New design + new UX</li>
                  <li>Database takeover and cleanup</li>
                  <li>Controlled theme + plugin migration</li>
                </ul>
                <Link href="/en/wordpress-redesign/" className="wp-service-card__cta">
                  See our redesign approach{' '}
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 8h8M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </article>
              <article className="wp-service-card">
                <span className="wp-service-card__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-wrench" />
                  </svg>
                </span>
                <h3 className="wp-service-card__title">WordPress maintenance</h3>
                <p className="wp-service-card__text">
                  Your WordPress website needs constant attention: updates, backups, security, support. We keep it in
                  full working order with a transparent monthly plan and a dedicated point of contact.
                </p>
                <ul className="wp-service-card__list">
                  <li>Core, theme and plugin updates</li>
                  <li>Daily off-site backups</li>
                  <li>Security monitoring, 24/7 from the Pro plan</li>
                  <li>Responsive technical support</li>
                  <li>Enhancements and new features</li>
                </ul>
                <Link href="/en/wordpress-maintenance/" className="wp-service-card__cta">
                  See our maintenance plans{' '}
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 8h8M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </article>
            </div>
          </div>
        </section>
        {/* ============ MÉTHODOLOGIE 6 ÉTAPES ============ */}
        <section className="expertise-process" aria-labelledby="process-title">
          <div className="container">
            <header className="expertise-process__head">
              <span className="expertise-process__eyebrow">
                <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
                Our method <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="expertise-process__title" id="process-title">
                The KAMEO Framework: from idea to live WordPress website, in 6 steps
              </h2>
              <p className="expertise-process__intro">
                Our proprietary WordPress methodology, proven on more than 50 projects: SEO <strong>K</strong>ick-off,{' '}
                <strong>A</strong>rchitecture in silos, <strong>M</strong>ockups &amp; content,{' '}
                <strong>E</strong>xecution (development), <strong>O</strong>ptimization &amp; launch. Each step is
                approved with you before moving on to the next.
              </p>
            </header>
            <ol className="expertise-process__steps expertise-process__steps--six">
              <li className="expertise-process__step">
                <span className="expertise-process__num">01</span>
                <h3 className="expertise-process__step-title">SEO audit &amp; strategic scoping</h3>
                <p className="expertise-process__step-text">
                  Keyword research for your industry, SERP analysis, competitive benchmark, definition of the target
                  persona and the functional specifications. We start from SEO to build the site, not the other way
                  around.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">02</span>
                <h3 className="expertise-process__step-title">Architecture &amp; site structure</h3>
                <p className="expertise-process__step-text">
                  Design of the sitemap, topic silos and user journeys. Each WordPress page is positioned to capture a
                  specific search intent and feed your conversion funnel.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">03</span>
                <h3 className="expertise-process__step-title">SEO copywriting &amp; UX writing</h3>
                <p className="expertise-process__step-text">
                  Every page is written in-house, combining SEO and persuasion. Carefully chosen vocabulary, optimized
                  meta titles and descriptions, tested calls to action. No filler: content that ranks and converts.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">04</span>
                <h3 className="expertise-process__step-title">Design &amp; mockups</h3>
                <p className="expertise-process__step-text">
                  Our art director designs a unique mockup aligned with your brand identity, built to guide the eye and
                  prompt action. Pixel-perfect approval before any development.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">05</span>
                <h3 className="expertise-process__step-title">Custom WordPress development</h3>
                <p className="expertise-process__step-text">
                  Pixel-perfect build with Elementor Pro, or a custom-coded theme depending on the project, Core Web
                  Vitals optimization, Schema.org markup. The site is documented for what comes next.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">06</span>
                <h3 className="expertise-process__step-title">Launch &amp; training</h3>
                <p className="expertise-process__step-text">
                  Acceptance testing, deployment to staging then production, redirect plan for redesigns, training on
                  editing the site, and the start of the maintenance contract to keep the site alive over time.
                </p>
              </li>
            </ol>
          </div>
        </section>
        {/* ============ CHIFFRES CLÉS ============ */}
        <section className="wp-stats">
          <div className="container">
            <header className="wp-stats__head">
              <h2 className="wp-stats__title">Our WordPress agency in numbers</h2>
            </header>
            <div className="wp-stats__grid">
              <div className="wp-stat">
                <span className="wp-stat__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-users" />
                  </svg>
                </span>
                <span className="wp-stat__num">50+</span>
                <div className="wp-stat__lbl">companies supported since 2023</div>
              </div>
              <div className="wp-stat">
                <span className="wp-stat__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-star" />
                  </svg>
                </span>
                <span className="wp-stat__num">4.6/5</span>
                <div className="wp-stat__lbl">Trustpilot rating from {PROOF.avisNombre} verified reviews</div>
              </div>
              <div className="wp-stat">
                <span className="wp-stat__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-clock" />
                  </svg>
                </span>
                <span className="wp-stat__num">24 h</span>
                <div className="wp-stat__lbl">average time to receive your quote</div>
              </div>
              <div className="wp-stat">
                <span className="wp-stat__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-handshake" />
                  </svg>
                </span>
                <span className="wp-stat__num">0</span>
                <div className="wp-stat__lbl">
                  subcontracting: the same team from brief to maintenance
                </div>
              </div>
            </div>
            <p className="wp-stats__date">
              Figures as of {CHIFFRES_DATE}: companies supported since 2023, rating and number of reviews taken from
              Trustpilot.
            </p>
          </div>
        </section>
        {/* ============ CAS CLIENTS CHIFFRÉS ============ */}
        <section className="wp-cases" id="cas-clients">
          <div className="container">
            <header className="wp-cases__head">
              <span className="wp-cases__eyebrow">Real results</span>
              <h2 className="wp-cases__title">
                The numbers speak. <br />
                Not us.
              </h2>
            </header>
            <div className="wp-cases__grid">
              <article className="wp-case">
                <div className="wp-case__head">
                  <span className="wp-case__client">Nexus Games</span>
                  <span className="wp-case__period">6 months</span>
                </div>
                <div className="wp-case__image">
                  <img
                    src="/images/landing_page/Nexusgames.webp"
                    width="1292"
                    height="394"
                    alt="Google Search Console chart for Nexus Games"
                    loading="lazy"
                  />
                </div>
                <div className="wp-case__stats">
                  <div className="wp-case__stat">
                    <div className="wp-case__num">×3</div>
                    <div className="wp-case__lbl">
                      clicks / day
                      <br />
                      180 → 550
                    </div>
                  </div>
                  <div className="wp-case__stat">
                    <div className="wp-case__num">×10</div>
                    <div className="wp-case__lbl">
                      impressions
                      <br />4K → 40K
                    </div>
                  </div>
                  <div className="wp-case__stat">
                    <div className="wp-case__num">18 → 4</div>
                    <div className="wp-case__lbl">average position</div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  Nexus Games is a company owned by Benjamin Dayan, founder of Kameo. Its website is built with Next.js,
                  not WordPress: this case shows our SEO work.
                </p>
              </article>
              <article className="wp-case">
                <div className="wp-case__head">
                  <span className="wp-case__client">Medical Market</span>
                  <span className="wp-case__period">6 months</span>
                </div>
                <div className="wp-case__image">
                  <img
                    src="/images/landing_page/MedicalMarket.webp"
                    width="1280"
                    height="393"
                    alt="Google Search Console chart for Medical Market"
                    loading="lazy"
                  />
                </div>
                <div className="wp-case__stats">
                  <div className="wp-case__stat">
                    <div className="wp-case__num">×10</div>
                    <div className="wp-case__lbl">
                      clicks
                      <br />6 → 60
                    </div>
                  </div>
                  <div className="wp-case__stat">
                    <div className="wp-case__num">×3.6</div>
                    <div className="wp-case__lbl">
                      impressions
                      <br />
                      700 → 2,500
                    </div>
                  </div>
                  <div className="wp-case__stat">
                    <div className="wp-case__num">+20%</div>
                    <div className="wp-case__lbl">online orders</div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  WooCommerce store built by Kameo.{' '}
                  <Link href="/en/portfolio/medical-market/" style={{ color: '#0f1115', fontWeight: 700 }}>
                    Read the Medical Market case study
                  </Link>
                </p>
              </article>
            </div>
            <p style={{ textAlign: 'center', marginTop: '28px' }}>
              <Link href="/en/portfolio/wordpress/" style={{ fontWeight: 700, color: '#0f1115' }}>
                See all our WordPress projects →
              </Link>
            </p>
          </div>
        </section>
        {/* ============ TARIFS (offres) ============ */}
        {/* ============ CREATION WP, bloc resume (deleguait a /creation-site-wordpress/) ============ */}
        <section
          className="wp-offers-summary"
          id="offres"
          style={{ padding: 'clamp(64px,8vw,100px) 0', background: '#fff', borderTop: '1px solid rgba(15,17,21,.06)' }}
        >
          <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                background: 'rgba(225,75,137,.08)',
                color: '#E14B89',
                borderRadius: '100px',
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '.04em',
                textTransform: 'uppercase',
                marginBottom: '18px',
              }}
            >
              <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                <use href="/icons.svg#i-solid-check" />
              </svg>
              Transparent pricing, no surprise quotes{' '}
            </span>
            <h2
              id="tarifs"
              style={{
                fontSize: 'clamp(28px,3.4vw,44px)',
                fontWeight: '900',
                letterSpacing: '-.03em',
                lineHeight: '1.1',
                color: '#0f1115',
                margin: '0 0 18px',
              }}
            >
              Our Paris WordPress agency's pricing: prices set in advance
            </h2>
            <p
              style={{
                fontSize: '17px',
                color: 'rgba(15,17,21,.7)',
                lineHeight: '1.65',
                maxWidth: '60ch',
                margin: '0 auto 32px',
              }}
            >
              Landing page, business website, WooCommerce e-commerce: each package has a clear scope, a stated timeline and
              a transparent price. After that, maintenance starts at €79 excl. VAT per month, with no commitment, and the
              redesign of an existing website is priced on quote, after a free audit.
            </p>
            <div
              style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginBottom: '36px' }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  background: '#F9FAFB',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '100px',
                  fontSize: '14.5px',
                  color: 'rgba(15,17,21,.78)',
                }}
              >
                <svg
                  className="icon"
                  viewBox="0 0 384 512"
                  aria-hidden="true"
                  style={{ color: '#E14B89' }}
                  focusable="false"
                >
                  <use href="/icons.svg#i-solid-file-lines" />
                </svg>
                <strong style={{ color: '#0f1115', fontWeight: '700' }}>Landing page</strong>· 1 page · 14 days · €1,299 excl. VAT{' '}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  background: '#F9FAFB',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '100px',
                  fontSize: '14.5px',
                  color: 'rgba(15,17,21,.78)',
                }}
              >
                <svg
                  className="icon"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                  style={{ color: '#E14B89' }}
                  focusable="false"
                >
                  <use href="/icons.svg#i-solid-heart" />
                </svg>
                <strong style={{ color: '#0f1115', fontWeight: '700' }}>Business website</strong>· up to 5 pages · 14
                days · €1,999 excl. VAT{' '}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  background: '#F9FAFB',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '100px',
                  fontSize: '14.5px',
                  color: 'rgba(15,17,21,.78)',
                }}
              >
                <svg
                  className="icon"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  style={{ color: '#E14B89' }}
                  focusable="false"
                >
                  <use href="/icons.svg#i-solid-bag-shopping" />
                </svg>
                <strong style={{ color: '#0f1115', fontWeight: '700' }}>E-commerce WooCommerce</strong>· catalog · 1
                month · €2,999.99 excl. VAT{' '}
              </span>
            </div>
            <p style={{ fontSize: '14px', color: 'rgba(15,17,21,.6)', margin: '-14px auto 28px', maxWidth: '60ch' }}>
              Prices excl. VAT valid as of {TARIFS_DATE}; hosting, domain name and photo or video content not included.
              Detailed quote within 24 hours.
            </p>
            <Link
              href="/en/wordpress-website-design/"
              className="btn btn--primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              Explore the 3 packages &amp; detailed pricing{' '}
              <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                <use href="/icons.svg#i-solid-arrow-right" />
              </svg>
            </Link>
          </div>
        </section>
        {/* ============ POURQUOI WORDPRESS (LSI) ============ */}
        <section className="wp-why">
          <div className="container">
            <header className="wp-why__head">
              <span className="wp-why__eyebrow">Why WordPress</span>
              <h2 className="wp-why__title">Why WordPress is still the best choice for your business website</h2>
              <p className="wp-why__intro">
                WordPress now powers <strong>more than 43% of the web worldwide</strong>, from personal blogs to the
                websites of major groups such as TechCrunch and Sony Music. That dominance is no accident: it's the most
                mature, most extensible CMS ecosystem, and the one Google indexes best.
              </p>
              <p className="wp-why__intro">
                Many agencies will push you toward a proprietary solution (Webflow, Wix, Squarespace, Framer) or a costly,
                fragile from-scratch build. We believe the opposite:{' '}
                <strong>
                  used well, WordPress still offers the best balance of power, price and longevity on the market
                </strong>
                .
              </p>
            </header>
            <div className="wp-why__grid">
              <article className="wp-why__adv">
                <span className="wp-why__adv-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-unlock-keyhole" />
                  </svg>
                </span>
                <h3 className="wp-why__adv-title">Open source: you stay the owner</h3>
                <p className="wp-why__adv-text">
                  No proprietary black box. Your WordPress website is 100% yours, hosted wherever you like, editable by
                  any developer. No dependence on a platform that could shut you off, raise its prices or disappear.
                </p>
              </article>
              <article className="wp-why__adv">
                <span className="wp-why__adv-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="wp-why__adv-title">The best SEO on the market</h3>
                <p className="wp-why__adv-text">
                  Yoast, Rank Math, native sitemap, Schema.org markup, fine-grained redirect management, full control of
                  robots.txt: no CMS matches WordPress on technical SEO. Google indexes WordPress without friction.
                </p>
              </article>
              <article className="wp-why__adv">
                <span className="wp-why__adv-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-puzzle-piece" />
                  </svg>
                </span>
                <h3 className="wp-why__adv-title">An unmatched ecosystem</h3>
                <p className="wp-why__adv-text">
                  60,000+ plugins, 30,000+ themes, thousands of agencies and developers worldwide. Whatever you need
                  (booking, payments, CRM integration, multilingual, e-commerce), a WordPress solution already exists.
                </p>
              </article>
              <article className="wp-why__adv">
                <span className="wp-why__adv-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrow-trend-up" />
                  </svg>
                </span>
                <h3 className="wp-why__adv-title">Built to grow with you</h3>
                <p className="wp-why__adv-text">
                  You start with a business website, grow into e-commerce, then a member area or a multilingual portal:
                  WordPress keeps up. No need to rebuild everything at each stage of growth.
                </p>
              </article>
              <article className="wp-why__adv">
                <span className="wp-why__adv-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-pen-to-square" />
                  </svg>
                </span>
                <h3 className="wp-why__adv-title">An admin that's easy to use</h3>
                <p className="wp-why__adv-text">
                  On our Elementor Pro sites, your teams edit pages visually, right on screen. No need to come back to us
                  to add a page or change a heading.
                </p>
              </article>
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
                      <span>WordPress</span>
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
                      <span>WordPress</span>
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
                      <span>WordPress</span>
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
                      <span>WordPress</span>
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
                      <span>WordPress</span>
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
                      <span>WordPress</span>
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
        {/* ============ BLOC LOCAL PARIS ============ */}
        <section className="wp-local">
          <div className="container">
            <div className="wp-local__wrap">
              <div>
                <h2 className="wp-local__title">
                  A WordPress agency for Paris businesses, and across France
                </h2>
                <p className="wp-local__text">
                  Kameo's address is 6 rue des Pâtures, in Paris's 16th arrondissement. The brief, workshops and mockup
                  presentations all take place by video call on Google Meet, with no travel needed, alongside a shared
                  project space on Notion. Our clients are in Paris, the Île-de-France region and all over France, and
                  the timelines are the same for everyone.
                </p>
                <div className="wp-local__address">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-location-dot" />
                  </svg>
                  <div className="wp-local__address-text">
                    <strong>Kameo · 6 rue des Pâtures, 75016 Paris</strong>
                    Available Monday to Friday, 9 a.m. to 5 p.m., by video call or phone{' '}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ============ QUAND CHOISIR WORDPRESS ============ */}
        <section className="wp-when">
          <div className="container">
            <header className="wp-when__head">
              <span className="wp-when__eyebrow">The right tool for the right need</span>
              <h2 className="wp-when__title">When WordPress is the right choice (and when it isn't)</h2>
              <p className="wp-when__intro">
                WordPress powers 43% of the web because it is versatile and cost-effective. But it isn't the right answer
                for every need. Here is our honest take, based on more than 50 websites delivered since 2023, about three
                quarters of them on WordPress.
              </p>
            </header>
            <div className="wp-when__grid">
              <article className="wp-when__col wp-when__col--yes">
                <h3 className="wp-when__col-title">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-check" />
                  </svg>
                  Choose WordPress
                </h3>
                <ul className="wp-when__list">
                  <li>
                    <strong>SME or consulting firm website:</strong> WordPress lets you update content on your own, which is
                    crucial when you want to publish news, case studies or articles without going through a developer.
                  </li>
                  <li>
                    <strong>E-commerce with up to 5,000 products:</strong> WooCommerce is mature, accepts every payment
                    method (Stripe, Mollie, PayPal, bank transfer), and handles multi-country VAT, subscriptions and
                    multiple warehouses. For mid-sized catalogs, it's unbeatable on total cost.
                  </li>
                  <li>
                    <strong>Blog or editorial media:</strong> WordPress is still the benchmark for publishing fast,
                    structuring an editorial calendar, managing several writers and doing in-depth SEO with Yoast or
                    Rank Math.
                  </li>
                  <li>
                    <strong>Content-rich corporate website:</strong> ACF (Advanced Custom Fields) makes it possible to create
                    custom templates for case studies, team profiles, job roles and client references.
                  </li>
                  <li>
                    <strong>Demanding multilingual needs:</strong> WPML or Polylang offer a professional translation
                    workflow, with per-country management, SEO-friendly URLs and automatic hreflang.
                  </li>
                  <li>
                    <strong>Website on a controlled budget:</strong> open-source ecosystem, affordable hosting, a large
                    community of freelancers and agencies. No vendor lock-in.
                  </li>
                </ul>
              </article>
              <article className="wp-when__col wp-when__col--no">
                <h3 className="wp-when__col-title">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-xmark" />
                  </svg>
                  WordPress is not the right tool for
                </h3>
                <ul className="wp-when__list">
                  <li>
                    <strong>High-traffic multi-vendor marketplaces:</strong> beyond a certain volume, WooCommerce requires a
                    lot of optimization. Sharetribe, Mirakl or a custom Node.js / Laravel build is a better fit.
                  </li>
                  <li>
                    <strong>Complex business SaaS applications:</strong> real-time dashboards, heavy calculations, dense
                    business logic. Here, a dedicated framework (Next.js, Rails, Django) is better suited than WordPress.
                  </li>
                  <li>
                    <strong>E-commerce catalogs of 10,000+ SKUs with an ERP:</strong> the constraints become heavy. Magento,
                    Shopware or a headless solution (Shopify Plus + Next.js front end) perform better.
                  </li>
                  <li>
                    <strong>Highly interactive mobile-first websites:</strong> complex animations, 3D configurator-style
                    journeys. Webflow or a custom Three.js / GSAP build is more relevant.
                  </li>
                  <li>
                    <strong>Large community platforms:</strong> forums with several thousand active members, real-time
                    messaging. Discord, Discourse or Circle do the job better than bbPress on WordPress.
                  </li>
                  <li>
                    <strong>Websites with high security exposure:</strong> WordPress is the most attacked CMS in the world.
                    If your business has a high risk profile (healthcare, critical finance), plan a substantial security
                    budget or consider a lower-profile CMS such as Statamic or Craft.
                  </li>
                </ul>
              </article>
            </div>
            <p className="wp-when__verdict">
              Our principle: <strong>we don't sell you WordPress by default</strong>. If your needs fall outside what
              WordPress does well, we tell you frankly at the brief, even if that means referring you to another agency
              or another technology. Our business relies on long-term satisfaction, not on shaky projects.
            </p>
          </div>
        </section>
        {/* ============ EQUIPE WP ============ */}
        <section className="wp-team">
          <div className="container">
            <header className="wp-team__head">
              <span className="wp-team__eyebrow">The Kameo team</span>
              <h2 className="wp-team__title">You talk directly to the directors, with no middlemen or subcontracting</h2>
              <p className="wp-team__intro">
                Strategy, design, WordPress development, SEO: as of {CHIFFRES_DATE}, Kameo is a team of 6&nbsp;people. The
                project managers are the two directors, Benjamin Dayan and Louison Boutet: you work with them from the
                brief, throughout the project, and they remain your points of contact for maintenance.
              </p>
            </header>
            <div className="wp-team__grid">
              <article className="wp-team__card">
                <div className="wp-team__avatar">
                  <img
                    src="/images/benjamin.webp"
                    alt="Benjamin Dayan, founder of Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="wp-team__name">Benjamin Dayan</h3>
                <p className="wp-team__role">Founder · Strategy &amp; SEO</p>
                <p className="wp-team__bio">
                  Leads SEO strategy, WordPress project scoping and client relations. Makes sure your website is built to
                  rank from launch day.
                </p>
              </article>
              <article className="wp-team__card">
                <div className="wp-team__avatar">
                  <img
                    src="/images/Aysha.webp"
                    alt="Aysha, art director at Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="wp-team__name">Aysha B.</h3>
                <p className="wp-team__role">Art director</p>
                <p className="wp-team__bio">
                  Designs the Figma mockups for your WordPress website. Design that guides the eye, builds trust and
                  prompts action.
                </p>
              </article>
              <article className="wp-team__card">
                <div className="wp-team__avatar">
                  <img
                    src="/images/Louison.webp"
                    alt="Louison Boutet, managing director of Kameo"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="wp-team__name">Louison Boutet</h3>
                <p className="wp-team__role">Managing director · WordPress project manager</p>
                <p className="wp-team__bio">
                  Manages your projects with Benjamin, builds your website (Elementor Pro or custom-coded theme),
                  optimizes Core Web Vitals and handles the launch.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ TEMOIGNAGES CLIENTS ============ */}
        <section className="wp-reviews">
          <div className="container">
            <header className="wp-reviews__head">
              <span className="wp-reviews__eyebrow">What our clients say</span>
              <h2 className="wp-reviews__title">{PROOF.avisNombre} Trustpilot reviews, 4.6/5: here's some of the feedback</h2>
              <p className="wp-reviews__intro">
                Testimonials from clients who worked with Kameo on their WordPress website, translated from French.
                Verified reviews published on{' '}
                <a href="https://fr.trustpilot.com/review/agence-kameo.fr" target="_blank" rel="noopener">
                  Trustpilot
                </a>
                .
              </p>
            </header>
            <div className="wp-reviews__grid">
              <article className="wp-review">
                <div className="wp-review__stars" aria-label="Rating: 5 out of 5">
                  ★★★★★
                </div>
                <blockquote className="wp-review__text">
                  Extremely happy with the work done by the Kameo agency: new logo, brand guidelines and WordPress website.
                  An attentive team, on-time delivery, a result that lived up to our expectations.
                </blockquote>
                <figure className="wp-review__author">
                  <img
                    src="/images/Andrea Miranda.webp"
                    width="80"
                    height="80"
                    alt="Andrea Miranda, client of Kameo, WordPress agency in Paris"
                    loading="lazy"
                  />
                  <figcaption>
                    <strong>Andrea Miranda</strong>
                    <span className="wp-review__role">Joonetsu Knives</span>
                  </figcaption>
                </figure>
              </article>
              <article className="wp-review">
                <div className="wp-review__stars" aria-label="Rating: 5 out of 5">
                  ★★★★★
                </div>
                <blockquote className="wp-review__text">
                  Benjamin stands out for his excellent listening skills and real understanding of our needs. Louison brings
                  solid technical SEO expertise, with a perfect grasp of site structure, performance and indexing issues.
                </blockquote>
                <figure className="wp-review__author">
                  <div
                    className="wp-review__avatar-initials"
                    aria-hidden="true"
                    style={{ background: '#8b5cf6', color: '#fff' }}
                  >
                    VD
                  </div>
                  <figcaption>
                    <strong>Verena Dey</strong>
                    <span className="wp-review__role">WordPress SEO client</span>
                  </figcaption>
                </figure>
              </article>
              <article className="wp-review">
                <div className="wp-review__stars" aria-label="Rating: 5 out of 5">
                  ★★★★★
                </div>
                <blockquote className="wp-review__text">
                  I hired Kameo to build my e-commerce website. Even though I had no knowledge of the field, they managed to
                  create a site that's 100% me! They were attentive, patient and kind.
                </blockquote>
                <figure className="wp-review__author">
                  <div
                    className="wp-review__avatar-initials"
                    aria-hidden="true"
                    style={{ background: '#ec4899', color: '#fff' }}
                  >
                    AS
                  </div>
                  <figcaption>
                    <strong>Atelier Songe</strong>
                    <span className="wp-review__role">WooCommerce e-commerce website</span>
                  </figcaption>
                </figure>
              </article>
              <article className="wp-review">
                <div className="wp-review__stars" aria-label="Rating: 5 out of 5">
                  ★★★★★
                </div>
                <blockquote className="wp-review__text">
                  An efficient, committed, attentive, transparent, available and reliable team that meets its deadlines,
                  gives you advice and does its utmost to meet your needs. I recommend them!
                </blockquote>
                <figure className="wp-review__author">
                  <div
                    className="wp-review__avatar-initials"
                    aria-hidden="true"
                    style={{ background: '#0ea5e9', color: '#fff' }}
                  >
                    CT
                  </div>
                  <figcaption>
                    <strong>Céline Taranto</strong>
                    <span className="wp-review__role">WordPress client</span>
                  </figcaption>
                </figure>
              </article>
            </div>
            <p className="wp-reviews__cta">
              <a
                href="https://fr.trustpilot.com/review/agence-kameo.fr"
                target="_blank"
                rel="noopener"
                className="btn btn--outline-pill"
              >
                Read the {PROOF.avisNombre} reviews on Trustpilot{' '}
                <span className="btn--outline-pill__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrow-up-right-from-square" />
                  </svg>
                </span>
              </a>
            </p>
          </div>
        </section>
        <GeoPromo variant="wordpress" />
        {/* ============ FAQ ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about our WordPress agency in Paris
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long does it take a WordPress agency to deliver my website?{' '}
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
                    Allow 14 days for a WordPress landing page or business website, and 1 month for a WooCommerce
                    e-commerce store. These timelines include SEO strategy, design, development, acceptance testing and
                    training. We meet these deadlines because the same team runs the entire project, with no middlemen.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Why choose a WordPress agency rather than a freelancer?{' '}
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
                    A WordPress freelancer is usually excellent at one skill (design OR development OR SEO) but has to
                    subcontract the rest, which lengthens timelines and fragments accountability. A{' '}
                    <strong>WordPress agency in Paris</strong> like Kameo brings design, development, SEO and copywriting
                    together in one team: a single point of contact, a consistent project, guaranteed continuity if
                    someone is on vacation or sick. And a more solid contractual framework.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Is WordPress a good fit for an SME website?{' '}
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
                    Yes, in most cases: about three quarters of the websites we deliver run on WordPress. An SME gets a
                    website it can edit itself and that it owns, with a budget known in advance: €1,999 excl. VAT for a
                    business website delivered in 14 days, €2,999.99 excl. VAT for a WooCommerce e-commerce store
                    delivered in 1 month. For a complex business application, we recommend{' '}
                    <Link href="/en/custom-development/">custom development</Link> instead.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Is WordPress really suitable for a serious e-commerce website?{' '}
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
                    Yes, <Link href="/en/ecommerce-website-design/">WooCommerce</Link>, the e-commerce plugin for WordPress,
                    powers more than <strong>23% of online stores worldwide</strong>. It handles Stripe, Mollie and
                    PayPal payments, multi-warehouse inventory, subscriptions, multilingual stores and ERP export. For
                    catalogs of up to several thousand products, WooCommerce is a mature, high-performing and
                    cost-effective solution compared with Shopify or Magento. Beyond 10,000 SKUs with heavy constraints,
                    we assess together whether another technology would be a better fit.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you handle WordPress maintenance after launch?{' '}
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
                    Yes, it's actually central to our approach. A WordPress website needs regular updates (core, theme,
                    plugins), off-site backups and security monitoring. We offer{' '}
                    <strong>monthly WordPress maintenance plans</strong> with a dedicated point of contact, responsive
                    support, and a budget of enhancements included each month. See our{' '}
                    <Link href="/en/wordpress-maintenance/">WordPress maintenance</Link> page for details.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Is SEO really included in the WordPress website build?{' '}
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
                    Yes, and it's our main differentiator. <strong>Technical SEO</strong> (speed, Schema.org, sitemap,
                    robots.txt, semantic markup) and <strong>content SEO</strong> (keyword research, silo architecture,
                    writing optimized tags and content) are included in all our WordPress websites. Our clients see their
                    Google rankings move within 3 to 6 months of launch, with proof to back it up: see the{' '}
                    <a href="#cas-clients">Nexus Games and Medical Market cases</a> above.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you have examples of WordPress websites you've built?{' '}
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
                    Yes. Our <Link href="/en/portfolio/wordpress/">WordPress portfolio</Link> features {REALISATIONS_WORDPRESS.length}{' '}
                    delivered websites, including {NB_WOOCOMMERCE} WooCommerce stores, each with the client's industry, how
                    it was built (Elementor Pro or custom-coded theme), a link to the live site and a case study.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What do clients say about the Kameo agency?{' '}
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
                    As of {CHIFFRES_DATE}, Kameo is rated {AVIS_NOTE}/5 on Trustpilot, from {PROOF.avisNombre} reviews. You can read
                    them all on{' '}
                    <a href="https://fr.trustpilot.com/review/agence-kameo.fr" target="_blank" rel="noopener">
                      our Trustpilot page
                    </a>
                    ; a few of them are shown above on this page.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How do you start a WordPress project with Kameo?{' '}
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
                    Step one: a <strong>30-minute discovery call</strong> by video to understand your business, your
                    goals, your audience, your constraints and your budget. Step two: within 24 hours, we send you a{' '}
                    <strong>detailed quote</strong> with a schedule, deliverables and a fixed price. If it works for you,
                    we kick off the project the following week.{' '}
                    <a href="https://calendly.com/contact-agence-kameo/30min" target="_blank" rel="noopener">
                      Book your discovery call here
                    </a>
                    .
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* ============ CTA FINAL ============ */}
        <section className="wp-final">
          <div className="wp-final__container">
            <div className="wp-final__box">
              <div className="wp-final__wrap">
                <h2 className="wp-final__title">Ready to launch your WordPress project?</h2>
                <p className="wp-final__text">
                  Our Paris WordPress agency gets back to you within 24 hours with a transparent quote, a precise schedule
                  and a dedicated point of contact. No ready-made templates, no subcontracting, no empty promises.
                </p>
                <div className="wp-final__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="wp-final__cta wp-final__cta--primary"
                  >
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-calendar-check" />
                    </svg>
                    Book a discovery call{' '}
                  </a>
                  <Link href="/en/contact/" className="wp-final__cta wp-final__cta--secondary">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-envelope" />
                    </svg>
                    Write to us{' '}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd data={[...pageSchemas, websiteGraph({ path: PATH, title: TITLE, signee: true })]} />
    </>
  );
}
