import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import css from '@/app/(site)/benjamin-dayan/styles';
import { pageSchemas } from './schema';

/* Version anglaise de /benjamin-dayan/ (src/app/(site)/benjamin-dayan/page.tsx). */

const PATH = '/en/benjamin-dayan/';
const TITLE = 'Benjamin Dayan, Founder of Kameo, GEO and Web Agency in Paris';
const DESCRIPTION =
  'Benjamin Dayan, founder and president of Kameo, a GEO and web agency in Paris. Background and expertise in GEO, WordPress, SEO and art direction.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Benjamin Dayan', path: '/en/benjamin-dayan/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function BenjaminDayanPageEn() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <div
          className="silo-back"
          style={{ padding: '24px 0', background: '#fff', borderBottom: '1px solid rgba(15,17,21,.04)' }}
        >
          <div className="container">
            <Link
              href="/en/about/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: '600',
                color: 'rgba(15,17,21,.55)',
                textDecoration: 'none',
              }}
            >
              <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                <path
                  d="M10 4L6 8l4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to our agency{' '}
            </Link>
          </div>
        </div>
        <section className="bio-hero">
          <div className="container bio-hero__grid">
            <div className="bio-hero__photo">
              <span className="bio-hero__monogram" aria-hidden="true">
                BD
              </span>
            </div>
            <div>
              <span className="bio-hero__eyebrow">Founder and president</span>
              <h1 className="bio-hero__title">Benjamin Dayan</h1>
              <p className="bio-hero__role">
                Founder and president of Kameo, a GEO and web agency created in 2023. Passionate about strategic web
                design and search optimization, he leads GEO projects, art direction and the agency’s development.
              </p>
              <div className="bio-hero__links">
                <a
                  href="https://www.linkedin.com/in/benjamindayan/"
                  target="_blank"
                  rel="noopener"
                  className="bio-hero__link"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.98 3.5C4.98 4.881 3.87 6 2.5 6S.02 4.881.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8h4.53v14H.24V8zm7.34 0h4.34v1.94h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.02 5.42 6.94V22h-4.52v-6.36c0-1.52-.03-3.48-2.12-3.48-2.12 0-2.44 1.66-2.44 3.36V22H7.58V8z" />
                  </svg>
                  LinkedIn{' '}
                </a>
                <a href="mailto:contact@agence-kameo.fr" className="bio-hero__link">
                  Email
                </a>
                <Link href="/en/contact/" className="bio-hero__link">
                  Book a meeting
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="bio-body">
          <div className="container bio-body__wrap">
            <div className="bio-body__section">
              <h2>Background</h2>
              <p>
                Benjamin Dayan founded Kameo in October 2023, after several years designing and developing custom
                websites for SMEs and startups. His goal: to build an in-house agency that refuses subcontracting and
                delivers premium WordPress websites and proprietary business applications (CRMs, marketplaces, AI-powered
                SaaS) on fixed timelines.
              </p>
              <p>
                Today he runs the agency with Louison Boutet, managing director, within a{' '}
                <Link href="/en/about/">team of 6 people</Link>.
              </p>
              <p>
                Since November 2026, they have jointly led Kameo’s AI search visibility offering, with a{' '}
                <Link href="/en/geo-agency/">GEO agency in&nbsp;Paris</Link>: audits and monthly support so that
                businesses get cited by ChatGPT, Gemini, Perplexity and Claude.
              </p>
            </div>
            <div className="bio-body__section">
              <h2>Expertise</h2>
              <ul>
                <li>
                  <strong>GEO (AI SEO)</strong>, measurement and fixes to get cited by ChatGPT, Gemini, Perplexity and
                  Claude
                </li>
                <li>
                  <strong>Custom WordPress</strong>, Elementor Pro, custom-coded themes, WooCommerce
                </li>
                <li>
                  <strong>Technical SEO</strong>, Core Web Vitals, Schema.org, content silos
                </li>
                <li>
                  <strong>Art direction</strong>, visual identity, interface design, motion design
                </li>
                <li>
                  <strong>Application development</strong>, Node.js, Laravel, Next.js, PostgreSQL
                </li>
                <li>
                  <strong>Generative AI</strong>, Claude/GPT integration, RAG, autonomous agents, prompt engineering
                </li>
              </ul>
              <p>
                The WordPress websites delivered by the agency, built with Elementor Pro or on a custom-coded theme, are
                showcased in <Link href="/en/portfolio/wordpress/">Kameo’s WordPress portfolio</Link>.
              </p>
            </div>
            <div className="bio-body__section">
              <h2>Approach</h2>
              <p>
                Benjamin champions an in-house approach: design, development, SEO, motion design and project management
                are all handled by the same team. Zero subcontracting, zero offshoring, a single point of contact, and
                deadlines met 97% of the time.
              </p>
              <p>
                He believes in custom solutions when packaged SaaS tools get in the way: a CRM tailored to your process
                beats a bloated Salesforce setup, and a well-designed AI-powered SaaS outperforms any generic chatbot.
              </p>
            </div>
            <div className="bio-body__section">
              <h2>Direct contact</h2>
              <p>
                You can reach Benjamin directly at <a href="mailto:contact@agence-kameo.fr">contact@agence-kameo.fr</a>,
                on{' '}
                <a href="https://www.linkedin.com/in/benjamindayan/" target="_blank" rel="noopener">
                  LinkedIn
                </a>
                , or <Link href="/en/contact/">book a free 30-minute video call</Link>. Address: 6 rue des Pâtures,
                75016 Paris; meetings take place by video call, with no travel needed.
              </p>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
