import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/en/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { websiteGraph } from '@/lib/schema';
import { enHref } from '@/lib/i18n';
import { pageSchemas } from './schema';
import css from '@/app/(site)/refonte-wordpress/styles';
import { PROOF } from '@/lib/site';

/* English version of /refonte-wordpress/ (December 2026). Same structure and facts as the French page. */
const PATH = '/en/wordpress-redesign/';
const TITLE = 'WordPress Website Redesign in Paris: Free Audit | Kameo';
const DESCRIPTION =
  'WordPress website redesign in Paris without losing SEO. Free audit within 48 hours. A carefully managed 301 redirect plan, custom design, optimized performance.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'WordPress Agency Paris', path: '/en/wordpress-agency-paris/' },
  { name: 'WordPress Redesign', path: '/en/wordpress-redesign/' },
];

const CHEVRON = (
  <span className="expertise-faq__chevron" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function WordpressRedesignPage() {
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
              WordPress Redesign <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              WordPress website redesign in Paris: <br />
              <span className="page-hero__title-muted">modernize without losing your SEO</span>
            </h1>
            <p className="page-hero__text">
              Your WordPress site is slow, dated, poorly ranked or no longer converts. As a WordPress redesign specialist
              in Paris, Kameo rethinks it in depth (design, performance, SEO, security) with a carefully managed 301
              redirect plan.{' '}
              <strong>Zero loss of organic traffic across all our redesigns since 2023</strong>. Free audit within 48
              hours.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>★ 4.6/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>0%</strong> traffic loss after redesign
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Free audit within <strong>48 hrs</strong>
              </span>
            </div>
            <div className="page-hero__actions">
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="page-hero__btn"
              >
                Request my free audit{' '}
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
              <a href="#methode" className="page-hero__btn page-hero__btn--secondary">
                See our method{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ SYMPTOMS ============ */}
        <section className="refonte-symptoms">
          <div className="container">
            <header className="refonte-symptoms__head">
              <h2 className="refonte-symptoms__title">6 clear signs it’s time to redesign your WordPress site</h2>
              <p className="refonte-symptoms__intro">
                If your WordPress site ticks at least 3 of these 6 boxes, a redesign is no longer optional: it’s an
                urgent investment for your business.
              </p>
            </header>
            <div className="refonte-symptoms__grid">
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">The site is slow (&gt; 3 s)</h3>
                <p className="refonte-symptom__text">
                  A mobile PageSpeed score under 50, Core Web Vitals in the red, more than 3 seconds to load: you’re
                  losing visitors and Google rankings every day.
                </p>
              </article>
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-mobile-screen" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">Not optimized for mobile</h3>
                <p className="refonte-symptom__text">
                  Text that overflows, buttons that are too small, a glitchy menu: 60% of your traffic is on mobile and
                  gets a degraded experience. That’s a deal-breaker for Google.
                </p>
              </article>
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-chart-line" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">Falling Google rankings</h3>
                <p className="refonte-symptom__text">
                  You’re losing positions in the search results for no obvious reason. Google has changed its criteria;
                  your site hasn’t kept up. Getting back on track takes a technical redesign.
                </p>
              </article>
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-paint-roller" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">Dated design</h3>
                <p className="refonte-symptom__text">
                  Your site looks like 2018, not 2026. Your competitors look more modern, more credible, more
                  professional. Your brand perception suffers, and so does your conversion rate.
                </p>
              </article>
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bug" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">Bugs and conflicting plugins</h3>
                <p className="refonte-symptom__text">
                  Broken pages, forms that don’t send, conflicting plugins, an unstable admin: your WordPress
                  installation has become unmanageable and weakens the whole ecosystem.
                </p>
              </article>
              <article className="refonte-symptom">
                <span className="refonte-symptom__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-hand-pointer" />
                  </svg>
                </span>
                <h3 className="refonte-symptom__title">Plummeting conversion rate</h3>
                <p className="refonte-symptom__text">
                  Visitors come but no longer convert: no quote requests, no sign-ups, no purchases. The UX has aged
                  and friction keeps piling up.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ ZERO SEO LOSS PROMISE ============ */}
        <section className="ref-promise">
          <div className="container">
            <div className="ref-promise__wrap">
              <header className="ref-promise__head">
                <span className="ref-promise__eyebrow">Our commitment</span>
                <h2 className="ref-promise__title">Redesign without losing your existing SEO</h2>
                <div className="ref-promise__stat">
                  <span className="ref-promise__num">0%</span>
                  <span className="ref-promise__num-lbl">
                    organic traffic loss across all our WordPress redesigns since 2023
                  </span>
                </div>
              </header>
              <div className="ref-promise__pillars">
                <article className="ref-promise__pillar">
                  <span className="ref-promise__pillar-icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                  </span>
                  <h3 className="ref-promise__pillar-name">Thorough SEO audit</h3>
                  <p className="ref-promise__pillar-text">
                    A full crawl of the existing site and a list of every URL indexed by Google, with its traffic, from
                    Search Console.
                  </p>
                </article>
                <article className="ref-promise__pillar">
                  <span className="ref-promise__pillar-icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-arrows-turn-to-dots" />
                    </svg>
                  </span>
                  <h3 className="ref-promise__pillar-name">301 redirect plan</h3>
                  <p className="ref-promise__pillar-text">
                    URL-by-URL mapping between the old and the new site. No important URL ends up as a 404. The SEO
                    equity is passed on.
                  </p>
                </article>
                <article className="ref-promise__pillar">
                  <span className="ref-promise__pillar-icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-binoculars" />
                    </svg>
                  </span>
                  <h3 className="ref-promise__pillar-name">90-day monitoring</h3>
                  <p className="ref-promise__pillar-text">
                    Daily post-switchover monitoring in Search Console for 90 days. Immediate fixes if a URL goes astray
                    or a ranking slips.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
        {/* ============ MID-CTA AFTER PROMISE ============ */}
        <section className="ref-midcta">
          <div className="container">
            <div className="ref-midcta__box">
              <div className="ref-midcta__left">
                <h3 className="ref-midcta__title">Convinced by our zero-SEO-loss commitment?</h3>
                <p className="ref-midcta__text">
                  Book 30 minutes to talk about your current site and your ideal redesign. No commitment.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="ref-midcta__btn"
              >
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-calendar-check" />
                </svg>
                Book a call{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ 6-STEP METHOD ============ */}
        <section className="refonte-method" id="methode">
          <div className="container">
            <header className="refonte-method__head">
              <h2 className="refonte-method__title">The KAMEO-Framework applied to WordPress redesign, in 6 steps</h2>
            </header>
            <ol className="refonte-method__list">
              <li className="refonte-method__item">
                <span className="refonte-method__num">01</span>
                <div>
                  <h3 className="refonte-method__name">
                    Full audit of the existing site <span className="refonte-method__duration">3 to 5 days</span>
                  </h3>
                  <p className="refonte-method__desc">
                    A thorough crawl of the site (URLs, tags, duplicate content, 404s), a Search Console export
                    (traffic, rankings, queries), a performance audit (Core Web Vitals, PageSpeed), a security audit
                    (vulnerabilities, outdated plugins) and a UX audit. A summary report handed over to you directly.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>audit report, Sheets workbook of URLs + traffic, prioritized action
                    plan.
                  </p>
                </div>
              </li>
              <li className="refonte-method__item">
                <span className="refonte-method__num">02</span>
                <div>
                  <h3 className="refonte-method__name">
                    301 redirect plan <span className="refonte-method__duration">2 to 3 days</span>
                  </h3>
                  <p className="refonte-method__desc">
                    An inventory of every indexed, traffic-generating URL. Old URL → new URL mapping with a case-by-case
                    decision (keep, merge, redirect, unpublish). Approved jointly with you before any development. No
                    important URL will end up as a 404.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>URL mapping file (Sheets), redirect diagram, client sign-off.
                  </p>
                </div>
              </li>
              <li className="refonte-method__item">
                <span className="refonte-method__num">03</span>
                <div>
                  <h3 className="refonte-method__name">
                    New SEO strategy and site structure <span className="refonte-method__duration">3 to 5 days</span>
                  </h3>
                  <p className="refonte-method__desc">
                    If your rankings have dropped, we find out why (aging content, intent shift, lost backlinks, a
                    technical issue). New keyword targeting, restructuring into topic silos, rewritten title tags and
                    meta descriptions, an editorial plan to win back lost queries.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>new sitemap, silo plan, optimized tags for each page.
                  </p>
                </div>
              </li>
              <li className="refonte-method__item">
                <span className="refonte-method__num">04</span>
                <div>
                  <h3 className="refonte-method__name">
                    New design and new UX <span className="refonte-method__duration">7 to 15 days</span>
                  </h3>
                  <p className="refonte-method__desc">
                    Custom Figma mockups for desktop + mobile, approved before any development. Redesigned user
                    journeys, a reworked visual hierarchy, tested calls to action. Not a purchased theme with a fresh
                    coat of paint: a design that fits your brand and converts.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>Figma mockups for desktop + mobile, 2 rounds of feedback.
                  </p>
                </div>
              </li>
              <li className="refonte-method__item">
                <span className="refonte-method__num">05</span>
                <div>
                  <h3 className="refonte-method__name">
                    WordPress development and database migration{' '}
                    <span className="refonte-method__duration">10 to 20 days</span>
                  </h3>
                  <p className="refonte-method__desc">
                    The new site is built with Elementor Pro, or on a custom-coded theme, in a staging environment.
                    Clean migration of content, posts, media and users. Database cleanup: duplicates, orphaned entries,
                    unnecessary tables. Plugins rationalized. Security hardened.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>redesigned site on staging, acceptance-testing access, validation
                    exports.
                  </p>
                </div>
              </li>
              <li className="refonte-method__item">
                <span className="refonte-method__num">06</span>
                <div>
                  <h3 className="refonte-method__name">
                    Switchover, live redirects and SEO monitoring{' '}
                    <span className="refonte-method__duration">2 to 4 days + 90 days of monitoring</span>
                  </h3>
                  <p className="refonte-method__desc">
                    Deployment to pre-production, final approval, production switchover. The 301 redirect plan is
                    activated immediately. The new sitemap is submitted to Google. Daily Search Console monitoring for
                    90 days: if a URL goes astray or a ranking slips, we fix it within 24 hours.
                  </p>
                  <p className="refonte-method__deliv">
                    <strong>Deliverables: </strong>site live, redirects active, 90-day monitoring, training on editing
                    the site.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        {/* ============ KEEP / IMPROVE / REBUILD COLUMNS ============ */}
        <section className="ref-cols">
          <div className="container">
            <header className="ref-cols__head">
              <h2 className="ref-cols__title">What we keep, what we improve, what we rebuild</h2>
              <p className="ref-cols__intro">
                A successful WordPress redesign isn’t about “redoing everything”. The job is to{' '}
                <strong>pinpoint exactly what deserves to be kept</strong> (your SEO capital, for example) and what
                needs to be improved or rebuilt. Here is our decision grid.
              </p>
            </header>
            <div className="ref-cols__grid">
              <article className="ref-col ref-col--keep">
                <header className="ref-col__head">
                  <span className="ref-col__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="ref-col__title">We keep</h3>
                    <p className="ref-col__count">2 items</p>
                  </div>
                </header>
                <ul className="ref-col__list">
                  <li>Traffic-generating URLs</li>
                  <li>External backlinks</li>
                </ul>
              </article>
              <article className="ref-col ref-col--imp">
                <header className="ref-col__head">
                  <span className="ref-col__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-arrow-up" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="ref-col__title">We improve</h3>
                    <p className="ref-col__count">4 items</p>
                  </div>
                </header>
                <ul className="ref-col__list">
                  <li>Evergreen content</li>
                  <li>Title tags &amp; meta descriptions</li>
                  <li>Internal linking</li>
                  <li>Dated blog posts</li>
                </ul>
              </article>
              <article className="ref-col ref-col--new">
                <header className="ref-col__head">
                  <span className="ref-col__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-arrows-rotate" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="ref-col__title">We rebuild</h3>
                    <p className="ref-col__count">5 items</p>
                  </div>
                </header>
                <ul className="ref-col__list">
                  <li>WordPress theme</li>
                  <li>Layout and page templates</li>
                  <li>Design and UX</li>
                  <li>Performance and Core Web Vitals</li>
                  <li>Security and backup plugins</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ MID-PAGE CTA ============ */}
        <section className="ref-midcta">
          <div className="container">
            <div className="ref-midcta__box">
              <div className="ref-midcta__left">
                <h3 className="ref-midcta__title">Want an honest audit of your current WordPress site?</h3>
                <p className="ref-midcta__text">
                  48 hours for a full report (performance, SEO, UX, security) with prioritized recommendations and a
                  realistic budget. No commitment.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="ref-midcta__btn"
              >
                <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-magnifying-glass" />
                </svg>
                Request my free audit{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ REDESIGN TOOL STACK ============ */}
        <section className="ref-stack">
          <div className="container">
            <header className="ref-stack__head">
              <h2 className="ref-stack__title">The tools we use to make sure nothing breaks</h2>
              <p className="ref-stack__intro">
                A WordPress redesign without SEO loss relies as much on method as on tools. Here is the stack we use on
                every one of our redesign projects.
              </p>
            </header>
            <div className="ref-stack__grid">
              <article className="ref-stack__card">
                <span className="ref-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ref-stack__name">Audit &amp; crawl</h3>
                <ul className="ref-stack__list">
                  <li>Google Search Console</li>
                  <li>Google Analytics 4</li>
                  <li>Ahrefs or Semrush</li>
                  <li>PageSpeed Insights</li>
                </ul>
              </article>
              <article className="ref-stack__card">
                <span className="ref-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrows-turn-to-dots" />
                  </svg>
                </span>
                <h3 className="ref-stack__name">Mapping &amp; redirects</h3>
                <ul className="ref-stack__list">
                  <li>URL mapping spreadsheet</li>
                  <li>Redirection plugin (WP)</li>
                  <li>.htaccess or nginx file</li>
                  <li>Bulk 301 testing</li>
                  <li>New sitemap submission</li>
                </ul>
              </article>
              <article className="ref-stack__card">
                <span className="ref-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                </span>
                <h3 className="ref-stack__name">Performance &amp; on-page SEO</h3>
                <ul className="ref-stack__list">
                  <li>Yoast or Rank Math</li>
                  <li>Schema.org JSON-LD</li>
                  <li>WP Rocket or nginx cache</li>
                  <li>Optimized WebP images</li>
                  <li>Core Web Vitals 90+ on mobile</li>
                </ul>
              </article>
              <article className="ref-stack__card">
                <span className="ref-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-binoculars" />
                  </svg>
                </span>
                <h3 className="ref-stack__name">Post-switchover monitoring</h3>
                <ul className="ref-stack__list">
                  <li>Daily Search Console for 90 days</li>
                  <li>Rank tracking (Ahrefs)</li>
                  <li>404 and crawl error alerts</li>
                  <li>Weekly client reporting</li>
                  <li>Rollback plan if an incident occurs</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ REDESIGN CASE STUDIES ============ */}
        <section className="ref-cases">
          <div className="container">
            <header className="ref-cases__head">
              <span className="ref-cases__eyebrow">Recent redesign projects</span>
              <h2 className="ref-cases__title">
                The numbers speak.
                <br />
                For us.
              </h2>
            </header>
            <div className="ref-cases__grid">
              <article className="ref-case">
                <a href="https://dronespec.fr/" target="_blank" rel="noopener noreferrer" className="ref-case__link">
                  <div className="ref-case__media">
                    <img
                      src="/images/portfolio/dronespec.webp"
                      alt="WordPress redesign of the DroneSpec website by Kameo"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                  </div>
                  <div className="ref-case__body">
                    <span className="ref-case__tag">
                      <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-arrows-rotate" />
                      </svg>
                      WordPress redesign
                    </span>
                    <h3 className="ref-case__name">DroneSpec</h3>
                    <p className="ref-case__text">
                      A WordPress site completely rethought: a new premium industrial design, SEO silos rebuilt around
                      professional drone use cases, 301 redirects across every page. Migration from an old Avada theme
                      to a lightweight custom theme.
                    </p>
                    <div className="ref-case__stats">
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">0%</span>
                        <span className="ref-case__stat-lbl">traffic loss</span>
                      </div>
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">+62</span>
                        <span className="ref-case__stat-lbl">mobile PageSpeed</span>
                      </div>
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">14 days</span>
                        <span className="ref-case__stat-lbl">to delivery</span>
                      </div>
                    </div>
                    <span className="ref-case__visit">
                      Visit dronespec.fr{' '}
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M4 12 L12 4 M6 4 H12 V10"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </a>
              </article>
              <article className="ref-case">
                <a href="https://defikart.fr/" target="_blank" rel="noopener noreferrer" className="ref-case__link">
                  <div className="ref-case__media ref-case__media--logo">
                    <img
                      src="/images/logo clients/Defikart.webp"
                      alt="WordPress redesign of the Defikart website by Kameo"
                      loading="lazy"
                      width="180"
                      height="180"
                    />
                  </div>
                  <div className="ref-case__body">
                    <span className="ref-case__tag">
                      <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-arrows-rotate" />
                      </svg>
                      WordPress redesign
                    </span>
                    <h3 className="ref-case__name">Defikart</h3>
                    <p className="ref-case__text">
                      A complete redesign of the WordPress site for the largest indoor karting venue in Toulouse. A new,
                      dynamic design, an integrated online booking module, and a local SEO overhaul for “karting
                      Toulouse” searches and the surrounding area. Main URLs kept. WordPress site built with Elementor
                      Pro.
                    </p>
                    <div className="ref-case__stats">
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">0%</span>
                        <span className="ref-case__stat-lbl">traffic loss</span>
                      </div>
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">×2.4</span>
                        <span className="ref-case__stat-lbl">online bookings</span>
                      </div>
                      <div className="ref-case__stat">
                        <span className="ref-case__stat-num">14 days</span>
                        <span className="ref-case__stat-lbl">to delivery</span>
                      </div>
                    </div>
                    <span className="ref-case__visit">
                      Visit defikart.fr{' '}
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M4 12 L12 4 M6 4 H12 V10"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </a>
              </article>
            </div>
            <p
              style={{
                textAlign: 'center',
                maxWidth: '720px',
                margin: '28px auto 0',
                fontSize: '15px',
                lineHeight: '1.6',
                color: 'rgba(15,17,21,.7)',
              }}
            >
              See the{' '}
              <Link href={enHref('/realisations/dronespec/')} style={{ color: '#E14B89', fontWeight: 700 }}>
                DroneSpec
              </Link>{' '}
              and{' '}
              <Link href={enHref('/realisations/defikart/')} style={{ color: '#E14B89', fontWeight: 700 }}>
                Defikart
              </Link>{' '}
              case studies.
            </p>
          </div>
        </section>
        {/* ============ MID-CTA AFTER CASE STUDIES ============ */}
        <section className="ref-midcta">
          <div className="container">
            <div className="ref-midcta__box">
              <div className="ref-midcta__left">
                <h3 className="ref-midcta__title">Your WordPress site deserves the same attention</h3>
                <p className="ref-midcta__text">
                  Let’s discuss your redesign project in a 30-minute video call. A free audit within 48 hours as a
                  bonus.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="ref-midcta__btn"
              >
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-calendar-check" />
                </svg>
                Book a call{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ 3 TYPES OF REDESIGN ============ */}
        <section className="ref-types">
          <div className="container">
            <header className="ref-types__head">
              <span className="ref-types__eyebrow">Before starting a project</span>
              <h2 className="ref-types__title">The 3 types of WordPress redesign: which one is yours?</h2>
              <p className="ref-types__intro">
                “Redesign” doesn’t mean the same thing to everyone. Redo the design? Speed things up? Rethink the SEO
                strategy? Here are the 3 levels we always distinguish at the start of an engagement, to set the right
                scope and the right budget.
              </p>
            </header>
            <div className="ref-types__grid">
              <article className="ref-types__card">
                <div className="ref-types__num">01</div>
                <h3 className="ref-types__name">Technical &amp; performance redesign</h3>
                <p className="ref-types__hook">
                  Your site works, but it’s slow, technically outdated, no longer meets accessibility standards, or is
                  stuck on an obsolete version of WordPress.
                </p>
                <p className="ref-types__detail">
                  <strong>Scope:</strong> WordPress &amp; PHP upgraded to the latest version, theme rebuild (often
                  aging), Core Web Vitals optimization (LCP, INP, CLS), move to HTTPS, GDPR &amp; RGAA accessibility
                  compliance, security audit, restructuring of ACF / Gutenberg templates.
                </p>
                <p className="ref-types__detail">
                  <strong>When it’s enough:</strong> when the design and site structure are still relevant, but the
                  technology can no longer keep up.
                </p>
                <p className="ref-types__price">
                  <strong>Budget:</strong> Custom quote · <strong>Timeline:</strong> 4 to 8 weeks
                </p>
              </article>
              <article className="ref-types__card ref-types__card--featured">
                <div className="ref-types__num">02</div>
                <h3 className="ref-types__name">Visual &amp; UX redesign</h3>
                <p className="ref-types__hook">
                  Your site is technically fine, but it looks dated, doesn’t stand out, and no longer converts in 2026.
                </p>
                <p className="ref-types__detail">
                  <strong>Scope:</strong> a new visual identity (Figma), UX redesign of key journeys (home page, service
                  page, contact form), a new design system (typography, colors, components), a new site (Elementor Pro
                  or a custom-coded theme) or an in-depth overhaul of the existing one, animations and
                  micro-interactions.
                </p>
                <p className="ref-types__detail">
                  <strong>When it’s enough:</strong> when the site structure and content work, but you’re losing out to
                  competitors with a more modern design.
                </p>
                <p className="ref-types__price">
                  <strong>Budget:</strong> Custom quote · <strong>Timeline:</strong> 6 to 10 weeks
                </p>
              </article>
              <article className="ref-types__card">
                <div className="ref-types__num">03</div>
                <h3 className="ref-types__name">Strategic &amp; SEO redesign</h3>
                <p className="ref-types__hook">
                  Your site doesn’t generate enough leads / sales. SEO traffic is flat or falling. Your value
                  proposition is no longer clear.
                </p>
                <p className="ref-types__detail">
                  <strong>Scope:</strong> a full SEO audit (Screaming Frog, Ahrefs, Search Console), site structure
                  rebuilt into topic silos, semantic keyword audit, complete rewrite of SEO content, a carefully managed
                  301 redirect plan, redesign of the design + templates, 90 days of SEO monitoring after launch to
                  secure the transition.
                </p>
                <p className="ref-types__detail">
                  <strong>When it’s necessary:</strong> when the diagnosis reveals deep problems (cannibalization, wrong
                  search intent, thin content, a tangled “spaghetti” site structure).
                </p>
                <p className="ref-types__price">
                  <strong>Budget:</strong> Custom quote · <strong>Timeline:</strong> 8 to 14 weeks
                </p>
              </article>
            </div>
            <p className="ref-types__verdict">
              Our approach: <strong>the free 48-hour audit determines which of the 3 levels is right for you</strong>.
              No overcharging, no strategic redesign sold when a technical redesign is enough. To see how all this fits
              into a complete WordPress approach, see also{' '}
              <a href="/en/wordpress-website-design/" style={{ color: '#E14B89', fontWeight: '700' }}>
                WordPress website design
              </a>{' '}
              (if you’re starting from scratch) and{' '}
              <a href="/en/wordpress-maintenance/" style={{ color: '#E14B89', fontWeight: '700' }}>
                monthly WordPress maintenance
              </a>{' '}
              (which takes over after the redesign).
            </p>
          </div>
        </section>
        <section className="ref-team">
          <div className="container">
            <header className="ref-team__head">
              <span className="ref-team__eyebrow">The team behind your redesign</span>
              <h2 className="ref-team__title">The partners at the helm, from the first audit to launch</h2>
              <p className="ref-team__intro">
                Kameo is a team of 6, and your redesign is led by the two partners, Benjamin Dayan and Louison Boutet:
                you talk to them directly, with no middlemen and no subcontracting.
              </p>
            </header>
            <div className="ref-team__grid">
              <article className="ref-team__card">
                <div className="ref-team__avatar">
                  <img
                    src="/images/benjamin.webp"
                    alt="Benjamin Dayan, founder of Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ref-team__name">Benjamin Dayan</h3>
                <p className="ref-team__role">Founder · Audit &amp; SEO strategy</p>
                <p className="ref-team__bio">
                  Leads the initial audit, the redirect plan and the SEO strategy. Makes sure your existing SEO is
                  preserved and that Google rankings are recovered if they have dropped.
                </p>
              </article>
              <article className="ref-team__card">
                <div className="ref-team__avatar">
                  <img
                    src="/images/Aysha.webp"
                    alt="Aysha, art director at Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ref-team__name">Aysha</h3>
                <p className="ref-team__role">Art director</p>
                <p className="ref-team__bio">
                  Designs the Figma mockups for the new WordPress site. A modern design built to refresh your brand and
                  dramatically improve your existing conversion rates.
                </p>
              </article>
              <article className="ref-team__card">
                <div className="ref-team__avatar">
                  <img
                    src="/images/Louison.webp"
                    alt="Louison Boutet, managing director of Kameo"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ref-team__name">Louison Boutet</h3>
                <p className="ref-team__role">Managing director · WordPress project manager</p>
                <p className="ref-team__bio">
                  Leads the redesign with Benjamin: builds the new site, migrates the database cleanly, activates the
                  301 redirects and manages the production switchover.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ FULL REDESIGN VS REFRESH ============ */}
        <section className="ref-choice">
          <div className="container">
            <header className="ref-choice__head">
              <h2 className="ref-choice__title">Full redesign or a simple refresh?</h2>
              <p className="ref-choice__intro">
                Not every underperforming WordPress site needs a full redesign. A <strong>targeted refresh</strong> can
                sometimes be enough, and cost 2 to 3 times less. Our free audit honestly steers you toward one or the
                other.
              </p>
            </header>
            <div className="ref-choice__grid">
              <article className="ref-choice__card ref-choice__card--featured">
                <div className="ref-choice__name">Full redesign</div>
                <h3 className="ref-choice__h3">Rethink the site from scratch</h3>
                <p className="ref-choice__catch">
                  When the site is running out of steam across the board: dated design + performance in the red +
                  falling Google rankings + conflicting plugins.
                </p>
                <div className="ref-choice__meta">
                  <div>
                    <p className="ref-choice__meta-lbl">Timeline</p>
                    <p className="ref-choice__meta-val">4 to 14 weeks</p>
                  </div>
                  <div>
                    <p className="ref-choice__meta-lbl">Price</p>
                    <p className="ref-choice__meta-val">Custom quote</p>
                  </div>
                </div>
                <ul className="ref-choice__list">
                  <li>Full audit of the existing site</li>
                  <li>New SEO strategy and site structure</li>
                  <li>New design + new UX</li>
                  <li>New custom WordPress site</li>
                  <li>Complete 301 redirect plan</li>
                  <li>Database migration and cleanup</li>
                  <li>90-day post-switchover monitoring</li>
                </ul>
                <p className="ref-choice__when">
                  <strong>When to choose it:</strong> at least 3 of the 6 symptoms listed above.
                </p>
              </article>
              <article className="ref-choice__card">
                <div className="ref-choice__name">Targeted refresh</div>
                <h3 className="ref-choice__h3">Fix the essentials without redoing everything</h3>
                <p className="ref-choice__catch">
                  When only one aspect of the site is off (performance OR design OR SEO) but the rest works. Ideal for
                  protecting your budget.
                </p>
                <div className="ref-choice__meta">
                  <div>
                    <p className="ref-choice__meta-lbl">Timeline</p>
                    <p className="ref-choice__meta-val">1 to 3 weeks</p>
                  </div>
                  <div>
                    <p className="ref-choice__meta-lbl">Price</p>
                    <p className="ref-choice__meta-val">Custom quote</p>
                  </div>
                </div>
                <ul className="ref-choice__list">
                  <li>Performance optimization (Core Web Vitals, cache)</li>
                  <li>Targeted design refresh</li>
                  <li>SEO audit + priority fixes</li>
                  <li>Theme and plugin updates</li>
                  <li>Security hardening and database cleanup</li>
                  <li>The existing site stays in place</li>
                </ul>
                <p className="ref-choice__when">
                  <strong>When to choose it:</strong> a single blocking symptom, the rest of the site is fine.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ POST-REDESIGN GUARANTEES ============ */}
        <section className="ref-guard">
          <div className="container">
            <div className="ref-guard__wrap">
              <div>
                <span className="ref-guard__eyebrow">Post-redesign guarantees</span>
                <h2 className="ref-guard__title">What happens once the new version is live</h2>
                <p className="ref-guard__text">
                  A WordPress redesign doesn’t end at the switchover. The 90 days that follow are the most critical for
                  SEO. Our commitment, written into the quote, covers everything that comes after.
                </p>
              </div>
              <ul className="ref-guard__list">
                <li className="ref-guard__item">
                  <span className="ref-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ref-guard__name">90 days of Search Console monitoring</p>
                    <p className="ref-guard__desc">
                      Daily monitoring of Google rankings, organic traffic and crawl errors. Fixed within 24 hours if a
                      URL goes astray or a ranking slips.
                    </p>
                  </div>
                </li>
                <li className="ref-guard__item">
                  <span className="ref-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ref-guard__name">Complete rollback plan</p>
                    <p className="ref-guard__desc">
                      The old site is backed up as is for 30 days. In case of a major incident, it can be restored in
                      under 2 hours.
                    </p>
                  </div>
                </li>
                <li className="ref-guard__item">
                  <span className="ref-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ref-guard__name">Training on editing the site (1 hr by video call)</p>
                    <p className="ref-guard__desc">
                      A full tour of the new WordPress back office: adding a page, editing content, managing the blog,
                      publishing media. Documentation included.
                    </p>
                  </div>
                </li>
                <li className="ref-guard__item">
                  <span className="ref-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ref-guard__name">30 days of technical support included</p>
                    <p className="ref-guard__desc">
                      A bug, an admin issue, a small tweak: we step in free of charge for one month after the
                      production switchover.
                    </p>
                  </div>
                </li>
                <li className="ref-guard__item">
                  <span className="ref-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ref-guard__name">Maintenance option from €79 excl. VAT/month</p>
                    <p className="ref-guard__desc">
                      To go beyond the 90 included days, our maintenance plan takes over. No commitment, cancel at the
                      end of any month.{' '}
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
        <GeoPromo variant="refonte" />
        {/* ============ REDESIGN FAQ ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Frequently asked questions about WordPress redesign
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Is there really a risk of losing SEO during a redesign?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Without a method: yes, and it is{' '}
                    <strong>the number one cause of traffic drops after a redesign</strong> (URLs changed without 301s,
                    content deleted without redirects, broken title tags, an outdated sitemap). With our method: no.
                    Across all the WordPress redesigns we have delivered since 2023,{' '}
                    <strong>none has lost organic traffic</strong>. The key: a thorough audit BEFORE, a 301 redirect
                    plan approved with you, and 90 days of monitoring after the switchover.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How much does a WordPress website redesign cost?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    A WordPress redesign is <strong>always custom-quoted</strong> based on the exact scope: number of
                    pages to migrate, level of complexity (e-commerce vs showcase site), volume of content, specific
                    integrations (CRM, member area, multilingual). Our free 48-hour audit gives you a realistic budget
                    before you commit to anything. As a general rule, expect 4 to 14 weeks of project time depending on
                    the scale.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens if some URLs can’t be kept?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    It is common (a new site structure, merged pages, old content unpublished). For every URL that
                    changes, we set up a <strong>permanent 301 redirect</strong> to the most relevant new URL. Google
                    treats a 301 as a permanent move and passes 99% of the SEO equity to the new URL. Google rankings
                    and external backlinks follow automatically.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can you migrate a site from Wix, Webflow, Drupal or another CMS?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Yes, about 30% of our redesigns are migrations from another CMS to WordPress (Wix, Webflow,
                    Squarespace, Drupal, Joomla, Shopify). The method is the same: an audit of the existing site, URL
                    mapping, systematic 301 redirects, content moved into WordPress. The complexity depends on the
                    number of pages and the format of the content to import.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens to the old site while the redesign is underway?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    The old site <strong>stays online and 100% functional</strong> until the switchover. The redesign
                    is built in parallel on a <strong>private staging environment</strong> (a URL Google cannot index),
                    where you can test and approve every page. The production switchover happens all at once, usually
                    on a Sunday evening to minimize business impact, with redirects activated immediately.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long until I recover my Google rankings after the switchover?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    With a properly managed 301 redirect plan, you <strong>should not lose your rankings</strong> at the
                    switchover. Google processes 301s within a few days to a few weeks and transfers the ranking. On our
                    redesigns, Search Console traffic stays stable in the first week and then usually rises by +10 to
                    +30% within 3 months (the effect of the new performance and the rethought SEO). If our monitoring
                    detects any drift, we fix it within 24 hours.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do we need to rewrite all the site’s content?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    No, and it would be a bad idea. <strong>Evergreen content that ranks</strong> (blog posts that drive
                    traffic, well-ranked product pages) must be kept as is: it is your SEO capital. Our job is to: (1)
                    identify that content in the audit, (2) bring it over unchanged into the new architecture, (3)
                    improve what can be improved (title tags, meta descriptions, internal linking), (4) rework outdated
                    or underperforming content.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Redesign or refresh: how do you decide?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    The simple rule: if <strong>at least 3 of the 6 symptoms</strong> listed above are in the red
                    (slowness + dated design + falling rankings + bugs + broken UX + outdated plugins), go for a{' '}
                    <strong>full redesign</strong>. If <strong>a single symptom</strong> dominates and the rest works,
                    a <strong>targeted refresh</strong> (2 to 4 times cheaper). Our free 48-hour audit honestly points
                    you to the most cost-effective solution for you.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you provide follow-up after launch?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Yes, it is central to our commitment. <strong>90 days of Search Console monitoring</strong>{' '}
                    included in all our redesign contracts (daily tracking of rankings, traffic and crawl errors),{' '}
                    <strong>30 days of free technical support</strong>, and weekly reporting. After that, our{' '}
                    <Link href="/en/wordpress-maintenance/">WordPress maintenance plan</Link> from €79 excl. VAT/month
                    takes over.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* ============ FINAL CTA ============ */}
        <section className="refonte-cta">
          <div className="refonte-cta__container">
            <div className="refonte-cta__box">
              <div className="refonte-cta__wrap">
                <h2 className="refonte-cta__title">Free audit of your WordPress site within 48 hours</h2>
                <p className="refonte-cta__text">
                  Send us your current site’s URL: within 48 hours, we send back a performance, SEO and UX audit, with a
                  prioritized redesign plan and a realistic budget. No commitment.
                </p>
                <div className="refonte-cta__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="refonte-cta__btn refonte-cta__btn--primary"
                  >
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass" />
                    </svg>
                    Request my free audit{' '}
                  </a>
                  <Link href="/en/portfolio/" className="refonte-cta__btn refonte-cta__btn--secondary">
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
