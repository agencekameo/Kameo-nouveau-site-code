import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';

const PATH = '/en/privacy-policy/';
const TITLE = 'Privacy Policy | Kameo';
const DESCRIPTION = '';
const CRUMBS = [{ name: 'Home', path: '/en/' }];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, noindex: true });

export default function PrivacyPolicyPage() {
  return (
    <>
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="legal-hero">
          <div className="container">
            <span className="legal-hero__badge">
              <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                <use href="/icons.svg#i-solid-shield-halved" />
              </svg>
              Last updated: December 15, 2026{' '}
            </span>
            <h1 className="legal-hero__title">Privacy Policy</h1>
            <p className="legal-hero__desc">
              Kameo places particular importance on protecting your personal data and is committed to handling it with
              the utmost confidentiality, in accordance with the <strong>GDPR</strong> (EU Regulation 2016/679) and the
              French Data Protection Act (loi Informatique et Libertés).
            </p>
            <p className="legal-hero__desc">
              This English version is a translation provided for convenience only. In case of any discrepancy, the{' '}
              <Link href="/politique-de-confidentialite/">French version</Link> is the reference version.
            </p>
          </div>
        </section>
        {/* ============ ONGLETS ============ */}
        <div className="container">
          <nav className="legal-tabs" aria-label="Legal documents">
            <Link href="/en/legal-notice/" className="legal-tabs__link">
              Legal Notice
            </Link>
            <Link href="/en/privacy-policy/" className="legal-tabs__link legal-tabs__link--active">
              Privacy Policy
            </Link>
          </nav>
        </div>
        {/* ============ CONTENU ============ */}
        <section className="legal">
          <div className="container legal__grid">
            {/* Table des matières */}
            <aside className="legal__toc" aria-label="Contents">
              <p className="legal__toc-title">Contents</p>
              <ol className="legal__toc-list">
                <li className="legal__toc-item">
                  <a href="#section-1" className="legal__toc-link">
                    1. Data controller
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-2" className="legal__toc-link">
                    2. Introduction
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-3" className="legal__toc-link">
                    3. Data collected
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-4" className="legal__toc-link">
                    4. Purposes of processing
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-5" className="legal__toc-link">
                    5. Recipients
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-6" className="legal__toc-link">
                    6. Transfers outside the EU
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-7" className="legal__toc-link">
                    7. Retention periods
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-8" className="legal__toc-link">
                    8. Your rights
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-9" className="legal__toc-link">
                    9. Cookies
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-10" className="legal__toc-link">
                    10. Data security
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-11" className="legal__toc-link">
                    11. Third-party links
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-12" className="legal__toc-link">
                    12. Minors
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-13" className="legal__toc-link">
                    13. Changes
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-14" className="legal__toc-link">
                    14. Contact &amp; DPO
                  </a>
                </li>
              </ol>
            </aside>
            {/* Contenu principal */}
            <div className="legal__content">
              {/* ,Section 1, */}
              <div className="legal__section" id="section-1">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    1
                  </span>
                  Identity of the data controller{' '}
                </h2>
                <div className="legal__card">
                  <p className="legal__p">
                    <strong>KAMEO</strong>
                    <br />
                    Société par Actions Simplifiée (SAS), a French simplified joint-stock company <br />
                    RCS (Trade and Companies Register): Paris 980 573 984 <br />
                    Registered office: 6 rue des Pâtures, 75016 Paris, France <br />
                    Phone: <a href="tel:+33662379985">+33 6 62 37 99 85</a>
                    <br />
                    Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    <br />
                    Publication manager: Mr. Benjamin DAYAN{' '}
                  </p>
                </div>
              </div>
              {/* ,Section 2, */}
              <div className="legal__section" id="section-2">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    2
                  </span>
                  Introduction{' '}
                </h2>
                <p className="legal__p">
                  The purpose of this privacy policy is to inform you about how Kameo collects, uses, shares and
                  protects your personal data, in accordance with the{' '}
                  <strong>General Data Protection Regulation (GDPR, EU Regulation 2016/679)</strong> and the French Data
                  Protection Act (loi Informatique et Libertés).
                </p>
                <p className="legal__p">
                  Kameo places particular importance on protecting your personal data and is committed to handling it
                  with the utmost confidentiality.
                </p>
              </div>
              {/* ,Section 3, */}
              <div className="legal__section" id="section-3">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    3
                  </span>
                  Personal data collected{' '}
                </h2>
                <h3 className="legal__h3">3.1 Through the contact form</h3>
                <p className="legal__p">When you use our contact form on agence-kameo.fr, we collect:</p>
                <ul className="legal__list">
                  <li>First and last name</li>
                  <li>Email address</li>
                  <li>
                    Phone number <em>(optional)</em>
                  </li>
                  <li>
                    Business / Company <em>(optional)</em>
                  </li>
                  <li>Message / Request</li>
                  <li>Any other information you choose to share with us</li>
                </ul>
                <h3 className="legal__h3">3.2 Data collected automatically</h3>
                <p className="legal__p">
                  When you browse our website, we automatically collect certain technical information:
                </p>
                <ul className="legal__list">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited and length of visit</li>
                  <li>Traffic source (referrer)</li>
                  <li>Approximate geolocation data</li>
                  <li>Cookie data (see the dedicated section)</li>
                </ul>
                <h3 className="legal__h3">3.3 Through our services</h3>
                <p className="legal__p">
                  When carrying out our services (web development, branding, advertising, social media), we may
                  collect:
                </p>
                <ul className="legal__list">
                  <li>Business information (industry, company size)</li>
                  <li>Content provided for the services (logos, texts, images, account credentials)</li>
                  <li>History of exchanges and communications</li>
                  <li>Contractual documents and invoices</li>
                </ul>
                <h3 className="legal__h3" id="test-ia" style={{ scrollMarginTop: '96px' }}>
                  3.4 Through the free ChatGPT visibility test
                </h3>
                <p className="legal__p">
                  On the “Visibilité IA” (AI visibility) pages, you can test, free of charge, where your website stands
                  in ChatGPT’s answers. We then record:
                </p>
                <ul className="legal__list">
                  <li>The keyword entered (what your customers search for) and your website address</li>
                  <li>
                    The test result: ChatGPT’s three answers to the question built from your keyword, your position and
                    the companies mentioned, and the technical mini-audit of your website, carried out by reading its
                    public pages (home page, robots.txt and llms.txt files, sitemap)
                  </li>
                  <li>The test page and the source of your visit (the ad’s utm parameters), with the date</li>
                  <li>Your email address, if you ask to receive the audit</li>
                </ul>
                <p className="legal__p">
                  This data is used to run the test and display its result to you (legal basis: performance of the
                  service you request). If you leave your email address, it is also used to send you the audit and to
                  contact you again about it (legal basis: legitimate interest). To stop being contacted, simply reply
                  “stop” to any of our emails.
                </p>
                <p className="legal__p">
                  Your IP address is used only to limit the number of requests per person: it stays in our server’s
                  memory, is never recorded and is erased no later than 24&nbsp;hours after your last request. OpenAI
                  (ChatGPT) receives only the question built from your keyword. Anthropic (Claude), which reads
                  ChatGPT’s answers to derive the ranking, receives only that question and those answers. Neither your
                  email address nor your website address is sent to them.
                </p>
                <p className="legal__p">
                  On these same pages, we also count the steps of the visitor journey, without cookies or identifiers:
                  arrival on the page, click on a button, display of prices, then, in the booking module, display of
                  the calendar, choice of a time slot and appointment booked. Each step records only its name, the
                  button clicked, the page, the source of the visit (utm parameters), the device type (phone or
                  computer, inferred from the screen width) and the time. Neither your IP address, nor what you type,
                  nor anything that could identify you. These figures are used to measure the effectiveness of our ads
                  (legal basis: legitimate interest).
                </p>
              </div>
              {/* ,Section 4, */}
              <div className="legal__section" id="section-4">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    4
                  </span>
                  Purposes of data processing{' '}
                </h2>
                <div className="legal__services" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-envelope" />
                      </svg>{' '}
                      Contact management{' '}
                    </strong>
                    <ul>
                      <li>Responding to your requests</li>
                      <li>Getting back to you quickly</li>
                      <li>Offering suitable services</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '8px', fontWeight: '600' }}>
                      Legal basis: Legitimate interest / Consent
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 384 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-file-contract" />
                      </svg>{' '}
                      Performance of services{' '}
                    </strong>
                    <ul>
                      <li>Delivery of the services ordered</li>
                      <li>Project follow-up</li>
                      <li>Invoicing and accounting</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '8px', fontWeight: '600' }}>
                      Legal basis: Performance of the contract
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-chart-line" />
                      </svg>{' '}
                      Service improvement{' '}
                    </strong>
                    <ul>
                      <li>Traffic and behavior analysis</li>
                      <li>UX optimization</li>
                      <li>A/B testing</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '8px', fontWeight: '600' }}>
                      Legal basis: Legitimate interest
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 448 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-bell" />
                      </svg>{' '}
                      Marketing communications{' '}
                    </strong>
                    <ul>
                      <li>Sending newsletters</li>
                      <li>News and new services</li>
                      <li>Event invitations</li>
                      <li>Our ads on Facebook and Instagram shown to website visitors (advertising cookies)</li>
                      <li>Measuring the effectiveness of our Meta and ChatGPT ads (advertising cookies)</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '8px', fontWeight: '600' }}>
                      Legal basis: Consent
                    </p>
                  </div>
                </div>
                <p className="legal__p" style={{ marginTop: '16px' }}>
                  For legal obligations (accounting and tax record-keeping, responding to authorities), the legal basis
                  is <strong>compliance with a legal obligation</strong>.
                </p>
                <p className="legal__p">
                  You can unsubscribe from our marketing communications at any time by clicking the unsubscribe link in
                  each email or by contacting us directly.
                </p>
              </div>
              {/* ,Section 5, */}
              <div className="legal__section" id="section-5">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    5
                  </span>
                  Data recipients{' '}
                </h2>
                <h3 className="legal__h3">5.1 Technical service providers</h3>
                <ul className="legal__list">
                  <li>
                    <strong>Hosting provider:</strong> OmegaCloud (Rennes, France)
                  </li>
                  <li>
                    <strong>Audience measurement:</strong> Google Analytics (Google Ireland), taap.it and Microsoft
                    Clarity (Microsoft Ireland), only with your consent
                  </li>
                  <li>
                    <strong>Advertising:</strong> Meta Platforms Ireland (Meta pixel) and OpenAI (ChatGPT Ads
                    measurement pixel), loaded by Google Tag Manager (Google Ireland), only with your consent: measuring
                    our campaigns, and showing our ads on Facebook and Instagram to people who have visited our pages
                  </li>
                  <li>
                    <strong>Appointment booking:</strong> Calendly
                  </li>
                  <li>
                    <strong>Free ChatGPT visibility test:</strong> the hosting provider of our GEO tracking tool,
                    Cloudflare (routing and protection of exchanges with this tool), OpenAI and Anthropic for the
                    question and answers (see 3.4), and our email delivery provider for the audit
                  </li>
                  <li>
                    <strong>Review badge:</strong> La Fabrique du Net, whose servers receive your IP address when the
                    badge loads (no cookies)
                  </li>
                  <li>
                    <strong>Email marketing service:</strong> provider used to send newsletters
                  </li>
                  <li>
                    <strong>CRM:</strong> customer relationship management system
                  </li>
                </ul>
                <h3 className="legal__h3">5.2 Delivery of services</h3>
                <p className="legal__p">
                  Our services (design, development, copywriting, SEO, motion design) are carried out in-house by the
                  Kameo team, with no subcontracting to freelancers or other agencies: your data is not passed on to
                  production subcontractors.
                </p>
                <h3 className="legal__h3">5.3 Authorities</h3>
                <p className="legal__p">
                  Judicial, administrative or tax authorities, upon lawful request and within the limits of the law.
                </p>
                <div
                  className="legal__card"
                  style={{ borderColor: 'var(--c-accent-soft)', background: 'var(--c-accent-soft)' }}
                >
                  <p className="legal__p">
                    <svg
                      className="icon"
                      viewBox="0 0 512 512"
                      aria-hidden="true"
                      style={{ color: 'var(--c-accent)', marginRight: '8px' }}
                      focusable="false"
                    >
                      <use href="/icons.svg#i-solid-circle-check" />
                    </svg>
                    <strong>Our commitment:</strong> Kameo never sells, rents or transfers your personal data to third
                    parties for commercial purposes.
                  </p>
                </div>
              </div>
              {/* ,Section 6, */}
              <div className="legal__section" id="section-6">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    6
                  </span>
                  Data transfers outside the EU{' '}
                </h2>
                <p className="legal__p">
                  Some of our service providers may be located outside the European Union. In that case, we ensure
                  that:
                </p>
                <ul className="legal__list">
                  <li>The country benefits from an adequacy decision of the European Commission, or</li>
                  <li>Appropriate safeguards are in place (Standard Contractual Clauses, SCCs), or</li>
                  <li>The provider is certified under a recognized framework</li>
                </ul>
                <p className="legal__p">
                  You can obtain a copy of these safeguards by contacting us at{' '}
                  <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>.
                </p>
              </div>
              {/* ,Section 7, */}
              <div className="legal__section" id="section-7">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    7
                  </span>
                  Data retention periods{' '}
                </h2>
                <p className="legal__p">Your personal data is retained for the following periods:</p>
                <div className="legal__card">
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                    <thead>
                      <tr style={{ borderBottom: '1.5px solid var(--c-line)' }}>
                        <th
                          style={{
                            textAlign: 'left',
                            padding: '8px 12px 10px 0',
                            fontSize: '12px',
                            fontWeight: '700',
                            color: 'var(--c-ink)',
                            textTransform: 'uppercase',
                            letterSpacing: '.05em',
                          }}
                        >
                          Type of data
                        </th>
                        <th
                          style={{
                            textAlign: 'left',
                            padding: '8px 0 10px 12px',
                            fontSize: '12px',
                            fontWeight: '700',
                            color: 'var(--c-ink)',
                            textTransform: 'uppercase',
                            letterSpacing: '.05em',
                          }}
                        >
                          Retention period
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>
                          Contact requests (not converted)
                        </td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>
                          3 years from the last contact
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>
                          Client data (performance of the contract)
                        </td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>
                          Term of the contract + 5 years
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Billing data</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>
                          10 years (tax obligations)
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Cookies</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>
                          13 months maximum
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>
                          Marketing data (newsletters)
                        </td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>
                          Until consent is withdrawn + 3 years
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Free visibility test, without email address</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>6 months</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Free visibility test, with email address (audit requested)</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>3 years from the test</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Journey steps counted without cookies (“Visibilité IA” pages)</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>13 months</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--c-line)' }}>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>IP address (request limit for the free test)</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>24 hours at most, in memory, never recorded</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '9px 12px 9px 0', color: 'var(--c-muted)' }}>Connection logs</td>
                        <td style={{ padding: '9px 0 9px 12px', color: 'var(--c-ink)', fontWeight: '500' }}>12 months</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="legal__p" style={{ marginTop: '14px' }}>
                  At the end of these periods, your data is <strong>deleted or anonymized</strong>, unless a longer
                  retention period is required by law.
                </p>
              </div>
              {/* ,Section 8, */}
              <div className="legal__section" id="section-8">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    8
                  </span>
                  Your rights{' '}
                </h2>
                <p className="legal__p">
                  Under the GDPR and the French Data Protection Act (loi Informatique et Libertés), you have the
                  following rights:
                </p>
                <div className="legal__services" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '24px' }}>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 576 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-eye" />
                      </svg>
                      Right of access
                    </strong>
                    <ul>
                      <li>Obtain a copy of the personal data we hold about you</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-pen" />
                      </svg>
                      Right to rectification
                    </strong>
                    <ul>
                      <li>Correct inaccurate or incomplete data</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 448 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-trash" />
                      </svg>
                      Right to erasure
                    </strong>
                    <ul>
                      <li>Request the deletion of your data in certain cases (“right to be forgotten”)</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 320 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-pause" />
                      </svg>
                      Right to restriction
                    </strong>
                    <ul>
                      <li>Request the restriction of processing in certain situations</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-download" />
                      </svg>
                      Right to data portability
                    </strong>
                    <ul>
                      <li>Receive your data in a structured, commonly used format</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-hand" />
                      </svg>
                      Right to object
                    </strong>
                    <ul>
                      <li>Object to the processing of your data, in particular for marketing purposes</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 512 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-rotate-left" />
                      </svg>
                      Withdrawal of consent
                    </strong>
                    <ul>
                      <li>Withdraw your consent at any time when processing is based on it</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>
                      <svg
                        className="icon"
                        viewBox="0 0 640 512"
                        aria-hidden="true"
                        style={{ marginRight: '6px', color: 'var(--c-accent)', fontSize: '11px' }}
                        focusable="false"
                      >
                        <use href="/icons.svg#i-solid-user-clock" />
                      </svg>
                      Post-mortem instructions
                    </strong>
                    <ul>
                      <li>Set out your wishes regarding your data after your death</li>
                    </ul>
                  </div>
                </div>
                <h3 className="legal__h3">How to exercise your rights</h3>
                <div className="legal__card">
                  <p className="legal__p">To exercise any of these rights, contact us:</p>
                  <ul className="legal__list" style={{ marginBottom: '0' }}>
                    <li>
                      Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    </li>
                    <li>Mail: Kameo, 6 rue des Pâtures, 75016 Paris, France</li>
                    <li>
                      Phone: <a href="tel:+33662379985">+33 6 62 37 99 85</a>
                    </li>
                  </ul>
                </div>
                <p className="legal__p">
                  We undertake to respond within a maximum of <strong>one month</strong>. A copy of an identity document
                  may be requested to verify your identity.
                </p>
                <h3 className="legal__h3">Filing a complaint with the CNIL</h3>
                <p className="legal__p">
                  If you believe your rights have not been respected, you may file a complaint with the{' '}
                  <strong>French Data Protection Authority (Commission Nationale de l’Informatique et des Libertés, CNIL)</strong>:
                </p>
                <div className="legal__card">
                  <p className="legal__p">
                    Website:{' '}
                    <a href="https://www.cnil.fr" target="_blank" rel="noopener">
                      www.cnil.fr
                    </a>
                    <br />
                    Address: CNIL, 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07 <br />
                    Phone: 01 53 73 22 22{' '}
                  </p>
                </div>
              </div>
              {/* ,Section 9, */}
              <div className="legal__section" id="section-9">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    9
                  </span>
                  Cookies and similar technologies{' '}
                </h2>
                <h3 className="legal__h3">9.1 What is a cookie?</h3>
                <p className="legal__p">
                  A cookie is a small text file placed on your device (computer, smartphone, tablet) when you visit our
                  website. It allows your browser to be recognized on subsequent visits and improves your browsing
                  experience.
                </p>
                <h3 className="legal__h3">9.2 Types of cookies used</h3>
                <div className="legal__services" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: '8px' }}>
                  <div className="legal__service-card">
                    <strong>Strictly necessary cookies</strong>
                    <ul>
                      <li>Remembering your cookie choices (kameo_consent cookie, 6 months)</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-muted)', marginTop: '6px' }}>
                      Legal basis: Legitimate interest, cannot be disabled
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>Audience measurement</strong>
                    <ul>
                      <li>
                        Google Analytics: traffic, page views and browsing paths on the website (_ga and
                        _ga_FEZJYLD8L8 cookies, 13 months)
                      </li>
                      <li>taap.it: page views, clicks and browsing paths on the website</li>
                      <li>
                        Microsoft Clarity: heatmaps and session replays of the “Appel stratégique” (strategy call) and
                        “Visibilité IA” (AI visibility) pages (_clck and _clsk cookies)
                      </li>
                      <li>Set only after you give your consent</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '6px', fontWeight: '600' }}>
                      Legal basis: Consent
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>Advertising cookies</strong>
                    <ul>
                      <li>Meta pixel (Facebook, Instagram) and ChatGPT Ads measurement pixel (OpenAI) on our campaign pages</li>
                      <li>Loaded by Google Tag Manager, which is itself activated only after you give your consent</li>
                      <li>Measuring the effectiveness of our advertising</li>
                      <li>
                        Showing our ads on Facebook and Instagram to people who have visited our pages (retargeting): a
                        visit stays in our lists for at most 180&nbsp;days
                      </li>
                      <li>
                        Meta may also use this data to choose the ads it shows you, in accordance with its{' '}
                        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener">
                          privacy policy
                        </a>
                      </li>
                      <li>
                        OpenAI’s pixel links your visit to a click on our ad in ChatGPT, then records the click to our
                        calendar and the booking of an appointment (cookies __oppref, 30&nbsp;days, and __obref,
                         1&nbsp;year). OpenAI also processes this data on its own behalf, in particular to measure and
                        improve its services, in accordance with its{' '}
                        <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener">
                          privacy policy
                        </a>
                      </li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-accent)', marginTop: '6px', fontWeight: '600' }}>
                      Legal basis: Consent
                    </p>
                  </div>
                  <div className="legal__service-card">
                    <strong>Embedded third-party services</strong>
                    <ul>
                      <li>
                        Calendly: appointment booking module, which sets its own cookies (operation, security, audience
                        measurement) as soon as it loads: when you open the booking module or ask to display the
                        calendar, or earlier if you have accepted audience measurement and advertising cookies, so that
                        it displays without delay: as soon as you arrive on the home page (on desktop) and on the
                        “Appel stratégique” (strategy call) and “Visibilité IA” (AI visibility) pages, and on blog
                        articles as soon as you hover over a booking button. On the “Visibilité IA” pages, if you have
                        not accepted these cookies, the calendar at the bottom of the page loads only when you press
                        “Voir les créneaux” (See available slots)
                      </li>
                      <li>Google Maps: map showing the agency’s location, which sets its own cookies when it is displayed</li>
                      <li>
                        Previews of our work (“Appel stratégique” page): on desktop, the websites of our clients
                        DroneSpec and Paris SG News are displayed live from their own servers, which receive your IP
                        address and may set their functional cookies; any audience measurement cookies they use are set
                        only with your consent, given on those websites
                      </li>
                      <li>La Fabrique du Net: review badge in the footer, loaded from its servers, without cookies</li>
                    </ul>
                    <p style={{ fontSize: '12px', color: 'var(--c-muted)', marginTop: '6px' }}>
                      See the Calendly and Google policies
                    </p>
                  </div>
                </div>
                <p className="legal__p">
                  The free visibility test and the counting of journey steps on the “Visibilité IA” pages (see 3.4) set
                  no cookies and use no identifiers: they work the same way whether you accept or refuse cookies.
                </p>
                <p className="legal__p">
                  When you book an appointment, we attach to your booking in Calendly the page you book from, the page
                  where you arrived on the site and the origin of your visit: the site you came from (for example
                  “google” or “chatgpt.com”), or the parameters of the campaign that brought you. This origin is noted
                  when you arrive in your browser’s session storage (“kameo_origine”), without cookies or identifiers,
                  and is erased when you close the tab. It is used only to know how you found us.
                </p>
                <h3 className="legal__h3">9.3 Managing cookies</h3>
                <p className="legal__p">
                  You can accept or refuse the cookies that require your consent via the banner displayed on your first
                  visit, and change your choice at any time using the “Cookie settings” link at the bottom of every
                  page. Refusing does not prevent you from using the website. You can also manage cookies directly in
                  your browser:
                </p>
                <ul className="legal__list">
                  <li>
                    <strong>Chrome:</strong> Menu &gt; Settings &gt; Privacy and security &gt; Cookies
                  </li>
                  <li>
                    <strong>Firefox:</strong> Menu &gt; Options &gt; Privacy &amp; Security &gt; Cookies
                  </li>
                  <li>
                    <strong>Safari:</strong> Preferences &gt; Privacy &gt; Cookies and website data
                  </li>
                  <li>
                    <strong>Edge:</strong> Menu &gt; Settings &gt; Cookies and site permissions
                  </li>
                </ul>
                <p className="legal__p">Refusing certain cookies may limit the use of some features of the website.</p>
                <h3 className="legal__h3">9.4 Cookie retention period</h3>
                <p className="legal__p">
                  Cookies are kept for a maximum of <strong>13 months</strong> from when they are placed on your device.
                  Your choice (acceptance or refusal) is kept for <strong>6 months</strong>, after which you are asked
                  again.
                </p>
              </div>
              {/* ,Section 10, */}
              <div className="legal__section" id="section-10">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    10
                  </span>
                  Data security{' '}
                </h2>
                <p className="legal__p">
                  Kameo implements all appropriate technical and organizational measures to ensure the security and
                  confidentiality of your data:
                </p>
                <ul className="legal__list">
                  <li>
                    <strong>SSL/TLS encryption</strong>, securing communications between your browser and our website
                  </li>
                  <li>
                    <strong>Access control</strong>, access to data restricted to authorized persons
                  </li>
                  <li>
                    <strong>Pseudonymization and anonymization</strong>, where possible
                  </li>
                  <li>
                    <strong>Regular backups</strong>, protection against data loss
                  </li>
                  <li>
                    <strong>Security updates</strong>, systems and software updated regularly
                  </li>
                  <li>
                    <strong>Staff awareness</strong>, training in security best practices
                  </li>
                  <li>
                    <strong>Notification procedures</strong>, in the event of a data breach, notification of the CNIL
                    and of the individuals concerned within the legal timeframes
                  </li>
                </ul>
                <p className="legal__p">
                  Despite all the precautions taken, no system is completely infallible. In the event of a data breach
                  likely to result in a high risk to your rights and freedoms, we undertake to inform you as soon as
                  possible.
                </p>
              </div>
              {/* ,Section 11, */}
              <div className="legal__section" id="section-11">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    11
                  </span>
                  Links to third-party websites{' '}
                </h2>
                <p className="legal__p">
                  Our website may contain links to third-party websites (partners, clients, social networks). Kameo is
                  not responsible for the privacy practices of these websites. We encourage you to read their
                  respective privacy policies before sharing your data with them.
                </p>
              </div>
              {/* ,Section 12, */}
              <div className="legal__section" id="section-12">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    12
                  </span>
                  Minors{' '}
                </h2>
                <p className="legal__p">
                  Our services are not intended for persons under <strong>18 years of age</strong>. We do not knowingly
                  collect personal data about minors. If you believe a minor has provided us with personal data, please
                  contact us at <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a> so that we can
                  delete it.
                </p>
              </div>
              {/* ,Section 13, */}
              <div className="legal__section" id="section-13">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    13
                  </span>
                  Changes to this policy{' '}
                </h2>
                <p className="legal__p">
                  Kameo reserves the right to amend this privacy policy at any time. Any change will be published on
                  this page, with the date shown at the top of the document updated accordingly.
                </p>
                <p className="legal__p">
                  In the event of a substantial change, we will inform you by email or through a visible notice on the
                  website.
                </p>
                <p className="legal__p">
                  We encourage you to check this page regularly to stay informed about our data protection practices.
                </p>
              </div>
              {/* ,Section 14, */}
              <div className="legal__section" id="section-14">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    14
                  </span>
                  Contact &amp; Data Protection Officer{' '}
                </h2>
                <p className="legal__p">
                  For any question about this policy or the exercise of your rights, you can contact our data
                  protection officer:
                </p>
                <div className="legal__card">
                  <p className="legal__p">
                    <strong>Kameo, person in charge: Louison Boutet</strong>
                    <br />
                    Address: 6 rue des Pâtures, 75016 Paris <br />
                    Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    <br />
                    Phone: <a href="tel:+33614170624">06 14 17 06 24</a>
                  </p>
                </div>
                <p className="legal__p">
                  We undertake to respond as soon as possible and no later than <strong>one month</strong> from receipt
                  of your request.
                </p>
              </div>
            </div>
            {/* /.legal__content */}
          </div>
          {/* /.legal__grid */}
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, lang: 'en' }),
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
