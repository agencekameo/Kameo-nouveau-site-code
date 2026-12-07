import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/app/(site)/maintenance-wordpress/styles';
import { PROOF } from '@/lib/site';
import { pageInfo } from '@/content/pages';

/* English version of /maintenance-wordpress/ (December 2026). Same structure and facts as the French page. */
const PATH = '/en/wordpress-maintenance/';
/* "Updated on … · Written by …" banner: date of the last real change (src/content/pages.ts). */
const MAJ = pageInfo(PATH)?.modified ?? new Date().toISOString();
const MAJ_TEXTE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(MAJ));
const TITLE = 'WordPress Maintenance in Paris: Plans from €79/month | Kameo';
/* 24/7 security monitoring is only on the Pro and Premium plans (standard on Essentiel), as in the plans table. */
const DESCRIPTION =
  'WordPress maintenance by a Paris agency: tested updates, backups, security, support within 24 business hours. From €79 excl. VAT/month, no commitment.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'WordPress Agency Paris', path: '/en/wordpress-agency-paris/' },
  { name: 'WordPress Maintenance', path: '/en/wordpress-maintenance/' },
];

/* Section label rows of the detailed plans table (same inline style as the French page). */
const GROUP_ROW_STYLE = {
  background: '#fff',
  color: '#ED6E63',
  fontSize: '11px',
  letterSpacing: '.1em',
  textTransform: 'uppercase' as const,
  padding: '18px 22px 10px',
};

const CHEVRON = (
  <span className="expertise-faq__chevron" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

const CHECK = <span className="maint-table__check">✓</span>;
const DASH = <span className="maint-table__dash">—</span>;

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function WordpressMaintenancePage() {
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
              WordPress Maintenance <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              WordPress maintenance in Paris: <br />
              <span className="page-hero__title-muted">plans from €79 excl. VAT per month, no commitment</span>
            </h1>
            <p className="page-hero__text">
              Kameo takes care of your WordPress site’s maintenance: core, theme and plugin updates, off-site backups,
              security monitoring (24/7 from the Pro plan), responsive technical support and an optional SEO monitoring
              add-on. <strong>Plans from €79 excl. VAT/month, no commitment</strong>: cancel at the end of any month,
              with 15 days’ notice. No client site under contract has been hacked since 2023.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>★ 4.6/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>0 sites hacked</strong> since 2023
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                SLA <strong>24 business hours</strong>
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
              <a href="#forfaits" className="page-hero__btn page-hero__btn--secondary">
                See the 3 plans{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ WHY MAINTAIN ============ */}
        <section className="maint-why">
          <div className="container">
            <header className="maint-why__head">
              <span className="maint-why__eyebrow">Why maintain</span>
              <h2 className="maint-why__title">Why WordPress maintenance is essential</h2>
              <p className="maint-why__intro">
                According to WPScan statistics, a WordPress site left unmaintained for 6 months is{' '}
                <strong>4 to 7 times more likely to be hacked</strong>. But security is only one of several reasons to
                sign up for a regular maintenance plan.
              </p>
            </header>
            <div className="maint-why__grid">
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="maint-why__name">Security (risk #1)</h3>
                <p className="maint-why__text">
                  More than 40,000 WordPress sites are hacked every day worldwide. 90% of vulnerabilities come from
                  outdated plugins or themes. Regular updates patch these holes before they can be exploited.
                </p>
              </article>
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                </span>
                <h3 className="maint-why__name">Performance that degrades</h3>
                <p className="maint-why__text">
                  Plugins pile up, the database swells, the cache clogs, images go unoptimized: on average, a WordPress
                  site loses 30% of its speed over 12 months without upkeep. Performance has a direct impact on SEO and
                  conversions.
                </p>
              </article>
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bug" />
                  </svg>
                </span>
                <h3 className="maint-why__name">Plugin conflicts</h3>
                <p className="maint-why__text">
                  A failed WordPress, theme or plugin update can quietly break your site (a form that stops sending, a
                  blank page, a locked admin). A test environment prevents these incidents.
                </p>
              </article>
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="maint-why__name">SEO and Core Web Vitals</h3>
                <p className="maint-why__text">
                  Google favors sites that perform well on mobile. A drop in PageSpeed or Core Web Vitals silently costs
                  you rankings. Preventive maintenance tracks these metrics and fixes issues before they hurt your
                  traffic.
                </p>
              </article>
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-database" />
                  </svg>
                </span>
                <h3 className="maint-why__name">Business continuity</h3>
                <p className="maint-why__text">
                  Without off-site backups, a server crash or a corrupted database can cost you weeks of work. Daily
                  off-site backups let you bring the site back online in less than an hour.
                </p>
              </article>
              <article className="maint-why__card">
                <span className="maint-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-scale-balanced" />
                  </svg>
                </span>
                <h3 className="maint-why__name">GDPR compliance</h3>
                <p className="maint-why__text">
                  Cookies, forms, user data: GDPR compliance keeps evolving. Ongoing maintenance makes sure your
                  installation stays compliant with the latest regulatory requirements.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ WHAT A PLAN INCLUDES ============ */}
        <section className="maint-included">
          <div className="container">
            <header className="maint-included__head">
              <h2 className="maint-included__title">What a Kameo WordPress maintenance plan includes</h2>
              <p className="maint-included__intro">
                No “low-cost” maintenance that just clicks “Update” once a month. Our approach, governed by the{' '}
                <strong>KAMEO-Framework for maintenance</strong> (staging, review, deployment), covers the technical
                health, security, backups, support and evolution of your WordPress site.
              </p>
            </header>
            <div className="maint-included__grid">
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrows-rotate" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Controlled updates</h3>
                  <p className="maint-incl__text">
                    WordPress core, theme, plugins, translations: every update is tested in a staging environment
                    before being applied to production. No site broken by a failed update.
                  </p>
                </div>
              </article>
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cloud-arrow-up" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Daily off-site backups</h3>
                  <p className="maint-incl__text">
                    A full backup (files + database) every night, stored for 30 to 90 days outside your host. Restore
                    possible in under 30 minutes if an incident occurs.
                  </p>
                </div>
              </article>
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Security monitoring</h3>
                  <p className="maint-incl__text">
                    Automatic detection of intrusion attempts, regular malware scans, admin hardening, malicious IPs
                    blocked through Cloudflare. Immediate alert if anything looks wrong. On the Pro and Premium plans,
                    monitoring is 24/7: it runs day and night and alerts us, then we step in within the plan’s
                    response time (24 business hours). On Essentiel, monitoring is standard.
                  </p>
                </div>
              </article>
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-headset" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Responsive technical support</h3>
                  <p className="maint-incl__text">
                    A contractual SLA of 24 business hours on every plan. Requests by email or WhatsApp, handled in
                    English or French by the Kameo team. Emergency procedure if the site is down.
                  </p>
                </div>
              </article>
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Performance monitoring</h3>
                  <p className="maint-incl__text">
                    Core Web Vitals tracking, an alert if the PageSpeed score falls below the agreed threshold, and a
                    detailed monthly technical health report on your WordPress installation.
                  </p>
                </div>
              </article>
              <article className="maint-incl">
                <span className="maint-incl__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-pen-to-square" />
                  </svg>
                </span>
                <div>
                  <h3 className="maint-incl__name">Monthly development</h3>
                  <p className="maint-incl__text">
                    1 hour per month (on the Pro and Premium plans) to add a page, change a module, add a new form or
                    make a small UX improvement. No quote for every small request.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* ============ KAMEO VS DIY VS MANAGED HOST ============ */}
        <section className="maint-vs">
          <div className="container">
            <header className="maint-vs__head">
              <h2 className="maint-vs__title">Kameo maintenance vs doing it yourself vs a managed host</h2>
              <p className="maint-vs__intro">
                You can maintain your WordPress site yourself, delegate it to your host (WP Engine, Kinsta, managed
                o2switch), or sign up for a plan with an agency like ours. Here is our honest comparison.
              </p>
            </header>
            <div className="maint-vs__wrap">
              <table className="maint-vs__table">
                <thead>
                  <tr>
                    <th scope="col">Criterion</th>
                    <th scope="col" className="is-winner">
                      <span className="maint-vs__winner-badge">
                        <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-crown" />
                        </svg>
                        Recommended
                      </span>
                      <span className="maint-vs__winner-title">Kameo plan</span>
                    </th>
                    <th scope="col">Do it yourself</th>
                    <th scope="col">Managed host</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Monthly cost</th>
                    <td className="is-winner maint-vs__rate--top">€79 - €299 excl. VAT</td>
                    <td className="maint-vs__rate--top">€0 (but your time)</td>
                    <td className="maint-vs__rate--mid">€20 - €100</td>
                  </tr>
                  <tr>
                    <th scope="row">Updates tested in staging</th>
                    <td className="is-winner maint-vs__rate--top">Yes, every time</td>
                    <td className="maint-vs__rate--low">Rarely (risky)</td>
                    <td className="maint-vs__rate--mid">Depends on the offer</td>
                  </tr>
                  <tr>
                    <th scope="row">Off-site backups</th>
                    <td className="is-winner maint-vs__rate--top">30 to 90 days outside the host</td>
                    <td className="maint-vs__rate--low">Up to you</td>
                    <td className="maint-vs__rate--mid">On the same host</td>
                  </tr>
                  <tr>
                    <th scope="row">Security monitoring</th>
                    <td className="is-winner maint-vs__rate--top">Yes, with alerts, 24/7 from Pro</td>
                    <td className="maint-vs__rate--low">Manual plugin</td>
                    <td className="maint-vs__rate--mid">Generic firewall</td>
                  </tr>
                  <tr>
                    <th scope="row">Human technical support</th>
                    <td className="is-winner maint-vs__rate--top">24 business hours</td>
                    <td className="maint-vs__rate--low">Forums, Google</td>
                    <td className="maint-vs__rate--mid">24/7 chat in English</td>
                  </tr>
                  <tr>
                    <th scope="row">Monthly improvements included</th>
                    <td className="is-winner maint-vs__rate--top">1 hr/month (Pro and Premium)</td>
                    <td className="maint-vs__rate--low">0 (you do it)</td>
                    <td className="maint-vs__rate--low">None</td>
                  </tr>
                  <tr>
                    <th scope="row">Rollback plan if an incident occurs</th>
                    <td className="is-winner maint-vs__rate--top">Within 30 min</td>
                    <td className="maint-vs__rate--low">If a backup exists</td>
                    <td className="maint-vs__rate--mid">Host snapshot</td>
                  </tr>
                  <tr>
                    <th scope="row">Advice on site improvements</th>
                    <td className="is-winner maint-vs__rate--top">Included</td>
                    <td className="maint-vs__rate--low">None</td>
                    <td className="maint-vs__rate--low">None</td>
                  </tr>
                  <tr>
                    <th scope="row">Time you spend on it</th>
                    <td className="is-winner maint-vs__rate--top">0</td>
                    <td className="maint-vs__rate--low">3 - 6 hrs/month</td>
                    <td className="maint-vs__rate--mid">1 - 2 hrs/month</td>
                  </tr>
                  <tr>
                    <th scope="row">Best for…</th>
                    <td className="is-winner maint-vs__rate--top">Businesses that want zero hassle</td>
                    <td className="maint-vs__rate--mid">Experienced DIYers</td>
                    <td className="maint-vs__rate--mid">Simple sites that don’t change</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ 3 PLANS ============ */}
        <section className="maint-plans" id="forfaits">
          <div className="container">
            <header className="maint-plans__head">
              <h2 className="maint-plans__title">3 WordPress maintenance plans, no commitment</h2>
              <p className="maint-plans__intro">
                Choose the plan that fits your site and how often it changes. <strong>No commitment</strong>: cancel at
                the end of any month, with 15 days’ notice.
              </p>
            </header>
            <div className="maint-plans__grid">
              <article className="maint-plan">
                <div className="maint-plan__name">Essentiel</div>
                <div className="maint-plan__price">
                  €79<small>/ month excl. VAT</small>
                </div>
                <p className="maint-plan__catch">
                  Core technical maintenance: we keep your site up to date and secure, and step in if something goes
                  wrong.
                </p>
                <span className="maint-plan__sla">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-clock" />
                  </svg>
                  SLA 24 business hours
                </span>
                <ul className="maint-plan__list">
                  <li>Tested monthly updates</li>
                  <li>Daily backups, 30 days</li>
                  <li>Standard security monitoring</li>
                  <li>Support by email</li>
                  <li>Intervention if something goes wrong</li>
                  <li className="muted">No development included</li>
                  <li className="muted">No SEO monitoring</li>
                </ul>
                <a
                  href="https://calendly.com/contact-agence-kameo/30min"
                  target="_blank"
                  rel="noopener"
                  className="maint-plan__cta"
                >
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-calendar-check" />
                  </svg>
                  Book my call
                </a>
              </article>
              <article className="maint-plan maint-plan--featured">
                <span className="maint-plan__badge">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-fire" />
                  </svg>
                  Most popular
                </span>
                <div className="maint-plan__name">Pro</div>
                <div className="maint-plan__price">
                  €149<small>/ month excl. VAT</small>
                </div>
                <p className="maint-plan__catch">
                  Everything in Essentiel + 1 hour of development per month to improve your site or add features.
                </p>
                <span className="maint-plan__sla">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-clock" />
                  </svg>
                  SLA 24 business hours
                </span>
                <ul className="maint-plan__list">
                  <li>Everything in the Essentiel plan</li>
                  <li>Daily backups, 60 days</li>
                  <li>24/7 security monitoring</li>
                  <li>Support by email or WhatsApp</li>
                  <li>
                    <strong>1 hr of development / month</strong>
                  </li>
                  <li>Improvements, additions, changes</li>
                  <li className="muted">No SEO monitoring</li>
                </ul>
                <a
                  href="https://calendly.com/contact-agence-kameo/30min"
                  target="_blank"
                  rel="noopener"
                  className="maint-plan__cta"
                >
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-calendar-check" />
                  </svg>
                  Book my call
                </a>
              </article>
              <article className="maint-plan">
                <div className="maint-plan__name">Premium</div>
                <div className="maint-plan__price">
                  €299<small>/ month excl. VAT</small>
                </div>
                <p className="maint-plan__catch">
                  Everything in Pro + monthly SEO monitoring: rankings, performance and technical optimizations to help
                  your site climb on Google.
                </p>
                <span className="maint-plan__sla">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-clock" />
                  </svg>
                  SLA 24 business hours
                </span>
                <ul className="maint-plan__list">
                  <li>Everything in the Pro plan</li>
                  <li>Daily backups, 90 days</li>
                  <li>Email or WhatsApp, handled with priority</li>
                  <li>
                    <strong>1 hr of development / month</strong>
                  </li>
                  <li>
                    <strong>Active monthly SEO monitoring</strong>
                  </li>
                  <li>Monthly Search Console reporting</li>
                  <li>SEO tracking and analysis</li>
                </ul>
                <a
                  href="https://calendly.com/contact-agence-kameo/30min"
                  target="_blank"
                  rel="noopener"
                  className="maint-plan__cta"
                >
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-calendar-check" />
                  </svg>
                  Book my call
                </a>
              </article>
            </div>
          </div>
        </section>
        {/* ============ DETAILED INCLUSIONS TABLE ============ */}
        <section className="maint-table">
          <div className="container">
            <header className="maint-table__head">
              <h2 className="maint-table__title">Full details of the 3 plans</h2>
            </header>
            <div className="maint-table__wrap">
              <table className="maint-table__table">
                <thead>
                  <tr>
                    <th scope="col">Included</th>
                    <th scope="col">
                      Essentiel
                      <br />
                      <small style={{ fontWeight: '600', color: 'rgba(15,17,21,.4)' }}>€79 excl. VAT/month</small>
                    </th>
                    <th scope="col" className="is-featured">
                      Pro
                      <br />
                      <small style={{ fontWeight: '600', color: 'rgba(237,110,99,.7)' }}>€149 excl. VAT/month</small>
                    </th>
                    <th scope="col">
                      Premium
                      <br />
                      <small style={{ fontWeight: '600', color: 'rgba(15,17,21,.4)' }}>€299 excl. VAT/month</small>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" colSpan={4} style={GROUP_ROW_STYLE}>
                      — Technical maintenance —
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Update frequency</th>
                    <td>Monthly</td>
                    <td className="is-featured">Twice a month</td>
                    <td>Weekly</td>
                  </tr>
                  <tr>
                    <th scope="row">Updates tested in staging</th>
                    <td>{CHECK}</td>
                    <td className="is-featured">{CHECK}</td>
                    <td>{CHECK}</td>
                  </tr>
                  <tr>
                    <th scope="row">Daily backups</th>
                    <td>30 days</td>
                    <td className="is-featured">60 days</td>
                    <td>90 days</td>
                  </tr>
                  <tr>
                    <th scope="row">Off-site storage with PlanetHoster</th>
                    <td>{CHECK}</td>
                    <td className="is-featured">{CHECK}</td>
                    <td>{CHECK}</td>
                  </tr>
                  <tr>
                    <th scope="row">Wordfence security monitoring</th>
                    <td>Standard</td>
                    <td className="is-featured">24/7</td>
                    <td>24/7 Premium</td>
                  </tr>
                  <tr>
                    <th scope="row">Intervention if something goes wrong</th>
                    <td>{CHECK}</td>
                    <td className="is-featured">{CHECK}</td>
                    <td>{CHECK}</td>
                  </tr>
                  <tr>
                    <th scope="row">Rollback plan if an incident occurs</th>
                    <td>{CHECK}</td>
                    <td className="is-featured">{CHECK}</td>
                    <td>{CHECK} express</td>
                  </tr>
                  <tr>
                    <th scope="row" colSpan={4} style={GROUP_ROW_STYLE}>
                      — Support —
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Support response SLA</th>
                    <td>24 business hours</td>
                    <td className="is-featured">24 business hours</td>
                    <td>24 business hours</td>
                  </tr>
                  <tr>
                    <th scope="row">Support channel</th>
                    <td>Email or WhatsApp</td>
                    <td className="is-featured">Email or WhatsApp</td>
                    <td>Email or WhatsApp, with priority</td>
                  </tr>
                  <tr>
                    <th scope="row" colSpan={4} style={GROUP_ROW_STYLE}>
                      — Development and improvements —
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Development hours / month</th>
                    <td>{DASH}</td>
                    <td className="is-featured">1 hr</td>
                    <td>1 hr</td>
                  </tr>
                  <tr>
                    <th scope="row">Extra hours beyond the quota</th>
                    <td>€85/hr excl. VAT</td>
                    <td className="is-featured">€75/hr excl. VAT</td>
                    <td>€65/hr excl. VAT</td>
                  </tr>
                  <tr>
                    <th scope="row" colSpan={4} style={GROUP_ROW_STYLE}>
                      — SEO monitoring —
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Active monthly SEO monitoring</th>
                    <td>{DASH}</td>
                    <td className="is-featured">{DASH}</td>
                    <td>{CHECK}</td>
                  </tr>
                  <tr>
                    <th scope="row">Search Console reporting</th>
                    <td>{DASH}</td>
                    <td className="is-featured">{DASH}</td>
                    <td>Monthly</td>
                  </tr>
                  <tr>
                    <th scope="row">SEO tracking and analysis</th>
                    <td>{DASH}</td>
                    <td className="is-featured">{DASH}</td>
                    <td>{CHECK}</td>
                  </tr>
                  <tr>
                    <th scope="row" colSpan={4} style={GROUP_ROW_STYLE}>
                      — Reporting and commitment —
                    </th>
                  </tr>
                  <tr>
                    <th scope="row">Technical health reporting</th>
                    <td>Monthly</td>
                    <td className="is-featured">Detailed monthly</td>
                    <td>Weekly</td>
                  </tr>
                  <tr>
                    <th scope="row">Video review call</th>
                    <td>{DASH}</td>
                    <td className="is-featured">1 / year</td>
                    <td>1 / quarter</td>
                  </tr>
                  <tr>
                    <th scope="row">Commitment</th>
                    <td>None</td>
                    <td className="is-featured">None</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <th scope="row">Cancellation</th>
                    <td>At month end, 15 days’ notice</td>
                    <td className="is-featured">At month end, 15 days’ notice</td>
                    <td>At month end, 15 days’ notice</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* What "24/7" means, from the FAQ "What happens if my site goes down outside business hours?";
                prices excl. VAT and cancellation terms taken from the plans. */}
            <p
              style={{
                maxWidth: '880px',
                margin: '18px auto 0',
                fontSize: '13.5px',
                lineHeight: '1.6',
                color: 'rgba(15,17,21,.6)',
                textAlign: 'center',
              }}
            >
              Prices excluding VAT, per month. “24/7” means security monitoring runs day and night and alerts us if
              anything looks wrong; we then step in within the plan’s response time, 24 business hours. No commitment:
              cancel at the end of any month, with 15 days’ notice, no penalty.
            </p>
          </div>
        </section>
        {/* ============ MID-CTA ============ */}
        <section className="maint-midcta">
          <div className="container">
            <div className="maint-midcta__box">
              <div className="maint-midcta__left">
                <h3 className="maint-midcta__title">Not sure which plan to choose?</h3>
                <p className="maint-midcta__text">
                  A 30-minute video call to review your site and decide together which plan fits. A free audit within
                  48 hours as a bonus. No commitment.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="maint-midcta__btn"
              >
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-calendar-check" />
                </svg>
                Book my call{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ USE CASES ============ */}
        <section className="maint-cases">
          <div className="container">
            <header className="maint-cases__head">
              <span className="maint-cases__eyebrow">Real-world use cases</span>
              <h2 className="maint-cases__title">“A client calls us because…”</h2>
              <p className="maint-cases__intro">
                Here are 4 of the most common situations we deal with. Our preventive maintenance plan helps you avoid
                most of these incidents, and when they do happen, we act fast.
              </p>
            </header>
            <div className="maint-cases__grid">
              <article className="maint-case">
                <header className="maint-case__head">
                  <span className="maint-case__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-skull" />
                    </svg>
                  </span>
                  <p className="maint-case__tag">Case #1 · Hacked site</p>
                </header>
                <p className="maint-case__quote">
                  Our WordPress site has been defaced, a strange page shows up and we’re locked out of the admin.
                </p>
                <p className="maint-case__body">
                  The most common cause: an outdated plugin with a known vulnerability. What we do: clean the infected
                  files, restore from the last clean backup, identify the attack vector, harden the admin and run a
                  full round of updates.
                </p>
                <p className="maint-case__action">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                  Site back online within a few hours thanks to 30 / 60 / 90-day off-site backups.
                </p>
              </article>
              <article className="maint-case">
                <header className="maint-case__head">
                  <span className="maint-case__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-circle-exclamation" />
                    </svg>
                  </span>
                  <p className="maint-case__tag">Case #2 · Failed update</p>
                </header>
                <p className="maint-case__quote">I clicked “Update” and now my site shows a blank page.</p>
                <p className="maint-case__body">
                  A plugin update created a conflict with another plugin or the theme. With our plan, this is prevented
                  upstream because every update is tested in a staging environment before production. If the incident
                  happens outside that process, we roll back to the previous version immediately.
                </p>
                <p className="maint-case__action">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield" />
                  </svg>
                  Rollback from the staging environment in under 30 minutes.
                </p>
              </article>
              <article className="maint-case">
                <header className="maint-case__head">
                  <span className="maint-case__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-chart-line" />
                    </svg>
                  </span>
                  <p className="maint-case__tag">Case #3 · Performance drop</p>
                </header>
                <p className="maint-case__quote">
                  My site has become very slow in recent months and my Google rankings are dropping.
                </p>
                <p className="maint-case__body">
                  Typical causes: a bloated database (revisions, transients), unoptimized images, a poorly configured
                  cache, plugins that have piled up. What we do: a performance audit, database cleanup, WebP image
                  optimization, cache configuration (WP Rocket) and deactivation of unnecessary plugins.
                </p>
                <p className="maint-case__action">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                  +20 to +40 mobile PageSpeed points on average after our intervention.
                </p>
              </article>
              <article className="maint-case">
                <header className="maint-case__head">
                  <span className="maint-case__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-plug-circle-xmark" />
                    </svg>
                  </span>
                  <p className="maint-case__tag">Case #4 · Abandoned plugin</p>
                </header>
                <p className="maint-case__quote">
                  A plugin we’ve been using for 3 years is no longer updated. Is that risky?
                </p>
                <p className="maint-case__body">
                  A plugin with no update in over 12 months is a potential security hole. What we do: identify the
                  plugin, find a maintained alternative with equivalent features, migrate the data, then deactivate and
                  remove the old plugin. No feature lost.
                </p>
                <p className="maint-case__action">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrows-rotate" />
                  </svg>
                  Migration between equivalent plugins with no downtime.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ MAINTENANCE TOOL STACK ============ */}
        <section className="maint-stack">
          <div className="container">
            <header className="maint-stack__head">
              <h2 className="maint-stack__title">The tools we use to maintain your site</h2>
              <p className="maint-stack__intro">
                Serious WordPress maintenance relies on proven tools. Here is the stack we use on every site under
                contract with us.
              </p>
            </header>
            <div className="maint-stack__grid">
              <article className="maint-stack__card">
                <span className="maint-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="maint-stack__name">Security</h3>
                <ul className="maint-stack__list">
                  <li>Wordfence</li>
                  <li>Cloudflare (firewall, CDN)</li>
                  <li>Admin hardening (2FA)</li>
                  <li>Limit Login Attempts</li>
                  <li>Regular malware scans</li>
                </ul>
              </article>
              <article className="maint-stack__card">
                <span className="maint-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-cloud-arrow-up" />
                  </svg>
                </span>
                <h3 className="maint-stack__name">Backups</h3>
                <ul className="maint-stack__list">
                  <li>UpdraftPlus</li>
                  <li>Off-site storage with PlanetHoster</li>
                  <li>30 / 60 / 90-day retention</li>
                  <li>Automatic integrity checks</li>
                  <li>Tested restore procedure</li>
                </ul>
              </article>
              <article className="maint-stack__card">
                <span className="maint-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-gauge-high" />
                  </svg>
                </span>
                <h3 className="maint-stack__name">Monitoring</h3>
                <ul className="maint-stack__list">
                  <li>Pingdom uptime monitoring</li>
                  <li>PageSpeed Insights tracking</li>
                  <li>Google Search Console</li>
                  <li>Email alerts</li>
                  <li>Automatic monthly report</li>
                </ul>
              </article>
              <article className="maint-stack__card">
                <span className="maint-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-arrows-rotate" />
                  </svg>
                </span>
                <h3 className="maint-stack__name">Updates</h3>
                <ul className="maint-stack__list">
                  <li>Regular manual monitoring</li>
                  <li>Staging environment</li>
                  <li>Automated tests</li>
                  <li>Manual sign-off on critical points</li>
                  <li>Rollback plan if anything fails</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ TAKING OVER AN EXISTING SITE ============ */}
        <section className="maint-take">
          <div className="container">
            <header className="maint-take__head">
              <span className="maint-take__eyebrow">Didn’t build your site with us?</span>
              <h2 className="maint-take__title">We take over any WordPress site for maintenance</h2>
              <p className="maint-take__intro">
                Whether your site was built by another agency, a freelancer or yourself, with any theme (Avada, Divi,
                Elementor, custom…) and any host (o2switch, OVH, WP Engine, other…):{' '}
                <strong>we adapt to what’s already there</strong>. Here is how we bring your site into our
                maintenance.
              </p>
            </header>
            <div className="maint-take__grid">
              <article className="maint-take__step">
                <span className="maint-take__num">01</span>
                <h3 className="maint-take__name">Free audit (48 hrs)</h3>
                <p className="maint-take__text">
                  A full analysis of the existing site: WP/PHP versions, plugins, security, performance, backups in
                  place, weak spots identified. The report is handed over to you directly.
                </p>
              </article>
              <article className="maint-take__step">
                <span className="maint-take__num">02</span>
                <h3 className="maint-take__name">Upgrade plan</h3>
                <p className="maint-take__text">
                  If the site needs fixes before entering maintenance (a blocked update, a vulnerability, an outdated
                  plugin…), we quote the work separately. Otherwise, we move straight on.
                </p>
              </article>
              <article className="maint-take__step">
                <span className="maint-take__num">03</span>
                <h3 className="maint-take__name">Onboarding (1 week)</h3>
                <p className="maint-take__text">
                  We set up our stack (UpdraftPlus backups, Wordfence monitoring, staging environment), configure
                  access and share Notion documentation with you.
                </p>
              </article>
              <article className="maint-take__step">
                <span className="maint-take__num">04</span>
                <h3 className="maint-take__name">Plan kickoff</h3>
                <p className="maint-take__text">
                  Your site is officially under a Kameo maintenance contract. The first round of updates, tested in
                  staging, happens the following week. First monthly report at day 30.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ TEAM ============ */}
        <section className="maint-team">
          <div className="container">
            <header className="maint-team__head">
              <span className="maint-team__eyebrow">The team that maintains your site</span>
              <h2 className="maint-team__title">A team you can reach, and that takes responsibility</h2>
              <p className="maint-team__intro">
                No subcontracting, no chatbot. Kameo is a team of 6, and the two partners, Benjamin Dayan and Louison
                Boutet, remain your contacts: you reach them by email or WhatsApp.
              </p>
            </header>
            <div className="maint-team__grid">
              <article className="maint-team__card">
                <div className="maint-team__avatar">
                  <img
                    src="/images/benjamin.webp"
                    alt="Benjamin Dayan, founder of Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="maint-team__name">Benjamin Dayan</h3>
                <p className="maint-team__role">Founder · Strategy &amp; client relations</p>
                <p className="maint-team__bio">
                  Leads your site’s onboarding, the regular review calls and how the contract evolves. Reachable
                  directly for any contractual or strategic question.
                </p>
              </article>
              <article className="maint-team__card">
                <div className="maint-team__avatar">
                  <img
                    src="/images/Aysha.webp"
                    alt="Aysha, art director at Kameo, WordPress agency in Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="maint-team__name">Aysha</h3>
                <p className="maint-team__role">Art director</p>
                <p className="maint-team__bio">
                  Handles design changes to your site within the monthly improvement hours: a new page, a redesigned
                  module, new graphic elements.
                </p>
              </article>
              <article className="maint-team__card">
                <div className="maint-team__avatar">
                  <img
                    src="/images/Louison.webp"
                    alt="Louison Boutet, managing director of Kameo"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="maint-team__name">Louison Boutet</h3>
                <p className="maint-team__role">Managing director · WordPress project manager</p>
                <p className="maint-team__bio">
                  Handles staging updates, technical interventions, code changes and security emergencies. He’s the
                  one you contact about a bug or an outage.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ CRITICAL PLUGINS ============ */}
        <section className="maint-plugins">
          <div className="container">
            <header className="maint-plugins__head">
              <span className="maint-plugins__eyebrow">What we check every month</span>
              <h2 className="maint-plugins__title">10 critical WordPress plugins to watch, and why</h2>
              <p className="maint-plugins__intro">
                An average WordPress site runs 20 to 35 active plugins. They don’t all need the same level of
                attention. Here are the plugin families we systematically watch in our maintenance plans, because they
                cause 90% of incidents.
              </p>
            </header>
            <div className="maint-plugins__grid">
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Security plugins</h3>
                <p className="maint-plugin-card__ex">Wordfence, Sucuri, iThemes Security</p>
                <p className="maint-plugin-card__why">
                  They detect malware, brute-force attacks and changes to core files. But they also trigger false
                  positives that can block legitimate visitors. We review the rules, IP blacklists and weekly reports.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">WooCommerce &amp; extensions</h3>
                <p className="maint-plugin-card__ex">WooCommerce, WC Stripe, WC Subscriptions, Mollie</p>
                <p className="maint-plugin-card__why">
                  A poorly validated update can break checkout, and with it your revenue. We systematically test every
                  WooCommerce update in a staging environment before production.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Cache &amp; performance</h3>
                <p className="maint-plugin-card__ex">WP Rocket, LiteSpeed Cache, W3 Total Cache</p>
                <p className="maint-plugin-card__why">
                  A bad configuration means broken pages, stale content and CSS that doesn’t load. We clear caches after
                  every update and monitor Core Web Vitals (LCP, INP, CLS) with PageSpeed Insights.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">SEO</h3>
                <p className="maint-plugin-card__ex">Yoast SEO, Rank Math, SEOPress</p>
                <p className="maint-plugin-card__why">
                  A bad update can break the sitemap, meta titles or Schema.org markup. We check indexing in Google
                  Search Console and the sitemap.xml files every week.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Forms &amp; lead gen</h3>
                <p className="maint-plugin-card__ex">Gravity Forms, WPForms, Contact Form 7, Fluent Forms</p>
                <p className="maint-plugin-card__why">
                  A broken form means leads lost without anyone noticing. We send a monthly test through every form to
                  confirm notifications arrive and data reaches the CRM.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Page builders</h3>
                <p className="maint-plugin-card__ex">Elementor, Divi, Beaver Builder, Bricks</p>
                <p className="maint-plugin-card__why">
                  A major update can break the layout of entire pages. We deploy to staging first, check the key pages
                  (home, services, contact, cart), and only then push to production.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Backups</h3>
                <p className="maint-plugin-card__ex">UpdraftPlus, BackWPup, Duplicator</p>
                <p className="maint-plugin-card__why">
                  A backup that hasn’t run for 3 weeks is a disaster waiting to happen. We check that backups actually
                  reach the external storage (PlanetHoster) and run a restore test every quarter.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Custom fields &amp; templates</h3>
                <p className="maint-plugin-card__ex">ACF, Meta Box, Pods, Toolset</p>
                <p className="maint-plugin-card__why">
                  These plugins often power the site’s custom content. A poorly planned update can break entire
                  templates. We keep the Pro version up to date and watch for PHP notices.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Multilingual</h3>
                <p className="maint-plugin-card__ex">WPML, Polylang, TranslatePress</p>
                <p className="maint-plugin-card__why">
                  An update can desynchronize translations or break hreflang. Critical for international SEO. We
                  systematically check translated URLs and hreflang tags with Screaming Frog.
                </p>
              </article>
              <article className="maint-plugin-card">
                <h3 className="maint-plugin-card__name">Analytics &amp; tracking</h3>
                <p className="maint-plugin-card__ex">GA4, GTM, Matomo, Meta Pixel</p>
                <p className="maint-plugin-card__why">
                  A bad configuration means inaccurate data that skews decisions. We validate critical events (forms,
                  add-to-cart, purchases) with Tag Assistant every month.
                </p>
              </article>
            </div>
            <p className="maint-plugins__verdict">
              Our rule: <strong>no plugin update is ever applied directly to production</strong>. Everything goes
              through a staging environment at PlanetHoster: we test, then we deploy. That is what explains our{' '}
              <strong>0 sites hacked since 2023</strong> record and zero major regressions on sites under Kameo
              maintenance.
            </p>
          </div>
        </section>
        <section className="maint-bridge" style={{ padding: '40px 0 60px', background: '#fff' }}>
          <div className="container" style={{ maxWidth: '880px' }}>
            <p
              className="maint-bridge__p"
              style={{
                marginTop: '32px',
                paddingTop: '28px',
                borderTop: '1px solid rgba(15,17,21,.08)',
                fontSize: '15px',
                color: 'rgba(15,17,21,.7)',
                lineHeight: '1.65',
              }}
            >
              Don’t have a WordPress site yet and want it properly maintained from launch day? See our{' '}
              <Link href="/en/wordpress-website-design/" style={{ color: '#E14B89', fontWeight: '600' }}>
                WordPress website design
              </Link>{' '}
              offer and the sites we’ve already delivered in our{' '}
              <Link href="/en/portfolio/wordpress/" style={{ color: '#E14B89', fontWeight: '600' }}>
                WordPress portfolio
              </Link>
              . If your site exists but is showing its age, our{' '}
              <Link href="/en/wordpress-redesign/" style={{ color: '#E14B89', fontWeight: '600' }}>
                WordPress redesign without losing SEO
              </Link>{' '}
              may be a better starting point before maintenance. All these services follow the approach of our{' '}
              <Link href="/en/wordpress-agency-paris/" style={{ color: '#E14B89', fontWeight: '600' }}>
                WordPress agency in Paris
              </Link>
              .{' '}
            </p>
          </div>
        </section>
        {/* ============ MAINTENANCE FAQ ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Frequently asked questions about WordPress maintenance
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How much does WordPress website maintenance cost?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    We offer three monthly plans with no commitment:{' '}
                    <strong>Essentiel at €79 excl. VAT per month</strong> (updates, backups, security and support),{' '}
                    <strong>Pro at €149 excl. VAT per month</strong> (plus 1 hour of development per month) and{' '}
                    <strong>Premium at €299 excl. VAT per month</strong> (plus monthly SEO monitoring). You can cancel
                    at the end of any month, with 15 days’ notice.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  My WordPress site works fine. Why pay for maintenance?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    “Works fine” is a temporary state. Without regular maintenance, your WordPress site builds up
                    invisible technical debt: outdated plugins, a bloated database, unpatched security holes, Core Web
                    Vitals slowly slipping. The risk only becomes visible when <strong>the incident happens</strong> (a
                    hack, an update that breaks everything, performance that collapses), and by then it costs 5 to 10
                    times more to fix in an emergency than to prevent. Maintenance is your website’s life insurance.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you take over WordPress sites you didn’t build?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Yes, they actually make up a large share of our maintenance contracts. Whether your site was built
                    by another agency, a freelancer or yourself, on any theme (Avada, Divi, Elementor, custom…) with
                    any host: <strong>we adapt to what’s already there</strong>. First step: a free audit within 48
                    hours to understand the state of the site and identify any fixes needed before it enters
                    maintenance.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens if my site goes down outside business hours?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Our uptime monitoring (Pingdom) detects the outage immediately and alerts us. Our{' '}
                    <strong>contractual SLA is 24 business hours</strong> on every plan. In practice, we often step in
                    faster on critical outages, but that is the maximum contractual commitment. For business-critical
                    sites that need 24/7 responsiveness outside business hours, the Premium plan offers a priority
                    channel with an emergency procedure.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do unused development hours roll over?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    The included hours (<strong>1 hour per month on the Pro and Premium plans</strong>){' '}
                    <strong>roll over to the following month only</strong> (no further). This lets you spread them over
                    2 months if you need to save up for a larger change. Beyond the included quota, extra hours are
                    billed at an hourly rate that <strong>decreases with the plan</strong> (€85 excl. VAT/hour on
                    Essentiel, €75 excl. VAT/hour on Pro, €65 excl. VAT/hour on Premium).
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What happens if I cancel the contract?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    You can cancel at the end of any month with <strong>15 days’ notice</strong>. No penalty. When you
                    leave, we hand over a complete, fresh backup of your site, a transfer procedure to your new
                    provider (or to you), and full access to every tool we set up (monitoring, off-site backups). We
                    believe you should stay because you’re satisfied, not because you’re stuck.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do I need to host my site with you to sign up?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    There are two options. <strong>Recommended option, Kameo hosting</strong> through our{' '}
                    <strong>PlanetHoster</strong> partnership: you get every feature of the plan (dedicated staging,
                    controlled off-site backups, fine-grained monitoring, priority infrastructure support if a server
                    incident occurs). <strong>Alternative option, you stay with your current host</strong> (o2switch,
                    OVH, WP Engine, Hostinger…): maintenance is still possible, but some server-related features
                    (automated staging, in-depth performance checks, infrastructure intervention during an outage) will
                    be limited or unavailable, since the environment isn’t under our control. We agree on the right
                    scenario for your needs together during the brief.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long do you keep backups?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Daily off-site backups (outside your host, stored with PlanetHoster).{' '}
                    <strong>30 days on Essentiel</strong>, <strong>60 days on Pro</strong>,{' '}
                    <strong>90 days on Premium</strong>. An automatic integrity check runs every week to make sure
                    backups can be restored. When the contract ends, we hand over the latest complete backup.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do you handle WooCommerce and e-commerce sites?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Yes, about 30% of the sites under contract with us are <strong>WooCommerce stores</strong>. Our
                    approach is the same, with a few specifics: updates tested in a staging environment with a full
                    purchase scenario (to make sure checkout still works), dedicated monitoring of the cart and
                    payment, and more frequent backups during peak sales periods (Black Friday, seasonal sales). The
                    Pro or Premium plan is usually recommended for a serious online store.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Do your plans include developing new features?{' '}
                  {CHEVRON}
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Within the <strong>included development hours</strong> (1 hour/month on the Pro and Premium
                    plans): yes, we build small features (a new form, a new section on a page, a third-party widget
                    integration, a UX tweak). For <strong>larger features</strong> (redesigning a section, CRM
                    integration, member area, multilingual): we quote the development separately, outside the plan.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* ============ FINAL CTA ============ */}
        <section className="maint-cta">
          <div className="maint-cta__container">
            <div className="maint-cta__box">
              <div className="maint-cta__wrap">
                <h2 className="maint-cta__title">Entrust your WordPress site to a team you can reach</h2>
                <p className="maint-cta__text">
                  A free audit to get started, a plan tailored to your site, a dedicated contact. Peace of mind from
                  the very first month. No commitment.
                </p>
                <div className="maint-cta__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="maint-cta__btn maint-cta__btn--primary"
                  >
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-calendar-check" />
                    </svg>
                    Schedule my free audit{' '}
                  </a>
                  <a href="#forfaits" className="maint-cta__btn maint-cta__btn--secondary">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-eye" />
                    </svg>
                    See the 3 plans again{' '}
                  </a>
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
