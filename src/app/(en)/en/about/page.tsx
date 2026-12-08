import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { faqSchema } from '@/components/geo/en/GeoBlocks';
import type { FaqItem } from '@/content/en/geo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { REALISATIONS, REALISATIONS_WORDPRESS } from '@/content/en/realisations';
import { CHIFFRES_AU, COMPANY, PROFILES, PROOF, SOCIAL, avisNoteSchema } from '@/lib/site';

/* Version anglaise de /notre-agence/ (src/app/(site)/notre-agence/page.tsx). */

const PATH = '/en/about/';

/* FAQ visible plus bas et ses données structurées : une seule liste, rendue telle quelle. */
const FAQ: FaqItem[] = [
  { q: 'What are your turnaround times?', a: 'Timelines vary with the complexity and type of project. You will find the exact timelines for each service on our service pages, in the GEO, Web and Brand identity sections of the menu. We also draw up a detailed schedule at the very start of our collaboration.' },
  { q: 'Do you work with businesses of all sizes?', a: 'Yes: independent professionals, startups and SMEs. Every project starts with a free 30-minute discovery call by video to scope your needs, whatever the size of your business.' },
  { q: 'Do you offer follow-up after delivery?', a: 'Yes, we provide follow-up after every delivery. Depending on your project, this includes performance analysis, technical support and optimization recommendations. We are available 5 days a week to support you.' },
  { q: 'How does the collaboration work?', a: 'Your project managers are the agency’s two directors, Benjamin Dayan and Louison Boutet: they follow your project from start to finish. You get regular check-ins, smooth communication and approvals at every key stage. Everything is transparent and collaborative, to deliver a result that truly reflects you.' },
  { q: 'Which industries do you work in?', a: 'We work with a wide range of industries: cosmetics, insurance, legal, medical, e-commerce and many more. Our custom approach lets us adapt to any line of business.' },
  { q: 'Are your prices fixed or custom?', a: 'Both. Our WordPress websites have public prices, set in advance (from €1,299 excl. VAT for a landing page), and more specific projects are priced on a quote basis. Either way, you receive a detailed quote within 24 hours, with no hidden costs.' },
  { q: 'Can I edit my website after it is built?', a: 'Of course! We build websites that are easy to edit with intuitive content management systems. We train you to use them and remain available for any help you need. You stay in full control of your content.' },
];
const TITLE = 'About Kameo, GEO and Web Agency in Paris: Meet the Team';
const DESCRIPTION = `Kameo, a small GEO and web agency in Paris: your GEO, web, branding and motion projects, by video call anywhere in France. 50+ clients, rated ${avisNoteSchema()}/5 on Trustpilot.`;
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'About us', path: '/en/about/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

/* Liens dans le texte (main.css remet les liens à la couleur du texte, sans soulignement). */
const TEXT_LINK = {
  color: 'var(--c-ink)',
  fontWeight: 700,
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
} as const;

/* Ce que fait chaque membre dans un projet, déduit uniquement de son intitulé de poste. */
const MEMBER_TASK = { fontSize: '13px', lineHeight: 1.45, color: 'var(--c-muted)' } as const;

/** Logos clients : [fichier et texte alternatif, largeur]. */
const LOGOS: [string, number][] = [
  ['Dronespec', 230],
  ['Medical Market', 617],
  ['Claimz', 499],
  ['Be Cherry', 342],
  ['Ohvale', 261],
  ['Qunfil', 350],
  ['Valeos', 180],
  ['Axistone Capital', 379],
  ['Villa de luxe Bonifacio', 464],
  ['Compagnie des Autocars Lyonnais', 494],
  ['Defikart', 180],
];

const LogoItem = ({ name, width, clone }: { name: string; width: number; clone?: boolean }) => (
  <div className="logo-item" {...(clone ? { inert: true, 'aria-hidden': true } : {})}>
    <img src={`/images/logo clients/${name}.webp`} alt={name} loading="lazy" width={String(width)} height="180" />
  </div>
);

const KAMEO_LINKEDIN_POSTS = 'https://www.linkedin.com/company/agence-kameo/posts/?feedView=all';

/** Équipe : nom, photo, LinkedIn, poste, rôle dans un projet. */
const TEAM: { name: string; photo: string; linkedin: string; role: string; task: string }[] = [
  { name: 'Benjamin Dayan', photo: 'benjamin', linkedin: 'https://www.linkedin.com/in/benjamindayan/', role: 'President', task: 'Runs the agency and manages projects' },
  { name: 'Louison B.', photo: 'Louison', linkedin: 'https://www.linkedin.com/in/louison-boutet/', role: 'Managing Director', task: 'Manages the agency and its projects' },
  { name: 'Anthony', photo: 'Anthony', linkedin: KAMEO_LINKEDIN_POSTS, role: 'Developer', task: 'Website development and integration' },
  { name: 'Angel C.', photo: 'Angel', linkedin: KAMEO_LINKEDIN_POSTS, role: 'Designer', task: 'Mockups and design' },
  { name: 'Aysha B.', photo: 'Aysha', linkedin: KAMEO_LINKEDIN_POSTS, role: 'Art Director', task: 'Art direction and mockups' },
  { name: 'Kelly M.', photo: 'Kelly', linkedin: KAMEO_LINKEDIN_POSTS, role: 'Business Developer', task: 'Business development and prospecting' },
];

/** Comparatif : agences classiques, puis Kameo ([icône, largeur de la viewBox, texte]). */
const OTHERS = [
  'Standardized, generic solutions',
  'Dated designs that age quickly',
  'Multiple contacts and limited availability',
  'Basic, low-quality services',
  'No follow-up after the project is delivered',
  'Overpriced rates and hidden extra costs',
];
const KAMEO: [string, string, string][] = [
  ['user-check', '640', 'Personalized, custom deliverables'],
  ['wand-magic-sparkles', '576', 'Modern results built to last'],
  ['file-shield', '576', 'Dedicated project manager (responsive & available 5 days a week)'],
  ['chart-column', '512', 'High-performance, premium services'],
  ['comment-dots', '512', 'Ongoing support: follow-up, analytics, tracking'],
  ['bullseye', '512', 'Affordable, transparent pricing'],
];

/* English version of « Kameo en bref » on /notre-agence/ (SEO audit of 08/12/2026): verifiable facts only, read
   from the code (COMPANY, PROOF as of CHIFFRES_AU, portfolio). No RCS or SIRET until SIRENE shows the Paris office. */
const SIREN = COMPANY.siren.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
const PASTILLE = { padding: '14px 16px' } as const;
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

function Pastille({ label, span, children }: { label: string; span: number; children: React.ReactNode }) {
  return (
    <div className="proj-meta__item" style={{ ...PASTILLE, '--span': span } as React.CSSProperties}>
      <dt className="proj-meta__label">{label}</dt>
      <dd className="proj-meta__value">{children}</dd>
    </div>
  );
}

function KameoAtAGlance() {
  return (
    <section className="proj-brief" aria-labelledby="kameo-at-a-glance" style={{ paddingBottom: 'clamp(40px, 6vw, 72px)' }}>
      <div className="container">
        <h2 className="proj-brief__title" id="kameo-at-a-glance">
          Kameo at a glance
        </h2>
        <dl className="proj-meta">
          <Pastille label="Company" span={6}>
            {COMPANY.legalName}, {COMPANY.legalForm} (French simplified joint-stock company) · SIREN {SIREN}
          </Pastille>
          <Pastille label="Founded" span={6}>
            October 11, 2023, by Benjamin Dayan
          </Pastille>
          <Pastille label="Management" span={6}>
            <Link href="/en/benjamin-dayan/" style={TEXT_LINK}>
              Benjamin Dayan
            </Link>
            , president, and Louison Boutet, managing director. They are also your two project managers.
          </Pastille>
          <Pastille label="Team" span={6}>
            {COMPANY.teamSize} people, working remotely. Everything is done in-house, with no subcontracting.
          </Pastille>
          <Pastille label="Registered office" span={6}>
            6 rue des Pâtures, 75016 Paris. Meetings by video call, anywhere in France.
          </Pastille>
          <Pastille label="First contact" span={6}>
            Free 30-minute discovery call by video, then a detailed quote within 24 hours.
          </Pastille>
          <Pastille label="Portfolio" span={6}>
            <Link href="/en/portfolio/" style={TEXT_LINK}>
              {REALISATIONS.length} projects in the portfolio
            </Link>
            , including{' '}
            <Link href="/en/portfolio/wordpress/" style={TEXT_LINK}>
              {REALISATIONS_WORDPRESS.length} WordPress websites
            </Link>
            . More than {PROOF.projetsTotal} businesses supported.
          </Pastille>
          <Pastille label="Client reviews" span={6}>
            <a href={SOCIAL.trustpilot} target="_blank" rel="noopener" style={TEXT_LINK}>
              {PROOF.avisNote.replace(',', '.')}/5 on Trustpilot
            </a>
            , {PROOF.avisNombre} reviews (as of {enDate(CHIFFRES_AU)}).
          </Pastille>
          <Pastille label="Services" span={12}>
            <Link href="/en/geo-agency/" style={TEXT_LINK}>
              GEO
            </Link>{' '}
            (
            <Link href="/en/geo-audit/" style={TEXT_LINK}>
              audit
            </Link>{' '}
            and{' '}
            <Link href="/en/geo-support/" style={TEXT_LINK}>
              ongoing support
            </Link>
            ), WordPress websites (
            <Link href="/en/wordpress-website-design/" style={TEXT_LINK}>
              design
            </Link>
            ,{' '}
            <Link href="/en/wordpress-redesign/" style={TEXT_LINK}>
              redesign
            </Link>
            ,{' '}
            <Link href="/en/wordpress-maintenance/" style={TEXT_LINK}>
              maintenance
            </Link>
            ),{' '}
            <Link href="/en/ecommerce-website-design/" style={TEXT_LINK}>
              e-commerce
            </Link>
            ,{' '}
            <Link href="/en/custom-development/" style={TEXT_LINK}>
              custom development
            </Link>
            ,{' '}
            <Link href="/en/branding/" style={TEXT_LINK}>
              branding
            </Link>{' '}
            and{' '}
            <Link href="/en/motion-design/" style={TEXT_LINK}>
              motion design
            </Link>
            .
          </Pastille>
        </dl>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />

      <main id="main">
        {/* ============ PAGE HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              About Kameo <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Kameo, GEO and web agency <br />
              <span className="page-hero__title-muted">founded in 2023 by Benjamin Dayan</span>
            </h1>
            <p className="page-hero__text">
              Kameo is a GEO and web agency in Paris, founded in 2023: a small agency where every team member brings
              their expertise to bring your digital ambitions to life.
            </p>
          </div>
        </section>
        {/* ============ ABOUT (image + texte) ============ */}
        <section className="about">
          <div className="container about__grid">
            <div className="about__media">
              <img src="/images/notre agence.webp" alt="The Kameo team in a meeting" loading="lazy" width="800" height="1000" />
            </div>
            <div className="about__body">
              <p className="about__text">
                Kameo has been in business for 3 years, with a team of 6&nbsp;people and more than 50 businesses
                supported in industries as varied as cosmetics, insurance, legal and medical.
              </p>
              <p className="about__text">
                The agency was founded in October 2023 by{' '}
                <Link href="/en/benjamin-dayan/" style={TEXT_LINK}>
                  Benjamin Dayan
                </Link>
                , its president, who runs it with Louison Boutet, managing director. About three quarters of the
                websites we deliver are built on WordPress: a selection is featured in our{' '}
                <Link href="/en/portfolio/wordpress/" style={TEXT_LINK}>
                  WordPress portfolio
                </Link>
                .
              </p>
              <p className="about__text">
                Kameo’s registered office is at 6 rue des Pâtures, 75016 Paris. Meetings take place by video call, with
                no travel needed, anywhere in France.
              </p>
              <p className="about__text">
                Find Kameo on{' '}
                <a href={SOCIAL.linkedin} target="_blank" rel="noopener" style={TEXT_LINK}>
                  LinkedIn
                </a>
                ,{' '}
                <a href={SOCIAL.instagram} target="_blank" rel="noopener" style={TEXT_LINK}>
                  Instagram
                </a>
                ,{' '}
                <a href={SOCIAL.trustpilot} target="_blank" rel="noopener" style={TEXT_LINK}>
                  Trustpilot
                </a>
                , where you can read all our reviews (in French), and{' '}
                <a href={PROFILES.laFabriqueDuNet} target="_blank" rel="noopener" style={TEXT_LINK}>
                  La Fabrique du Net
                </a>
                .
              </p>
              <p className="about__text">
                <strong>Our DNA?</strong> Closeness, responsiveness and energy.
              </p>
            </div>
          </div>
        </section>
        {/* ============ KAMEO AT A GLANCE ============ */}
        <KameoAtAGlance />
        {/* ============ LOGOS CLIENTS ============ */}
        <section className="logos" aria-label="They trust us">
          <p className="logos__eyebrow">They trust us</p>
          <div className="logos__viewport">
            <div className="logos__track" id="logosTrack">
              {LOGOS.map(([name, width]) => (
                <LogoItem key={name} name={name} width={width} />
              ))}
              {LOGOS.map(([name, width]) => (
                <LogoItem key={`${name}-clone`} name={name} width={width} clone />
              ))}
            </div>
          </div>
        </section>
        {/* ============ TESTIMONIAL (avis Trustpilot traduit du français, signalé sous le nom) ============ */}
        <section className="testimonial">
          <div className="container testimonial__inner">
            <span className="testimonial__quote" aria-hidden="true">
              <svg viewBox="0 0 40 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0c-4.4 0-8 3.6-8 8v16h16V8H8c0-.5.5-1 1-1h5V0H8zm20 0c-4.4 0-8 3.6-8 8v16h16V8h-8c0-.5.5-1 1-1h5V0h-6z" />
              </svg>
            </span>
            <blockquote className="testimonial__quote-text">
              Extremely happy with the work done by the{' '}
              <span className="testimonial__muted">Kameo agency: new logo, brand guidelines and website.</span>
            </blockquote>
            <figure className="testimonial__author">
              <img
                loading="lazy"
                src="/images/Andrea Miranda.webp"
                alt=""
                className="testimonial__avatar"
                width="400"
                height="397"
              />
              <figcaption>
                <strong className="testimonial__name">Andrea Miranda</strong>
                <span className="testimonial__role">Joonetsu knives · Translated from French</span>
              </figcaption>
            </figure>
          </div>
        </section>
        {/* ============ ÉQUIPE ============ */}
        <section className="team">
          <div className="container">
            <div className="team__head">
              <div className="team__head-left">
                <span className="team__eyebrow">
                  <span className="team__bracket team__bracket--tr" aria-hidden="true" />
                  our team <span className="team__bracket team__bracket--bl" aria-hidden="true" />
                </span>
                <h2 className="team__title">The team</h2>
              </div>
              <p className="team__intro">
                We are a team of passionate creatives who design modern, one-of-a-kind digital projects. Every client
                gets personalized support and sharp expertise to truly stand out.
              </p>
            </div>
            <div className="team__grid">
              {TEAM.map((m) => (
                <article className="member" key={m.name}>
                  <div className="member__photo">
                    <img src={`/images/${m.photo}.webp`} alt={m.name} loading="lazy" width="400" height="400" />
                    <div className="member__socials" aria-label={`${m.name}’s social media`}>
                      <a href={m.linkedin} target="_blank" rel="noopener" className="member__social" aria-label="LinkedIn">
                        <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-brands-linkedin-in" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <p className="member__name">{m.name}</p>
                  <p className="member__role">{m.role}</p>
                  <p style={MEMBER_TASK}>{m.task}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF ============ */}
        <section className="comparison">
          <div className="container">
            <div className="comparison__head">
              <span className="comparison__eyebrow">
                <span className="comparison__bracket comparison__bracket--tr" aria-hidden="true" />
                Comparison <span className="comparison__bracket comparison__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="comparison__title">Why work with us?</h2>
              <p className="comparison__text">Here is the added value that sets us apart:</p>
            </div>
            <div className="comparison__wrap">
              <div className="comparison__grid">
                <section className="comp-col comp-col--other">
                  <header className="comp-col__head">
                    <span className="comp-col__emoji" aria-hidden="true">
                      <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-regular-face-frown" />
                      </svg>
                    </span>
                    <h3 className="comp-col__title">Traditional agencies:</h3>
                  </header>
                  <div className="comp-card">
                    <ul className="comp-list">
                      {OTHERS.map((t) => (
                        <li key={t}>
                          <span className="comp-ico comp-ico--neg" aria-hidden="true">
                            <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                              <use href="/icons.svg#i-solid-xmark" />
                            </svg>
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
                <section className="comp-col comp-col--kameo">
                  <header className="comp-col__head">
                    <span className="comp-col__emoji" aria-hidden="true">
                      <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-regular-face-smile" />
                      </svg>
                    </span>
                    <h3 className="comp-col__title">Kameo:</h3>
                  </header>
                  <div className="comp-card">
                    <ul className="comp-list">
                      {KAMEO.map(([icon, w, t]) => (
                        <li key={icon}>
                          <span className="comp-ico comp-ico--pos" aria-hidden="true">
                            <svg className="icon" viewBox={`0 0 ${w} 512`} aria-hidden="true" focusable="false">
                              <use href={`/icons.svg#i-solid-${icon}`} />
                            </svg>
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>
        {/* ============ FAQ ============ */}
        <section className="faq">
          <div className="container faq__grid">
            <aside className="faq__side">
              <span className="faq__eyebrow">
                <span className="faq__bracket faq__bracket--tr" aria-hidden="true" />
                FAQ <span className="faq__bracket faq__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="faq__title">
                Questions? <br />
                <span className="faq__title-muted">We have answers.</span>
              </h2>
              <p className="faq__lead">Everything you need to know about our process and how we get results.</p>
              <div className="faq__cta">
                <p className="faq__cta-title">Didn’t find your answer?</p>
                <p className="faq__cta-text">Let’s talk, our team is here for you!</p>
                <Link href="/en/contact/" className="faq__cta-btn">
                  <span>Contact us</span>
                  <span className="faq__cta-arrow" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4 12 L12 4 M6 4 H12 V10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </aside>
            <div className="faq__list">
              {FAQ.map((f, i) => (
                <details className="faq-item" key={f.q} open={i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="faq-item__icon" aria-hidden="true" />
                  </summary>
                  <div className="faq-item__body">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, lang: 'en' }),
          websiteGraph({ path: PATH, title: TITLE }),
          faqSchema(FAQ, PATH),
        ]}
      />
    </>
  );
}
