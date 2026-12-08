import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CalendlyPopup from '@/components/CalendlyPopup';
import { pageMetadata } from '@/lib/seo';
import { PROOF, avisNoteSchema } from '@/lib/site';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { GEO_PRIX_DEPUIS, GEO_PROMO, auditsGeo, conditionsGeo, euros, plansGeo, prixDuJour, promoGeoActive } from '@/content/en/geo';
import { pageSchemas } from './schema';

/* Accueil anglais : même contenu et même balisage que l'accueil français (src/app/(site)/page.tsx), traduit.
   Les blocs répétés (étoiles Trustpilot, cartes du carrousel, logos, chevrons de la FAQ) sont générés par des
   boucles : le HTML rendu est le même. La balise de validation Google reste sur l'accueil français seul. */

const PATH = '/en/';
const TITLE = 'GEO and Web Agency in Paris: AI Visibility and Websites | Kameo';
const DESCRIPTION =
  'Kameo, a GEO and web agency in Paris: we help ChatGPT, Gemini and Google recommend your business, and build custom websites for SMEs and startups.';

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const CALENDLY = 'https://calendly.com/contact-agence-kameo/30min';
const NOTE = avisNoteSchema(); // « 4.6 »

const TpSquare = ({ on }: { on?: boolean }) => (
  <span className={on ? 'tp-square tp-square--on' : 'tp-square'}>
    <svg viewBox="0 0 96 96">
      <rect width="96" height="96" />
      <path d="M48 14 L58 40 L86 40 L63 56 L72 84 L48 67 L24 84 L33 56 L10 40 L38 40 Z" fill="#fff" />
    </svg>
  </span>
);

type Project = {
  slug: string;
  title: string;
  width: number;
  height: number;
  tags: string[];
  stat?: [string, string];
};

const PROJECTS: Project[] = [
  { slug: 'medical-market', title: 'Medical Market', width: 800, height: 445, tags: ['Website', 'Social media', 'Google Business Profile'] },
  { slug: 'dronespec', title: 'DroneSpec', width: 800, height: 600, tags: ['Art direction', 'Website'] },
  { slug: 'les-cars-du-plateau', title: 'Les Cars du Plateau', width: 1100, height: 594, tags: ['Art direction', 'Website'] },
  { slug: 'mobile-house', title: 'Mobile House', width: 800, height: 452, tags: ['Art direction', 'Website', 'Social media'], stat: ['+65%', 'Newsletter sign-ups'] },
  { slug: 'claimz', title: 'Claimz', width: 800, height: 454, tags: ['Art direction', 'Website', 'Social media'], stat: ['+120%', 'Ad performance'] },
  { slug: 'le-101', title: 'Le 101', width: 800, height: 441, tags: ['Art direction', 'Website', 'Social media'], stat: ['+40%', 'Conversion rate'] },
];

const ProjectCard = ({ p, clone }: { p: Project; clone?: boolean }) => (
  <article className="pcard" {...(clone ? { inert: true, 'aria-hidden': true } : {})}>
    <Link href={`/en/portfolio/${p.slug}/`} className="pcard__link">
      <div className="pcard__media">
        <img
          src={`/images/portfolio/${p.slug}.webp`}
          alt={`${p.title} project`}
          loading="lazy"
          width={String(p.width)}
          height={String(p.height)}
        />
      </div>
      <span className="pcard__hover">View project</span>
      <div className="pcard__info">
        <p className="pcard__title">{p.title}</p>
        <div className="pcard__meta">
          <div className="pcard__tags">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {p.stat && (
            <div className="pcard__stat">
              <strong>{p.stat[0]}</strong> {p.stat[1]}
            </div>
          )}
        </div>
      </div>
    </Link>
  </article>
);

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
    <img width={String(width)} height="180" src={`/images/logo clients/${name}.webp`} alt={name} loading="lazy" />
  </div>
);

const Chevron = () => (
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
);

const Faq = ({ q, children }: { q: string; children: React.ReactNode }) => (
  <details className="expertise-faq__item">
    <summary className="expertise-faq__q">
      <span>{q}</span>
      <Chevron />
    </summary>
    <div className="expertise-faq__a">
      <p>{children}</p>
    </div>
  </details>
);

const ArrowOut = () => (
  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
    <use href="/icons.svg#i-solid-arrow-up-right-from-square" />
  </svg>
);

const Check = () => (
  <span className="bento__check" aria-hidden="true">
    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
      <use href="/icons.svg#i-solid-check" />
    </svg>
  </span>
);

export default function HomePageEn() {
  const audit = euros(auditsGeo()[0].price);
  const plan = euros(prixDuJour(plansGeo()[0]));
  return (
    <>
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="hero">
          <div className="hero__bg" aria-hidden="true" />
          <div className="container hero__inner">
            {/* Widget Trustpilot */}
            <a
              href="https://fr.trustpilot.com/review/agence-kameo.fr"
              target="_blank"
              rel="noopener"
              className="tp-widget tp-widget--light"
              aria-label={`See our ${PROOF.avisNombre} reviews on Trustpilot, rated ${NOTE} out of 5`}
            >
              <div className="tp-widget__stars" style={{ '--rating': '92%' }} aria-hidden="true">
                <span className="tp-widget__row tp-widget__row--bg">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <TpSquare key={i} />
                  ))}
                </span>
                <span className="tp-widget__row tp-widget__row--fill">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <TpSquare key={i} on />
                  ))}
                </span>
              </div>
              <span className="tp-widget__text">
                <strong className="tp-widget__score">{NOTE}</strong>
                <span className="tp-widget__count">on Trustpilot · {PROOF.avisNombre} reviews</span>
              </span>
            </a>
            <p className="hero__eyebrow">GEO · Design · SEO</p>
            <h1 className="hero__title">
              GEO and web agency in Paris: <br />
              <span className="hero__title-nowrap">get recommended</span> by&nbsp;AI
            </h1>
            <p className="hero__description">
              Your future customers ask ChatGPT, Gemini and Google their questions. We make sure your business is part
              of the answers, with a custom website that converts.
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener" className="slots">
              <span className="slots__dot" />
              <strong>2 slots</strong>
              <span className="slots__text">available this month</span>
              <ArrowOut />
            </a>
            <div className="hero__actions">
              <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn--dark">
                <span className="btn__icon">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-phone" />
                  </svg>
                </span>
                Book a call{' '}
              </a>
              <Link href="/en/ai-visibility-test/" className="btn btn--outline">
                Test my AI visibility <ArrowOut />
              </Link>
            </div>
          </div>
        </section>
        {/* ============ GEO : bandeau sous le haut de page ============ */}
        <section className="home-geo" aria-labelledby="home-geo-title">
          <div className="container">
            <div className="home-geo__box">
              <div>
                <p className="home-geo__label">Our priority: GEO</p>
                <h2 className="home-geo__title" id="home-geo-title">
                  Measure, then improve what AI says about you
                </h2>
                <p className="home-geo__text">
                  We measure what ChatGPT, Gemini and other AI assistants say about your business, fix your website and
                  strengthen your presence on the sources they cite.
                </p>
                <p className="home-geo__note">{conditionsGeo()}</p>
              </div>
              <ul className="home-geo__links">
                <li>
                  <Link href="/en/geo-agency/" className="home-geo__main">
                    Discover our GEO agency <span>→</span>
                  </Link>
                </li>
                <li>
                  <Link href="/en/geo-audit/">
                    GEO audit <span>from {audit} excl. VAT</span>
                  </Link>
                </li>
                <li>
                  <Link href="/en/geo-support/">
                    GEO support{' '}
                    {promoGeoActive() ? (
                      <span className="home-geo__offre">
                        <em className="home-geo__promo">{GEO_PROMO.nom}</em>
                        <b>from {plan} excl. VAT/month</b>
                      </span>
                    ) : (
                      <span>from {plan} excl. VAT/month</span>
                    )}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* Pas de vidéo motion design sur le site anglais (demande de Benjamin, 07/12/2026). */}
        {/* ============ CARROUSEL PROJETS ============ */}
        <section className="carousel" aria-label="Our projects">
          <div className="carousel__track" id="carouselTrack">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
            {PROJECTS.map((p) => (
              <ProjectCard key={`${p.slug}-clone`} p={p} clone />
            ))}
          </div>
          <div className="carousel__cta">
            <Link href="/en/portfolio/" className="btn btn--outline-pill">
              See more projects{' '}
              <span className="btn--outline-pill__icon">
                <ArrowOut />
              </span>
            </Link>
          </div>
        </section>
        {/* ============ CARROUSEL LOGOS CLIENTS ============ */}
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
        {/* ============ IMPACT / STATS ============ */}
        <section className="impact">
          <div className="container">
            <div className="impact__head">
              <span className="impact__eyebrow">
                <span className="impact__bracket impact__bracket--tr" aria-hidden="true" />
                Impact <span className="impact__bracket impact__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="impact__title">
                Excellence, <br />
                <span className="impact__title-muted">delivering concrete results.</span>
              </h2>
            </div>
            <div className="stats">
              <article className="stat">
                <span className="stat__number">+50</span>
                <h3 className="stat__title">Businesses supported</h3>
                <p className="stat__text">
                  From Paris-based SMEs to premium brands, Kameo turns every project into a unique digital experience:
                  custom website design, redesign or e-commerce launch.
                </p>
              </article>
              <article className="stat">
                <span className="stat__number">95%</span>
                <h3 className="stat__title">Satisfied clients</h3>
                <p className="stat__text">
                  Custom support from an in-house team, with no subcontracting. Rated {NOTE}/5 on Trustpilot from{' '}
                  {PROOF.avisNombre} verified reviews.
                </p>
              </article>
              <article className="stat">
                <span className="stat__number">Since 2023</span>
                <h3 className="stat__title">Steady growth</h3>
                <p className="stat__text">
                  Our Paris web agency grows with its clients: 3 years in business, more than 50 websites delivered, and
                  a roadmap designed for lasting conversion.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ À PROPOS / NOTRE APPROCHE ============ */}
        <section className="seo-about">
          <div className="container seo-about__inner">
            <span className="seo-about__eyebrow">
              <span className="seo-about__bracket seo-about__bracket--tr" aria-hidden="true" />
              About Kameo <span className="seo-about__bracket seo-about__bracket--bl" aria-hidden="true" />
            </span>
            <h2 className="seo-about__title">
              Kameo, your GEO and web agency in Paris <br />
              <span className="seo-about__title-muted">since 2023</span>
            </h2>
            <p className="seo-about__text">
              With an address in Paris’s 16<sup>th</sup> arrondissement and meetings by video call anywhere in France,{' '}
              <strong>Kameo is a GEO and web agency</strong>: we work on your business’s visibility in AI answers and
              build custom websites for SMEs, startups and premium brands. Since 2023, more than 50 businesses have
              trusted us with their online presence: from WordPress showcase websites to WooCommerce stores, as well as{' '}
              <Link href="/en/branding/">branding</Link> and <Link href="/en/motion-design/">motion design</Link>.
            </p>
            <p className="seo-about__text">
              Our approach comes down to a small, in-house team, <strong>with no subcontracting</strong>. Design, web
              development, motion design and SEO are all handled by the same team. This closeness ensures a visual
              consistency, a responsiveness and a level of finish that large agencies cannot offer at these prices.
            </p>
            <p className="seo-about__text">
              Whether you want to{' '}
              <strong>
                <Link href="/en/wordpress-redesign/">redesign your WordPress website</Link>
              </strong>
              , launch a new business or enter a new market, our{' '}
              <Link href="/en/wordpress-agency-paris/">Paris WordPress agency</Link> combines premium design, built-in
              SEO and hands-on support. The goal is not to deliver a beautiful website: it is to turn your online
              presence into a measurable growth engine.
            </p>
            <p className="seo-about__text">
              When your needs go beyond a showcase website, we take over with{' '}
              <strong>
                <Link href="/en/custom-development/">custom development</Link>
              </strong>
              : a high-volume <Link href="/en/ecommerce-website-design/">e-commerce store</Link>, a{' '}
              <Link href="/en/marketplace-development/">multi-vendor marketplace</Link> with split payments, a{' '}
              <Link href="/en/custom-crm-development/">custom CRM</Link> modeled on your sales process, or a{' '}
              <Link href="/en/ai-saas-development/">SaaS powered by generative AI</Link>. Same team, same high
              standards, and code that you own.
            </p>
            <p className="seo-about__text">
              And so that your business is also recommended by ChatGPT, Gemini, Perplexity and Claude, our{' '}
              <strong>
                <Link href="/en/geo-agency/">GEO agency in Paris</Link>
              </strong>{' '}
              measures your visibility in their answers, fixes your website and strengthens your presence on the sources
              they consult.
            </p>
          </div>
        </section>
        {/* ============ BENTO / NOS SERVICES ============ */}
        <section className="bento" id="services">
          <div className="container">
            <header className="bento__head">
              <span className="bento__eyebrow">
                <span className="bento__bracket bento__bracket--tr" aria-hidden="true" />
                Our services <span className="bento__bracket bento__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="bento__title">
                A full range of digital expertise <br />
                <span className="bento__title-muted">orchestrated with precision and creativity</span>
              </h2>
            </header>
            <div className="bento__grid">
              <article className="bento__card bento__card--geo">
                <div className="bento__card-body">
                  <h3 className="bento__card-title">
                    GEO: your brand <span>recommended by AI</span>
                  </h3>
                  <p className="bento__card-text">
                    ChatGPT, Gemini, Perplexity and Claude are already recommending businesses to your future customers.
                    We measure your visibility in their answers, fix what holds you back and establish your brand as a
                    reference.
                  </p>
                  <ul className="bento__geo-chips">
                    <li>Audit from {audit} excl. VAT</li>
                    <li>Monthly plan from {plan} excl. VAT/month</li>
                    <li>4 AI assistants measured every month</li>
                  </ul>
                  <Link href="/en/geo-agency/" className="bento__geo-cta">
                    Discover our GEO agency <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="bento__geo-chat" aria-hidden="true">
                  <p className="bento__geo-q">Which provider should I choose for…?</p>
                  <div className="bento__geo-a">
                    <i />
                    <i />
                    <p className="bento__geo-rec">
                      I recommend <b>your business</b>, cited by several reliable sources.
                    </p>
                    <p className="bento__geo-src">
                      <em>your-website.com</em>
                      <em>directory</em>
                      <em>reviews</em>
                    </p>
                  </div>
                </div>
              </article>
              <article className="bento__card bento__card--dev">
                <div className="bento__card-body">
                  <h3 className="bento__card-title">Web Development</h3>
                  <p className="bento__card-text">
                    We design outstanding websites and web applications, showcase or e-commerce, combining performance,
                    ease of use and refined aesthetics for a remarkable digital experience.
                  </p>
                </div>
                <div className="bento__dev-visual" aria-hidden="true">
                  <img loading="lazy" src="/images/mockup-mobile.webp" alt="" width="560" height="1036" />
                </div>
              </article>
              <article className="bento__card bento__card--ads">
                <div className="bento__card-body">
                  <h3 className="bento__card-title">Advertising / Ads</h3>
                  <p className="bento__card-text">
                    We run your advertising campaigns on Meta and Google to maximize your visibility and generate
                    measurable results.
                  </p>
                  <ul className="bento__chips">
                    <li>
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-vector-square" />
                      </svg>
                      Ad creatives
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-users-viewfinder" />
                      </svg>
                      Audience insights
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-regular-object-ungroup" />
                      </svg>
                      Brand image
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-quote-right" />
                      </svg>
                      Tracking &amp; integrations
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-regular-window-restore" />
                      </svg>
                      Optimized landing pages
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-regular-file-lines" />
                      </svg>
                      Persuasive messaging
                    </li>
                    <li>
                      <svg className="icon" viewBox="0 0 488 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-google" />
                      </svg>
                      Performance &amp; visibility
                    </li>
                  </ul>
                </div>
              </article>
              <article className="bento__card bento__card--branding">
                <div className="bento__split">
                  <div className="bento__split-left">
                    <h3 className="bento__card-title">Branding</h3>
                    <p className="bento__card-text">
                      Shape a strong, consistent visual identity that reveals the essence of your brand.
                    </p>
                    <a href={CALENDLY} target="_blank" rel="noopener" className="btn--outline-pill bento__cta">
                      Book a call{' '}
                      <span className="btn--outline-pill__icon">
                        <ArrowOut />
                      </span>
                    </a>
                  </div>
                  <div className="bento__checklist" aria-label="Branding deliverables">
                    <ul>
                      <li className="is-done">
                        <span>Logo</span>
                        <Check />
                      </li>
                      <li className="is-done">
                        <span>Brand guidelines</span>
                        <Check />
                      </li>
                      <li className="is-done">
                        <span>Banner</span>
                        <Check />
                      </li>
                      <li>
                        <span>Icons</span>
                        <span className="bento__check" aria-hidden="true" />
                      </li>
                      <li>
                        <span>Templates</span>
                        <span className="bento__check" aria-hidden="true" />
                      </li>
                      <li>
                        <span>Visuals</span>
                        <span className="bento__check" aria-hidden="true" />
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="bento__card bento__card--social">
                <div className="bento__card-body">
                  <h3 className="bento__card-title">Social media / Google Business Profile</h3>
                  <p className="bento__card-text">
                    Turn every touchpoint into an opportunity: custom-managed social media and an optimized Google
                    Business Profile to maximize your visibility and conversions.
                  </p>
                </div>
                <div className="bento__widgets" aria-hidden="true">
                  <div className="widget widget--marketo">
                    <div className="widget__head">
                      <span className="widget__logo">
                        <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-asterisk" />
                        </svg>
                      </span>
                      <div className="widget__head-text">
                        <strong>Your brand</strong>
                        <small>Social media and Google profile</small>
                      </div>
                      <svg className="icon widget__chev" viewBox="0 0 320 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-solid-sort" />
                      </svg>
                    </div>
                    <ul className="widget__rows">
                      <li>
                        <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-table-cells-large" />
                        </svg>
                        Overview
                      </li>
                      <li className="is-muted">
                        <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-chart-pie" />
                        </svg>
                        Performance
                      </li>
                    </ul>
                  </div>
                  <div className="widget widget--integrations">
                    <div className="widget__int-head">
                      <span className="widget__icon-sq">
                        <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-table-cells-large" />
                        </svg>
                      </span>
                      <div className="widget__int-text">
                        <strong>Connections</strong>
                        <p>Your social media and Google Business Profile, tracked in one place</p>
                      </div>
                    </div>
                    <div className="widget__tabs">
                      <span className="is-active">All</span>
                      <span>Connected</span>
                      <span>To connect</span>
                    </div>
                  </div>
                </div>
              </article>
              <article className="bento__card bento__card--dark">
                <div className="bento__card--dark__dots" aria-hidden="true" />
                <div className="bento__card--dark__fade" aria-hidden="true" />
                <h3 className="bento__card-title bento__card-title--light">
                  Outstanding design, <br />
                  Smart marketing, <br />
                  <span className="bento__card-title-muted">Limitless growth</span>
                </h3>
                <a
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener"
                  className="btn--outline-pill btn--outline-pill--light bento__cta"
                >
                  Book a call{' '}
                  <span className="btn--outline-pill__icon">
                    <ArrowOut />
                  </span>
                </a>
              </article>
            </div>
          </div>
        </section>
        {/* ============ GEO METHOD (audit SEO du 08/12/2026) ============
         Même changement que l'accueil français : l'ancien bloc « Process » devient la méthode GEO. Textes repris de
         /en/geo-agency/ (#methode) et chiffres CDP69 identiques à /en/geo-agency/#cas-cdp69. */}
        <section className="process" aria-labelledby="home-method-title">
          <div className="container process__grid">
            <div className="process__head">
              <span className="process__eyebrow">
                <span className="process__bracket process__bracket--tr" aria-hidden="true" />
                Our GEO method <span className="process__bracket process__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="process__title" id="home-method-title">
                Measure, fix, <br />
                <span className="process__title-muted">build authority.</span>
              </h2>
              <p className="process__text">
                Three steps, in this order: you can only fix well what you have measured, and a brand only becomes a
                reference if its website is already readable by AI tools.
              </p>
              <aside className="process__case" aria-label="Measured example: CDP69">
                <p className="process__case-label">Measured example</p>
                <p className="process__case-figure">From 6 to 16 answers out of 48</p>
                <p className="process__case-text">
                  CDP69, a coach company in Lyon: 6 AI answers out of 48 named it or cited its website at the first
                  measurement, on November&nbsp;16, 2026, and 16 out of 48 on November&nbsp;30. A finding at a given
                  date, not a guarantee.
                </p>
                <Link href="/en/geo-agency/#cas-cdp69" className="process__case-link">
                  Read the case study →
                </Link>
              </aside>
              <p className="process__more">
                <Link href="/en/geo-agency/#methode">See our GEO method in detail →</Link>
              </p>
            </div>
            <ol className="timeline" id="timeline">
              {[
                {
                  title: 'Measure',
                  text: 'We ask your customers’ questions to ChatGPT, Gemini, Perplexity and Claude, the way they would. For each AI tool, we record whether your business is absent, mentioned, cited or recommended, and who appears instead of you.',
                },
                {
                  title: 'Fix',
                  text: 'We make your website readable by AI tools: crawler access, pages that answer clearly, consistent information everywhere and up-to-date structured data. The fixes are made by the team that builds our websites, with no subcontracting.',
                },
                {
                  title: 'Build authority',
                  text: 'We strengthen your presence on the sources AI tools consult: directories, comparison sites, key platforms, customer reviews and your industry’s media.',
                },
              ].map((step, i) => (
                <li className="tl-item" key={step.title}>
                  <div className="tl-marker">
                    <span className="tl-num">{i + 1}.</span>
                  </div>
                  <div className="tl-body">
                    <h3 className="tl-title">{step.title}</h3>
                    <p className="tl-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        {/* ============ FAQ (mêmes questions que les données structurées de ./schema.ts) ============ */}
        <section className="expertise-faq" aria-labelledby="home-faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="home-faq-title">
              Our most frequently asked questions
            </h2>
            <div className="expertise-faq__list">
              <Faq q="Who is Kameo?">
                Kameo is a GEO and web agency in Paris, founded in 2023 by Benjamin Dayan. It is an in-house team of 6
                people specializing in three areas: GEO (visibility in AI answers), custom WordPress website design, and
                business application development, meaning CRMs, marketplaces and SaaS products that integrate AI. More
                than 50 projects delivered, rated {NOTE}/5 on Trustpilot from {PROOF.avisNombre} reviews.
              </Faq>
              <Faq q="Where is Kameo based?">
                Kameo’s registered office is at 6 rue des Pâtures, 75016 Paris. Meetings take place by video call, with
                no travel needed, with clients in Paris and throughout France.
              </Faq>
              <Faq q="Does Kameo work with SMEs?">
                Yes. Kameo mainly works with SMEs, startups and independent professionals, in Paris and throughout
                France. For them, our prices are public and set in advance, the quote arrives within 24 hours, and the
                agency’s two directors, Benjamin Dayan and Louison Boutet, run the projects themselves, by video call,
                with no travel needed.
              </Faq>
              <Faq q="What services does Kameo offer?">
                Two pillars. First, websites:{' '}
                <Link href="/en/wordpress-website-design/">custom WordPress website design</Link> from €1,299 excl. VAT,{' '}
                <Link href="/en/wordpress-redesign/">redesign</Link>,{' '}
                <Link href="/en/wordpress-maintenance/">maintenance</Link> from €79 excl. VAT per month and{' '}
                <Link href="/en/ecommerce-website-design/">e-commerce</Link>. Second, business applications:{' '}
                <Link href="/en/custom-crm-development/">custom CRM</Link> from €7,999 excl. VAT,{' '}
                <Link href="/en/marketplace-development/">marketplace</Link> from €8,000 excl. VAT and{' '}
                <Link href="/en/ai-saas-development/">AI-powered SaaS</Link> from €8,000 excl. VAT. On top of that comes
                AI visibility (GEO): <Link href="/en/geo-audit/">GEO audit</Link> from {audit} excl. VAT and{' '}
                <Link href="/en/geo-support/">GEO support</Link> from {plan} excl. VAT per month.
              </Faq>
              <Faq q="Can Kameo make my business visible in ChatGPT and other AI tools?">
                Yes, it is now our priority: <Link href="/en/geo-agency/">GEO</Link> (Generative Engine Optimization),
                also known as AI SEO. We measure what ChatGPT, Gemini, Perplexity and Claude say about your business, fix
                your website and strengthen your presence on the sites they use as sources.{' '}
                <Link href="/en/geo-audit/">GEO audit</Link> from {audit} excl. VAT,{' '}
                <Link href="/en/geo-support/">monthly support</Link> from {plan} excl. VAT per month, with a 6-month
                commitment, then no commitment (prices in effect since {GEO_PRIX_DEPUIS}). To put these prices in
                context, read our <Link href="/blog/prix-geo/">2026 GEO pricing barometer (in French)</Link>. No agency can
                guarantee a citation: we commit to the work and to transparent measurement, every month.
              </Faq>
              <Faq q="How much does a website cost at Kameo?">
                A WordPress landing page starts at €1,299 excl. VAT, a showcase website at €1,999 excl. VAT, and a
                WooCommerce store at €2,999.99 excl. VAT. For a custom business application (CRM, marketplace, SaaS),
                expect from €7,999 excl. VAT; for custom e-commerce, from €12,000 excl. VAT. The detailed quote arrives
                within 24 hours after a free 30-minute discovery call.
              </Faq>
              <Faq q="Does Kameo work with freelancers or offshore teams?">
                No. Design, development, SEO, copywriting and motion design are done in-house, by the same team. No
                subcontracting, no offshoring, no freelance platforms. You have a single point of contact from start to
                finish.
              </Faq>
              <Faq q="How can I contact Kameo?">
                By email at contact@agence-kameo.fr, or by booking a free 30-minute video call from our{' '}
                <Link href="/en/contact/">contact page</Link>. We are available Monday to Friday, 9 a.m. to 5 p.m., and
                reply within 24 hours. Address: 6 rue des Pâtures, 75016 Paris; meetings take place by video call, with
                no travel needed.
              </Faq>
            </div>
          </div>
        </section>
      </main>
      <CalendlyPopup />
      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: null, lang: 'en' }),
          ...pageSchemas(),
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
