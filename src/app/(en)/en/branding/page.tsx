import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import Icon from '@/components/Icon';
import { CONTACT, PROOF } from '@/lib/site';

const PATH = '/en/branding/';
const TITLE = 'Branding agency in Paris: logo and visual identity from €499 | Kameo';
const DESCRIPTION =
  'Visual identity, logo and brand guidelines designed by our Paris branding agency. Premium custom branding for SMBs, startups and brands.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Branding', path: '/en/branding/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function BrandingPageEn() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />

      <main id="main">
        {/* ============ PAGE HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Branding <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Branding agency in Paris: <br />
              <span className="page-hero__title-muted">custom visual identity &amp; logo design</span>
            </h1>
            <p className="page-hero__text">
              Our branding agency, based at an address in Paris 16<sup>th</sup>, crafts strong visual identities for SMBs, startups and brands. Logo, brand guidelines, art direction: every element is designed to strengthen your presence in Paris, across France and internationally.
            </p>
            {/* Trust bar */}
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                <strong>★ 4.6/5</strong> on Trustpilot · {PROOF.avisNombre} reviews
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>50+ brands</strong> supported since 2023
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
            <a href="#offres" className="page-hero__btn">
              Our packages{' '}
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
        {/* ============ FEATURES ============ */}
        <section className="features">
          <div className="container">
            <h2 className="sr-only">Why choose Kameo for your branding</h2>
            <div className="features__wrap">
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                  </span>
                  <h3 className="feature__title">A strong, memorable visual identity</h3>
                </div>
                <p className="feature__text">
                  We create far more than a logo: we bring the essence of your brand to life through a consistent, distinctive visual identity. Colors, typography, graphic elements: every choice is strategic, so your image sticks in your customers’ minds.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-medal" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Clear positioning that sets you apart from the competition</h3>
                </div>
                <p className="feature__text">
                  In a crowded market, clarity is your greatest asset. We pinpoint exactly what makes you unique, your value proposition and your tone of voice, so your audience immediately understands why they should choose you over anyone else.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-clipboard-list" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Consistency across all your communication materials</h3>
                </div>
                <p className="feature__text">
                  From your website to social media, from business cards to sales decks: your brand must speak with one voice. We create a harmonious visual and editorial universe that strengthens recognition and professionalism at every touchpoint.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-lightbulb" />
                    </svg>
                  </span>
                  <h3 className="feature__title">A professional brand image that inspires trust</h3>
                </div>
                <p className="feature__text">
                  Your branding reflects your reliability and expertise. We build a solid, credible brand image that reassures prospects, showcases your offer and positions you as a leader in your market.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ OUR 4-STEP METHOD ============ */}
        <section className="expertise-process" aria-labelledby="process-title">
          <div className="container">
            <header className="expertise-process__head">
              <span className="expertise-process__eyebrow">
                <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
                Our method <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="expertise-process__title" id="process-title">
                Our 4-step branding process
              </h2>
              <p className="expertise-process__intro">
                From immersing ourselves in your world to delivering your brand guidelines, our Paris agency follows a proven method to build an identity that sets you apart for the long term.
              </p>
            </header>
            <ol className="expertise-process__steps">
              <li className="expertise-process__step">
                <span className="expertise-process__num">01</span>
                <h3 className="expertise-process__step-title">Immersion &amp; positioning</h3>
                <p className="expertise-process__step-text">
                  Discovery workshop on your brand, market and target audience. Definition of your positioning and brand platform.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">02</span>
                <h3 className="expertise-process__step-title">Creative research</h3>
                <p className="expertise-process__step-text">
                  Moodboards, typography exploration and color palette. 2 to 3 distinct art directions to validate the angle.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">03</span>
                <h3 className="expertise-process__step-title">Identity design</h3>
                <p className="expertise-process__step-text">
                  Primary logo, variations and a consistent graphic system. Applied to key materials (business card, email signature, social media).
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">04</span>
                <h3 className="expertise-process__step-title">Delivery &amp; brand guidelines</h3>
                <p className="expertise-process__step-text">
                  Complete brand guidelines (PDF + native files), usage guidelines and editorial variations. You leave with your entire brand in hand.
                </p>
              </li>
            </ol>
          </div>
        </section>
        {/* ============ PROJECT CAROUSEL ============ */}
        <section className="carousel" aria-label="Our projects">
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
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social media</span>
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
              <Link href="/en/portfolio/mobile-house/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/mobile-house.webp"
                    width="800"
                    height="452"
                    alt="Mobile House project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Mobile House</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Website</span>
                      <span>Google Business Profile</span>
                      <span>SEO</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+65%</strong> Newsletter sign-ups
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
                      <span>Social media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Ad performance
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/en/portfolio/le-101/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/le-101.webp"
                    width="800"
                    height="441"
                    alt="Le 101 project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Le 101</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+40%</strong> Conversion rate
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
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social media</span>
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
              <Link href="/en/portfolio/mobile-house/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/mobile-house.webp"
                    width="800"
                    height="452"
                    alt="Mobile House project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Mobile House</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Website</span>
                      <span>Google Business Profile</span>
                      <span>SEO</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+65%</strong> Newsletter sign-ups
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
                      <span>Social media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Ad performance
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/en/portfolio/le-101/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/le-101.webp"
                    width="800"
                    height="441"
                    alt="Le 101 project"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">View project</span>
                <div className="pcard__info">
                  <p className="pcard__title">Le 101</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Art direction</span>
                      <span>Website</span>
                      <span>Social media</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+40%</strong> Conversion rate
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          </div>
        </section>
        {/* ============ PRICING ============ */}
        <section className="pricing" id="offres">
          <div className="container">
            <header className="pricing__head">
              <span className="pricing__badge">
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-check" />
                </svg>
                Transparent pricing, no surprise quotes{' '}
              </span>
              <h2 className="pricing__title">Our branding packages</h2>
              <p className="pricing__intro">
                Complete visual identity from <strong>€499 excl. VAT</strong>, complete branding from{' '}<strong>€999 excl. VAT</strong>, or a full redesign on quote. Interest-free payment in 3 installments above €3,000 excl. VAT.
              </p>
            </header>
            <div className="pricing__wrap">
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-file-lines" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Essential Branding</h3>
                <p className="pcard-offer__desc">
                  The solid foundations of your visual identity, for a professional start.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">Starting at</span>
                  <p className="pcard-offer__price">
                    €499 <small>/excl. VAT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-user-check" />
                    </svg>
                    2 logo concepts
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 14 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-chart-column" />
                    </svg>
                    Brand guidelines
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Color palette &amp; typography{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        A selection of colors and fonts that defines your brand’s visual DNA.
                      </span>
                    </span>
                  </li>
                </ul>
                <a href={CONTACT.calendly} target="_blank" rel="noopener" className="pcard-offer__cta">
                  <Icon name="calendar-check" />
                  Book a meeting
                </a>
              </article>
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-heart" />
                  </svg>
                </span>
                <div className="pcard-offer__title-row">
                  <h3 className="pcard-offer__title">Complete Branding</h3>
                  <span className="pcard-offer__badge">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-fire" />
                    </svg>
                    Best seller{' '}
                  </span>
                </div>
                <p className="pcard-offer__desc">
                  A consistent brand image, ready to roll out across all your materials.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">Starting at</span>
                  <p className="pcard-offer__price">
                    €999 <small>/excl. VAT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-user-check" />
                    </svg>
                    3 logo concepts
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 21 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-chart-column" />
                    </svg>
                    Brand guidelines
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Color palette &amp; typography{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        A selection of colors and fonts that defines your brand’s visual DNA.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-globe" />
                    </svg>
                    Social media banners{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        Visuals sized correctly for LinkedIn, Instagram and Facebook.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-globe" />
                    </svg>
                    Mockups{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        Realistic mockups to visualize your identity on your physical and digital materials.
                      </span>
                    </span>
                  </li>
                </ul>
                <a href={CONTACT.calendly} target="_blank" rel="noopener" className="pcard-offer__cta">
                  <Icon name="calendar-check" />
                  Book a meeting
                </a>
              </article>
              <article className="pcard-offer pcard-offer--dark">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-crown" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Branding Premium</h3>
                <p className="pcard-offer__desc">Custom brand strategy with dedicated support.</p>
                <div className="pcard-offer__price-block">
                  <p className="pcard-offer__price pcard-offer__price--text">Custom quote</p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-user-check" />
                    </svg>
                    3 logo concepts
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 21 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-chart-column" />
                    </svg>
                    Brand guidelines
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Color palette &amp; typography{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        A selection of colors and fonts that defines your brand’s visual DNA.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-globe" />
                    </svg>
                    Social media banners{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        Visuals sized correctly for LinkedIn, Instagram and Facebook.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-globe" />
                    </svg>
                    Mockups{' '}
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        Realistic mockups to visualize your identity on your physical and digital materials.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-globe" />
                    </svg>
                    Templates (posts / stories…)
                    <span className="pcard-offer__tip">
                      <svg
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pcard-offer__info"
                        aria-hidden="true"
                      >
                        <path d="M464 256A208 208 0 1 0 48 256a208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256zm169.8-90.7c7.9-22.3 29.1-37.3 52.8-37.3l58.3 0c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24l0-13.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1l-58.3 0c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                      </svg>
                      <span className="pcard-offer__tooltip">
                        Ready-to-use Canva / Figma templates for your Instagram, Facebook and LinkedIn posts.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-id-card" />
                    </svg>
                    Business cards
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-file-lines" />
                    </svg>
                    Flyers / menus
                  </li>
                </ul>
                <a href={CONTACT.calendly} target="_blank" rel="noopener" className="pcard-offer__cta">
                  <Icon name="calendar-check" />
                  Book a meeting
                </a>
              </article>
            </div>
          </div>
        </section>
        {/* ============ FAQ ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <header className="expertise-faq__head">
              <span className="expertise-faq__eyebrow">Frequently asked questions</span>
              <h2 className="expertise-faq__title" id="faq-title">
                Everything you need to know about visual identity design in Paris
              </h2>
              <p className="expertise-faq__intro">
                The questions our SMB, startup and brand clients ask most before starting a branding project.
              </p>
            </header>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How much does a complete visual identity cost in Paris?{' '}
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
                    At Kameo, branding starts at <strong>€499 excl. VAT</strong> (logo + essential guidelines), and{' '}<strong>€999 excl. VAT</strong> for complete branding (extended guidelines, variations, social media banners). For a full brand redesign or naming, we draw up a custom quote after the discovery call. Interest-free payment in 3 installments is available above €3,000 excl. VAT.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long does it take to create a brand identity?{' '}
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
                    14 to 28 days depending on complexity: 14 days for an essential identity (logo + guidelines), 21 to 28 days for complete branding with variations and a graphic system. Timelines are{' '}<strong>committed in writing in the quote</strong>, with step-by-step approvals (moodboards, logo concepts, finalization).
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What exactly do the delivered brand guidelines include?{' '}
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
                    You receive: <strong>native files</strong> (Illustrator, Figma) +{' '}<strong>final exports</strong> (PNG, SVG, PDF, EPS), <strong>usage guidelines</strong>{' '}(typography, palette, spacing, variations) as a PDF, plus the key variations (business card, email signature, LinkedIn / Instagram / Facebook banners in the right format). Everything is{' '}<strong>transferred to you with no hidden license</strong>.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Are you a Paris-based branding agency? Do you work remotely?{' '}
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
                    Kameo’s address is in Paris, at 6 rue des Pâtures (Paris 16<sup>th</sup>), and we work with all our clients <strong>by video call</strong>: immersion workshops and presentations, for clients in Paris and the Île-de-France region as well as elsewhere in France and abroad.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How many logo concepts will you present?{' '}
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
                    Depending on the package: <strong>2 logo concepts</strong> for Essential Branding,{' '}<strong>3 concepts</strong> for Complete Branding. Each concept comes with a{' '}<strong>strategic rationale</strong> (intent, references, positioning). You choose a direction, then we refine it until final approval, with unlimited revisions on the selected version.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can I order just a logo, without the brand guidelines?{' '}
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
                    Technically yes, but we strongly advise against it. A logo on its own, without a consistent graphic system (typography, palette, variations), loses 80% of its impact as soon as it is used out of context. Our essential package at <strong>€499 excl. VAT includes a logo + minimal guidelines</strong> to ensure visual consistency from day one.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="expertise-outro">
          <div className="container">
            <h2 className="expertise-outro__title">What comes after a visual identity?</h2>
            <p className="expertise-outro__text">
              A well-defined brand deserves a platform that serves it. We also design the websites and tools that bring it to life.
            </p>
            <ul className="expertise-outro__links">
              <li>
                <Link href="/en/wordpress-website-design/">designing your WordPress website</Link>
              </li>
              <li>
                <Link href="/en/wordpress-agency-paris/">our WordPress expertise</Link>
              </li>
              <li>
                <Link href="/en/portfolio/">our portfolio</Link>
              </li>
            </ul>
            <a
              href="https://calendly.com/contact-agence-kameo/30min"
              target="_blank"
              rel="noopener"
              className="btn btn--primary"
            >
              Book a 30-minute call
              <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                <use href="/icons.svg#i-solid-arrow-right" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'expertises-branding', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
