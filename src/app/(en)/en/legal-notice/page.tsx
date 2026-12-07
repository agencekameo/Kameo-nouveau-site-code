import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';

const PATH = '/en/legal-notice/';
const TITLE = 'Legal Notice | Kameo';
const DESCRIPTION = '';
const CRUMBS = [{ name: 'Home', path: '/en/' }];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, noindex: true });

export default function LegalNoticePage() {
  return (
    <>
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="legal-hero">
          <div className="container">
            <span className="legal-hero__badge">
              <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                <use href="/icons.svg#i-solid-file-lines" />
              </svg>
              Last updated: October 30, 2026{' '}
            </span>
            <h1 className="legal-hero__title">Legal Notice</h1>
            <p className="legal-hero__desc">
              In accordance with French Law No. 2004-575 of June 21, 2004 on confidence in the digital economy
              (L.C.E.N.), this legal notice governs the use of the <strong>agence-kameo.fr</strong> website and sets out
              the rights and obligations of its users.
            </p>
            <p className="legal-hero__desc">
              This English version is a translation provided for convenience only. In case of any discrepancy, the{' '}
              <Link href="/mentions-legales/">French version</Link> is the reference version.
            </p>
          </div>
        </section>
        {/* ============ ONGLETS ============ */}
        <div className="container">
          <nav className="legal-tabs" aria-label="Legal documents">
            <Link href="/en/legal-notice/" className="legal-tabs__link legal-tabs__link--active">
              Legal Notice
            </Link>
            <Link href="/en/privacy-policy/" className="legal-tabs__link">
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
                    1. Legal information
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-2" className="legal__toc-link">
                    2. Purpose and acceptance
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-3" className="legal__toc-link">
                    3. Scope
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-4" className="legal__toc-link">
                    4. Access to the website
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-5" className="legal__toc-link">
                    5. Use of the website
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-6" className="legal__toc-link">
                    6. Services offered
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-7" className="legal__toc-link">
                    7. Prices and payment
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-8" className="legal__toc-link">
                    8. Right of withdrawal
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-9" className="legal__toc-link">
                    9. Cancellation and changes
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-10" className="legal__toc-link">
                    10. Client obligations
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-11" className="legal__toc-link">
                    11. Kameo’s obligations
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-12" className="legal__toc-link">
                    12. Intellectual property
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-13" className="legal__toc-link">
                    13. Warranties and liability
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-14" className="legal__toc-link">
                    14. Personal data
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-15" className="legal__toc-link">
                    15. Cookies
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-16" className="legal__toc-link">
                    16. Hyperlinks
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-17" className="legal__toc-link">
                    17. Complaints and disputes
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-18" className="legal__toc-link">
                    18. Severability
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-19" className="legal__toc-link">
                    19. Language
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-20" className="legal__toc-link">
                    20. No waiver
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-21" className="legal__toc-link">
                    21. Confidentiality
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-22" className="legal__toc-link">
                    22. Client references
                  </a>
                </li>
                <li className="legal__toc-item">
                  <a href="#section-23" className="legal__toc-link">
                    23. Contact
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
                  Legal information{' '}
                </h2>
                <h3 className="legal__h3">1.1 Website publisher</h3>
                <div className="legal__card">
                  <p className="legal__p">
                    <strong>KAMEO</strong>
                    <br />
                    Société par Actions Simplifiée (SAS), a French simplified joint-stock company <br />
                    RCS (Trade and Companies Register): Paris 980 573 984 <br />
                    Share capital: €1,000 <br />
                    APE/NAF code: 6201Z, Computer programming <br />
                    Registered office: 6 rue des Pâtures, 75016 Paris, France <br />
                    Phone: <a href="tel:+33662379985">+33 6 62 37 99 85</a>
                    <br />
                    Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    <br />
                    Publication manager: Mr. Benjamin DAYAN <br />
                    EU VAT number: FR54980573984{' '}
                  </p>
                </div>
                <h3 className="legal__h3">1.2 Hosting</h3>
                <div className="legal__card">
                  <p className="legal__p">
                    <strong>OmegaCloud</strong>
                    <br />
                    127 avenue Aristide Briand, 35000 Rennes, France <br />
                    Website:{' '}
                    <a href="https://omega-cloud.fr" target="_blank" rel="noopener">
                      omega-cloud.fr
                    </a>
                  </p>
                </div>
                <h3 className="legal__h3">1.3 Publication director</h3>
                <p className="legal__p">
                  Mr. Benjamin DAYAN, <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                </p>
              </div>
              {/* ,Section 2, */}
              <div className="legal__section" id="section-2">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    2
                  </span>
                  Purpose and acceptance{' '}
                </h2>
                <p className="legal__p">
                  This legal notice sets out the terms and conditions of use of the agence-kameo.fr website (hereinafter
                  the “Website”), as well as the rights and obligations of the parties.
                </p>
                <p className="legal__p">The Website is published by KAMEO, a digital agency specializing in:</p>
                <ul className="legal__list">
                  <li>Website design (showcase websites, e-commerce, web applications)</li>
                  <li>Custom web development</li>
                  <li>Branding and visual identity</li>
                  <li>Advertising campaign management (Meta Ads, Google Ads)</li>
                  <li>Social media management</li>
                  <li>Google Business Profile optimization</li>
                </ul>
              </div>
              {/* ,Section 3, */}
              <div className="legal__section" id="section-3">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    3
                  </span>
                  Scope{' '}
                </h2>
                <p className="legal__p">
                  This legal notice applies to every user of the Website (hereinafter the “User”), without restriction
                  or reservation. Accessing and using the Website implies unreserved acceptance of these terms.
                </p>
                <p className="legal__p">
                  KAMEO reserves the right to amend this legal notice at any time. The applicable terms are those in
                  force at the time of use. In the event of a substantial change, users will be informed via the Website
                  or by email.
                </p>
              </div>
              {/* ,Section 4, */}
              <div className="legal__section" id="section-4">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    4
                  </span>
                  Access to the website{' '}
                </h2>
                <h3 className="legal__h3">4.1 Terms of access</h3>
                <p className="legal__p">
                  The Website is accessible free of charge to any User with Internet access. All access costs
                  (hardware, software, connection, etc.) are borne by the User, who acknowledges having the necessary
                  skills and means.
                </p>
                <h3 className="legal__h3">4.2 Website availability</h3>
                <p className="legal__p">The Website is accessible 24/7, except in the event of:</p>
                <ul className="legal__list">
                  <li>Force majeure</li>
                  <li>Events beyond KAMEO’s control</li>
                  <li>Scheduled or emergency maintenance</li>
                </ul>
                <p className="legal__p">
                  KAMEO cannot be held liable for any damage resulting from the temporary or total unavailability of
                  the Website. Interruptions for maintenance are announced whenever possible.
                </p>
                <h3 className="legal__h3">4.3 Changes to the Website</h3>
                <p className="legal__p">
                  KAMEO reserves the right to develop, modify or suspend the Website without notice, for maintenance
                  purposes or for any other reason deemed necessary.
                </p>
              </div>
              {/* ,Section 5, */}
              <div className="legal__section" id="section-5">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    5
                  </span>
                  Use of the website{' '}
                </h2>
                <h3 className="legal__h3">5.1 General obligations</h3>
                <p className="legal__p">The User agrees to:</p>
                <ul className="legal__list">
                  <li>Use the Website in accordance with its purpose</li>
                  <li>Not disrupt or attempt to disrupt its proper operation</li>
                  <li>Not impersonate any other person or entity</li>
                  <li>Not collect information about other Users</li>
                  <li>Not use the Website for illegal or unauthorized purposes</li>
                  <li>Respect the intellectual property rights of KAMEO and third parties</li>
                </ul>
                <h3 className="legal__h3">5.2 Prohibited content</h3>
                <p className="legal__p">
                  It is strictly forbidden to publish or transmit via the Website any content that is illegal, harmful,
                  threatening, abusive, harassing, defamatory, pornographic or discriminatory (on grounds of race,
                  religion, sex, sexual orientation, etc.), that infringes intellectual property rights, that contains
                  viruses or malicious code, or that constitutes unauthorized spam.
                </p>
                <p className="legal__p">
                  KAMEO reserves the right to remove any content that breaches these terms or applicable law, without
                  notice or compensation.
                </p>
              </div>
              {/* ,Section 6, */}
              <div className="legal__section" id="section-6">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    6
                  </span>
                  Services offered{' '}
                </h2>
                <h3 className="legal__h3">6.1 Overview of services</h3>
                <div className="legal__services">
                  <div className="legal__service-card">
                    <strong>Web Development</strong>
                    <ul>
                      <li>Showcase &amp; e-commerce websites</li>
                      <li>Custom web applications</li>
                      <li>Dashboards &amp; admin interfaces</li>
                      <li>Maintenance and upgrades</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>Branding &amp; Identity</strong>
                    <ul>
                      <li>Logo design</li>
                      <li>Complete brand guidelines</li>
                      <li>Visual asset design</li>
                      <li>Visual identity redesign</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>Digital Advertising</strong>
                    <ul>
                      <li>Meta Ads &amp; Google Ads campaigns</li>
                      <li>Ad creative design</li>
                      <li>Optimized landing pages</li>
                      <li>Tracking &amp; performance analysis</li>
                    </ul>
                  </div>
                  <div className="legal__service-card">
                    <strong>Social Media &amp; Local</strong>
                    <ul>
                      <li>Social media account management</li>
                      <li>Content creation</li>
                      <li>Google Business Profile optimization</li>
                      <li>Strategy &amp; editorial calendar</li>
                    </ul>
                  </div>
                </div>
                <h3 className="legal__h3">6.2 Pre-contractual information</h3>
                <p className="legal__p">
                  The essential characteristics of the services are clearly presented on the Website. Every engagement
                  is preceded by a detailed quote specifying the nature and scope of the services, the total price
                  incl. VAT, the timeline, the payment terms and the cancellation terms.
                </p>
                <h3 className="legal__h3">6.3 Ordering process</h3>
                <ol className="legal__steps">
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      1
                    </span>
                    <div>
                      <strong>Initial contact</strong>, Form, email or phone
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      2
                    </span>
                    <div>
                      <strong>Brief &amp; needs analysis</strong>, Discussion to understand the project and its goals
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      3
                    </span>
                    <div>
                      <strong>Custom quote</strong>, Prepared by KAMEO
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      4
                    </span>
                    <div>
                      <strong>Approval</strong>, Quote signed by the client (“bon pour accord”)
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      5
                    </span>
                    <div>
                      <strong>Deposit</strong>, Payment of 30 to 50% of the total amount
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      6
                    </span>
                    <div>
                      <strong>Production</strong>, According to the approved specifications
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      7
                    </span>
                    <div>
                      <strong>Client review</strong>, Of the deliverables, with rounds of revisions included
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      8
                    </span>
                    <div>
                      <strong>Final delivery</strong>, Handover of source files and/or go-live
                    </div>
                  </li>
                  <li>
                    <span className="legal__step-num" aria-hidden="true">
                      9
                    </span>
                    <div>
                      <strong>Balance</strong>, Payment of the remaining amount
                    </div>
                  </li>
                </ol>
                <h3 className="legal__h3">6.4 Timelines</h3>
                <p className="legal__p">
                  Timelines are specified in each quote and run from receipt of the deposit and of all the materials
                  needed to carry out the work. They may be extended in the event of delays on the client’s side,
                  significant changes, or force majeure.
                </p>
              </div>
              {/* ,Section 7, */}
              <div className="legal__section" id="section-7">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    7
                  </span>
                  Prices and payment{' '}
                </h2>
                <h3 className="legal__h3">7.1 Prices</h3>
                <p className="legal__p">
                  Prices are stated in euros (€) incl. VAT. KAMEO reserves the right to change its rates at any time.
                  The applicable rates are those in force when the quote is approved. Quotes are valid for{' '}
                  <strong>30 days</strong> from their date of issue, unless otherwise stated.
                </p>
                <h3 className="legal__h3">7.2 Payment terms</h3>
                <p className="legal__p">Services are invoiced in installments:</p>
                <ul className="legal__list">
                  <li>
                    <strong>Deposit:</strong> 30 to 50% of the total amount upon signature of the quote
                  </li>
                  <li>
                    <strong>Balance:</strong> payable upon delivery or according to the milestones defined in the quote
                  </li>
                </ul>
                <p className="legal__p">
                  Accepted payment methods: bank transfer, credit card, check (French companies only), PayPal.
                </p>
                <h3 className="legal__h3">7.3 Late payment</h3>
                <p className="legal__p">
                  In accordance with Article L. 441-10 of the French Commercial Code (Code de commerce), late payment
                  penalties calculated at three times the legal interest rate are due in the event of late payment. A
                  fixed indemnity of <strong>€40</strong> for collection costs will also be due (Art. D. 441-5).
                </p>
                <p className="legal__p">
                  Total or partial non-payment results in the suspension of all ongoing services, all sums owed becoming
                  immediately due, and the right for KAMEO to refuse any new order.
                </p>
                <h3 className="legal__h3">7.4 Invoices</h3>
                <p className="legal__p">
                  Invoices are sent by email in PDF format and retained in accordance with the legislation in force.
                </p>
              </div>
              {/* ,Section 8, */}
              <div className="legal__section" id="section-8">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    8
                  </span>
                  Right of withdrawal{' '}
                </h2>
                <h3 className="legal__h3">8.1 Provision of services</h3>
                <p className="legal__p">
                  In accordance with Article L. 221-28 of the French Consumer Code (Code de la consommation), the right
                  of withdrawal cannot be exercised for services fully performed before the end of the withdrawal
                  period, the performance of which began with the consumer’s express consent.
                </p>
                <p className="legal__p">
                  By approving a quote and paying a deposit, the client expressly agrees that performance begins
                  immediately and waives their right of withdrawal.
                </p>
                <h3 className="legal__h3">8.2 Business clients</h3>
                <p className="legal__p">
                  The right of withdrawal provided for by the French Consumer Code does not apply to business clients
                  (B2B).
                </p>
              </div>
              {/* ,Section 9, */}
              <div className="legal__section" id="section-9">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    9
                  </span>
                  Cancellation and changes{' '}
                </h2>
                <h3 className="legal__h3">9.1 Cancellation by the client</h3>
                <ul className="legal__list">
                  <li>
                    <strong>Before work begins:</strong> refund of the deposit paid, less 20% for administrative costs
                  </li>
                  <li>
                    <strong>After work has begun:</strong> the work carried out is invoiced based on the time spent, and
                    the deposit is retained
                  </li>
                </ul>
                <h3 className="legal__h3">9.2 Cancellation by KAMEO</h3>
                <p className="legal__p">
                  KAMEO may cancel an order in the event of force majeure, technical impossibility, abusive behavior by
                  the client, or failure to provide the necessary materials within a reasonable time. The deposit paid
                  is then refunded in full.
                </p>
                <h3 className="legal__h3">9.3 Changes during the project</h3>
                <p className="legal__p">
                  Any significant change to the initial specifications will be the subject of an amendment to the quote,
                  which may entail an additional cost and/or a postponement of the timeline. Minor changes are included
                  under the conditions specified in the quote (generally 2 to 3 rounds).
                </p>
              </div>
              {/* ,Section 10, */}
              <div className="legal__section" id="section-10">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    10
                  </span>
                  Client obligations{' '}
                </h2>
                <h3 className="legal__h3">10.1 Provision of materials</h3>
                <p className="legal__p">
                  The client agrees to provide, within the agreed timeframes, all content (texts, images, videos,
                  logos), access to the relevant platforms, information relating to the visual identity and any other
                  necessary material. The client warrants that they hold the necessary rights to the materials
                  provided.
                </p>
                <h3 className="legal__h3">10.2 Approval of deliverables</h3>
                <p className="legal__p">
                  The client agrees to review and approve the deliverables within the agreed timeframes. Failing any
                  feedback within <strong>15 days</strong>, the deliverables are deemed approved.
                </p>
                <h3 className="legal__h3">10.3 Collaboration</h3>
                <p className="legal__p">
                  The client agrees to collaborate in good faith with KAMEO and to respond to requests within a
                  reasonable time so that the service can be properly performed.
                </p>
              </div>
              {/* ,Section 11, */}
              <div className="legal__section" id="section-11">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    11
                  </span>
                  Kameo’s obligations{' '}
                </h2>
                <p className="legal__p">KAMEO agrees to:</p>
                <ul className="legal__list">
                  <li>Perform the services professionally and in accordance with industry best practices</li>
                  <li>Meet the agreed timelines, subject to the client providing the necessary materials</li>
                  <li>Keep the client informed of the project’s progress</li>
                  <li>Deliver work that complies with the approved specifications</li>
                  <li>Provide follow-up and support within the limits set out in the quote</li>
                </ul>
                <p className="legal__p">
                  KAMEO is bound by an <strong>obligation of means</strong> (best-efforts obligation) and not an
                  obligation of result, unless expressly stated otherwise in the quote.
                </p>
              </div>
              {/* ,Section 12, */}
              <div className="legal__section" id="section-12">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    12
                  </span>
                  Intellectual property{' '}
                </h2>
                <h3 className="legal__h3">12.1 Ownership of the Website</h3>
                <p className="legal__p">
                  The Website and each of its components (structure, graphics, texts, images, videos, logos, etc.) are
                  the exclusive property of KAMEO or its partners. Any reproduction, representation, modification or
                  publication without KAMEO’s prior written authorization is prohibited.
                </p>
                <h3 className="legal__h3">12.2 Rights to creations</h3>
                <p className="legal__p">
                  The transfer of intellectual property rights to websites, developments and graphic creations (logos,
                  brand guidelines, visuals) takes place upon <strong>payment in full of the final balance</strong>,
                  unless otherwise stipulated in the contract. Until such payment, KAMEO remains the owner of the
                  creations and may prevent their use.
                </p>
                <p className="legal__p">
                  KAMEO retains the right to use the creations produced in its portfolio, on its website and in its
                  commercial communications, unless the client requests otherwise in writing.
                </p>
                <h3 className="legal__h3">12.3 Third-party elements</h3>
                <p className="legal__p">
                  Certain elements used in the creations (fonts, photos, icons, plugins) may be subject to third-party
                  licenses. The client agrees to comply with these licenses.
                </p>
                <h3 className="legal__h3">12.4 Content provided by the client</h3>
                <p className="legal__p">
                  The client warrants that they hold all necessary rights to the content provided to KAMEO and
                  indemnifies KAMEO against any claim in this respect.
                </p>
              </div>
              {/* ,Section 13, */}
              <div className="legal__section" id="section-13">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    13
                  </span>
                  Warranties and liability{' '}
                </h2>
                <h3 className="legal__h3">13.1 Warranty of conformity</h3>
                <p className="legal__p">
                  KAMEO warrants that the services provided comply with the approved specifications. In the event of
                  non-conformity, the client must notify KAMEO in writing within <strong>15 days</strong> of delivery.
                  KAMEO then undertakes to correct the defects within a reasonable time.
                </p>
                <h3 className="legal__h3">13.2 Technical warranty (websites)</h3>
                <p className="legal__p">
                  KAMEO provides a warranty of proper technical operation for <strong>30 days</strong> after delivery
                  (bug fixes). This warranty does not cover:
                </p>
                <ul className="legal__list">
                  <li>Issues related to the hosting chosen by the client</li>
                  <li>Changes made by the client or a third party after delivery</li>
                  <li>Incompatibilities with plugins or extensions added after delivery</li>
                  <li>Changes in browsers and web technologies</li>
                </ul>
                <h3 className="legal__h3">13.3 Maintenance and support</h3>
                <p className="legal__p">
                  Unless otherwise stated in the contract, KAMEO does not provide ongoing maintenance after delivery.
                  Maintenance contracts may be taken out separately and are subject to a specific quote.
                </p>
                <h3 className="legal__h3">13.4 Limitation of liability</h3>
                <p className="legal__p">
                  KAMEO cannot be held liable for indirect damages (loss of revenue, loss of customers, commercial
                  loss), for issues related to content provided by the client, for decisions made by third-party
                  platforms (Google, Meta, etc.), or for failure to achieve performance targets, unless an express
                  commitment to results has been made.
                </p>
                <p className="legal__p">
                  In any event, KAMEO’s liability is limited to the{' '}
                  <strong>total amount actually received</strong> for the service concerned.
                </p>
                <h3 className="legal__h3">13.5 Force majeure</h3>
                <p className="legal__p">
                  KAMEO cannot be held liable in the event of force majeure: natural disasters, fire, flood, strikes,
                  power grid or telecommunications failures, acts of war, riots, government decisions, pandemics.
                </p>
              </div>
              {/* ,Section 14, */}
              <div className="legal__section" id="section-14">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    14
                  </span>
                  Personal data{' '}
                </h2>
                <p className="legal__p">
                  The collection and processing of personal data are governed by our{' '}
                  <Link href="/en/privacy-policy/">Privacy Policy</Link>.
                </p>
                <p className="legal__p">
                  By using the Website, the User consents to the collection and processing of their personal data in
                  accordance with this policy. The User has the right to access, rectify, erase and object to the
                  processing of their data, which they may exercise by contacting KAMEO at{' '}
                  <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>.
                </p>
              </div>
              {/* ,Section 15, */}
              <div className="legal__section" id="section-15">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    15
                  </span>
                  Cookies{' '}
                </h2>
                <p className="legal__p">
                  The Website uses cookies in accordance with our Privacy Policy. By continuing to browse, you accept
                  their use under the conditions described. You can manage your preferences at any time via the cookie
                  management banner on the Website.
                </p>
              </div>
              {/* ,Section 16, */}
              <div className="legal__section" id="section-16">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    16
                  </span>
                  Hyperlinks{' '}
                </h2>
                <p className="legal__p">
                  The Website may contain links to other websites. KAMEO has no control over these websites and accepts
                  no liability for their content, availability or privacy policies. The existence of these links does
                  not constitute an endorsement of the websites concerned.
                </p>
                <p className="legal__p">
                  Linking to the Website is permitted. However, KAMEO reserves the right to request the removal of a
                  link if the source website does not comply with applicable law.
                </p>
              </div>
              {/* ,Section 17, */}
              <div className="legal__section" id="section-17">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    17
                  </span>
                  Complaints and disputes{' '}
                </h2>
                <h3 className="legal__h3">17.1 Complaints</h3>
                <p className="legal__p">
                  Any complaint must be sent to KAMEO in writing. KAMEO undertakes to respond within{' '}
                  <strong>15 business days</strong>.
                </p>
                <div className="legal__card">
                  <p className="legal__p">
                    Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    <br />
                    Mail: Kameo, 6 rue des Pâtures, 75016 Paris, France{' '}
                  </p>
                </div>
                <h3 className="legal__h3">17.2 Governing law and jurisdiction</h3>
                <p className="legal__p">
                  This legal notice is governed by French law. In the event of a dispute, and failing an amicable
                  settlement, the dispute will be brought before the competent courts:
                </p>
                <ul className="legal__list">
                  <li>
                    <strong>Business clients:</strong> Commercial Court of Nanterre (Tribunal de Commerce de Nanterre),
                    which has exclusive jurisdiction, even in the event of multiple defendants or third-party warranty
                    claims
                  </li>
                  <li>
                    <strong>Consumer clients:</strong> the court of the consumer’s place of residence or of the place
                    where the harmful event occurred
                  </li>
                </ul>
              </div>
              {/* ,Sections courtes 18-23, */}
              <div className="legal__section" id="section-18">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    18
                  </span>
                  Severability
                </h2>
                <p className="legal__p">
                  If one or more provisions of this legal notice are held to be invalid or declared as such by a
                  competent court, the remaining provisions will retain their full force and effect.
                </p>
              </div>
              <div className="legal__section" id="section-19">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    19
                  </span>
                  Language
                </h2>
                <p className="legal__p">
                  This legal notice is written in French. If it is translated into one or more foreign languages, only
                  the French text shall prevail in the event of a dispute.
                </p>
              </div>
              <div className="legal__section" id="section-20">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    20
                  </span>
                  No waiver
                </h2>
                <p className="legal__p">
                  KAMEO’s failure to enforce any provision of these terms at any given time shall not be interpreted as
                  a waiver of its right to enforce that provision at a later date.
                </p>
              </div>
              <div className="legal__section" id="section-21">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    21
                  </span>
                  Confidentiality clause
                </h2>
                <p className="legal__p">
                  Each party undertakes to treat as confidential all information exchanged in the course of the
                  contractual relationship. This confidentiality obligation remains in force for the entire duration of
                  the relationship and for a period of <strong>5 years</strong> after it ends.
                </p>
              </div>
              <div className="legal__section" id="section-22">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    22
                  </span>
                  Client references
                </h2>
                <p className="legal__p">
                  Unless the client objects in writing, KAMEO reserves the right to mention the client’s name and logo
                  as a commercial reference on its website, in its sales brochures and on its social media. To object
                  to this use: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>.
                </p>
              </div>
              <div className="legal__section" id="section-23">
                <h2 className="legal__h2">
                  <span className="legal__h2-num" aria-hidden="true">
                    23
                  </span>
                  Contact
                </h2>
                <p className="legal__p">For any question regarding this legal notice:</p>
                <div className="legal__card">
                  <p className="legal__p">
                    <strong>KAMEO</strong>
                    <br />6 rue des Pâtures, 75016 Paris, France <br />
                    Email: <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>
                    <br />
                    Phone: <a href="tel:+33662379985">+33 6 62 37 99 85</a>
                    <br />
                    Monday – Friday: 9:00 a.m. – 6:00 p.m. (excluding public holidays){' '}
                  </p>
                </div>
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
