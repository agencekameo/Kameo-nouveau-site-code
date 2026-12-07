import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import Icon from '@/components/Icon';
import { CONTACT, PROOF } from '@/lib/site';

const PATH = '/en/motion-design/';
const TITLE = 'Motion design agency in Paris: custom videos | Kameo';
const DESCRIPTION =
  'Motion design videos, trailers and animations created by our Paris motion agency. Brand films, teasers and motion branding for SMBs and brands.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Motion design', path: '/en/motion-design/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function MotionDesignPageEn() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />

      <main id="main">
        {/* ============ PAGE HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Motion <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Motion design agency in Paris: <br />
              <span className="page-hero__title-muted">custom animated video production</span>
            </h1>
            <p className="page-hero__text">
              Our motion design agency, based at an address in Paris 16<sup>th</sup>, creates animated videos and trailers that grab attention in seconds. From punchy teasers to polished brand films, every frame is designed to engage, persuade and turn your prospects into customers.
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
            <h2 className="sr-only">Why choose Kameo for your motion design</h2>
            <div className="features__wrap">
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-play" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Videos that captivate from the very first second</h3>
                </div>
                <p className="feature__text">
                  In a world where attention is measured in milliseconds, we craft videos designed to stop the scroll and catch the eye instantly. Every sequence is carefully paced to keep your audience engaged from the first frame to the last.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-film" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Visual storytelling that converts</h3>
                </div>
                <p className="feature__text">
                  A good video isn’t just beautiful: it tells a story that resonates. We build a clear, emotional and strategic visual narrative so your message reaches its audience, builds connection and drives action.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-mobile-screen-button" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Content adapted to every format</h3>
                </div>
                <p className="feature__text">
                  Instagram Reels, YouTube, TikTok ads, corporate presentations, landing pages… we adapt your content to every format you need, following each platform’s visual codes for maximum impact every time it airs.
                </p>
              </article>
              <article className="feature">
                <div className="feature__head">
                  <span className="feature__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                  </span>
                  <h3 className="feature__title">Motion branding consistent with your identity</h3>
                </div>
                <p className="feature__text">
                  Your visual identity comes to life. Colors, typography, tone of voice: we animate your visual universe consistently so every video is instantly recognizable and builds your brand awareness with every view.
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
                Our 4-step motion design process
              </h2>
              <p className="expertise-process__intro">
                From creative brief to video delivery, our Paris motion agency follows a proven method to deliver visual content that captures attention and converts.
              </p>
            </header>
            <ol className="expertise-process__steps">
              <li className="expertise-process__step">
                <span className="expertise-process__num">01</span>
                <h3 className="expertise-process__step-title">Brief &amp; storyboard</h3>
                <p className="expertise-process__step-text">
                  Scoping workshop: business goals, audience, tone, format. Scriptwriting and frame-by-frame storyboard creation.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">02</span>
                <h3 className="expertise-process__step-title">Art direction</h3>
                <p className="expertise-process__step-text">
                  Definition of the visual universe, color palette, animated typography and illustration style. Approval before production.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">03</span>
                <h3 className="expertise-process__step-title">Animation &amp; voice-over</h3>
                <p className="expertise-process__step-text">
                  Animation of graphic elements, voice-over integration (professional voice actors if needed) and custom sound design.
                </p>
              </li>
              <li className="expertise-process__step">
                <span className="expertise-process__num">04</span>
                <h3 className="expertise-process__step-title">Multi-format delivery</h3>
                <p className="expertise-process__step-text">
                  Export to the formats you need (16:9, 9:16 vertical for Reels/TikTok, 1:1 square). Distribution optimized for each platform.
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
                Quote within 24h, no commitment{' '}
              </span>
              <h2 className="pricing__title">Our motion design packages</h2>
              <p className="pricing__intro">
                Teaser, brand film, motion branding: every project is <strong>custom-quoted</strong> based on length, level of animation and the number of formats required. Interest-free payment in 3 installments above €3,000 excl. VAT.
              </p>
            </header>
            <div className="pricing__wrap">
              {/* Teaser & Reel */}
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-clapperboard" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Teaser &amp; reel</h3>
                <p className="pcard-offer__desc">
                  A short, punchy video to grab attention on social media and present your brand in seconds.
                </p>
                <div className="pcard-offer__price-block">
                  <p className="pcard-offer__price pcard-offer__price--text">Custom quote</p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file-video" />
                    </svg>
                    1 video (15 to 30 s)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 14 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Motion graphics
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-music" />
                    </svg>
                    Music &amp; sound design{' '}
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
                        Selection of a royalty-free soundtrack and professional audio mixing.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-mobile-screen-button" />
                    </svg>
                    Social media formats{' '}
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
                        9:16, 1:1 and 16:9 versions for Instagram, TikTok and YouTube.
                      </span>
                    </span>
                  </li>
                </ul>
                <a href={CONTACT.calendly} target="_blank" rel="noopener" className="pcard-offer__cta">
                  <Icon name="calendar-check" />
                  Book a meeting
                </a>
              </article>
              {/* Brand Film */}
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-film" />
                  </svg>
                </span>
                <div className="pcard-offer__title-row">
                  <h3 className="pcard-offer__title">Brand Film</h3>
                  <span className="pcard-offer__badge">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-fire" />
                    </svg>
                    Popular{' '}
                  </span>
                </div>
                <p className="pcard-offer__desc">
                  A polished brand film that tells your story, showcases your offer and builds trust with your prospects.
                </p>
                <div className="pcard-offer__price-block">
                  <p className="pcard-offer__price pcard-offer__price--text">Custom quote</p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file-video" />
                    </svg>
                    Up to 3 videos
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered in 21 days
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-list-check" />
                    </svg>
                    Storyboard included{' '}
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
                        Scene-by-scene outline of your video before production to validate the narrative.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Motion graphics
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-music" />
                    </svg>
                    Music &amp; sound design{' '}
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
                        Selection of a royalty-free soundtrack and professional audio mixing.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-mobile-screen-button" />
                    </svg>
                    Social media versions{' '}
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
                        Every version adapted to Instagram, TikTok, YouTube and LinkedIn formats.
                      </span>
                    </span>
                  </li>
                </ul>
                <a href={CONTACT.calendly} target="_blank" rel="noopener" className="pcard-offer__cta">
                  <Icon name="calendar-check" />
                  Book a meeting
                </a>
              </article>
              {/* Premium campaign */}
              <article className="pcard-offer pcard-offer--dark">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-crown" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Full campaign</h3>
                <p className="pcard-offer__desc">
                  A custom video strategy with dedicated support, from concept to distribution.
                </p>
                <div className="pcard-offer__price-block">
                  <p className="pcard-offer__price pcard-offer__price--text">Custom quote</p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file-video" />
                    </svg>
                    Unlimited videos
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Delivered on an agreed schedule
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-list-check" />
                    </svg>
                    Storyboard included{' '}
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
                        Scene-by-scene outline of your video before production to validate the narrative.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Motion graphics
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-music" />
                    </svg>
                    Music &amp; sound design{' '}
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
                        Selection of a royalty-free soundtrack and professional audio mixing.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-mobile-screen-button" />
                    </svg>
                    Social media versions{' '}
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
                        Every version adapted to Instagram, TikTok, YouTube and LinkedIn formats.
                      </span>
                    </span>
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-paintbrush" />
                    </svg>
                    Art direction
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-headset" />
                    </svg>
                    Dedicated support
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
                Everything you need to know about motion design in Paris
              </h2>
              <p className="expertise-faq__intro">
                The questions our SMB, startup and brand clients ask most before starting a video project.
              </p>
            </header>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How much does a motion design video cost in 2026?{' '}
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
                    The price depends on the <strong>format and level of animation</strong>. As a guide:{' '}<strong>teaser/reel</strong> of 30s from ~€1,200 excl. VAT, <strong>brand film</strong> of 60-90s between €3,000 and €6,000 excl. VAT, complete <strong>motion branding</strong> (intro + outro + social assets) on quote. Every project is precisely scoped during the discovery call to avoid any surprise quotes.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How long does it take to create a motion video?{' '}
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
                    14 to 21 days for a short teaser or reel, 28 to 42 days for a complete brand film (script + storyboard + animation + voice-over + editing). Timelines are committed in the quote, with{' '}<strong>approval milestones at every stage</strong> (storyboard, animatic, V1, final delivery).
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Which video formats are delivered?{' '}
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
                    We deliver your video in <strong>every format you need</strong> for your distribution channels: <strong>16:9 horizontal</strong> (YouTube, website, presentations),{' '}<strong>9:16 vertical</strong> (Instagram Reels, TikTok, Shorts, Stories),{' '}<strong>1:1 square</strong> (LinkedIn, Facebook feed). Versions with and without subtitles are included for social distribution.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Are voice-over and music included?{' '}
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
                    For brand films and trailers, yes: <strong>professional voice-over casting</strong> (French / English / other languages on request), <strong>commercially licensed music</strong> and custom{' '}<strong>sound design</strong> are included in the quote. For a purely visual teaser, music is optional. All rights are transferred to your brand, with no long-term royalties.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Are you a Paris-based motion design agency?{' '}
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
                    Kameo’s address is in Paris, at 6 rue des Pâtures (Paris 16<sup>th</sup>). Motion design is produced in-house by our designers, with no subcontracting, and we support clients in Paris, across France and internationally, <strong>by video call</strong>.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Can you adapt existing brand guidelines into motion design?{' '}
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
                    Of course, it’s actually a very common request. If you already have brand guidelines (logo, palette, typeface), our team <strong>extends them into motion</strong>: a consistent logo animation system, signature transitions, typographic behaviors, motion guidelines. You get <strong>motion branding</strong> that extends your static identity without betraying it.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="expertise-outro">
          <div className="container">
            <h2 className="expertise-outro__title">What comes after a brand film?</h2>
            <p className="expertise-outro__text">
              A well-defined brand deserves a platform that serves it. We also design the websites and tools that bring it to life.
            </p>
            <ul className="expertise-outro__links">
              <li>
                <Link href="/en/wordpress-website-design/">designing your WordPress website</Link>
              </li>
              <li>
                <Link href="/en/branding/">visual identity</Link>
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
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'expertises-motion', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
