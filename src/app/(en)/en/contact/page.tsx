import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/ContactForm';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';

/* Version anglaise de /contact/ (src/app/(site)/contact/page.tsx). Le formulaire détecte seul la langue. */

const PATH = '/en/contact/';
const TITLE = 'Contact Kameo, GEO and Web Agency in Paris | Quote Within 24 Hours';
const DESCRIPTION =
  'Contact Kameo, a GEO and web agency in Paris: free quote within 24 hours for your GEO, website, branding or motion project. Email, phone or video call.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Contact', path: '/en/contact/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const SocialArrow = () => (
  <span className="contact__social-arrow">
    <svg viewBox="0 0 16 16" width="11" height="11" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 12 L12 4 M6 4 H12 V10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export default function ContactPageEn() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />

      <main id="main">
        {/* ============ CONTACT ============ */}
        <section className="contact">
          <div className="container contact__grid">
            {/* Colonne gauche, infos */}
            <div className="contact__info">
              <span className="contact__eyebrow">
                <span className="contact__bracket contact__bracket--tl" aria-hidden="true" />
                Contact <span className="contact__bracket contact__bracket--br" aria-hidden="true" />
              </span>
              <h1 className="contact__title">Let’s work together</h1>
              <p className="contact__desc">
                Get in touch and let’s explore how we can bring your ideas to life, whether you are ready to start or
                simply have questions.
              </p>
              <a href="tel:+33662379985" className="contact__phone">
                +33 6 62 37 99 85
              </a>
              <a href="mailto:contact@agence-kameo.fr" className="contact__email">
                contact@agence-kameo.fr
              </a>
              <p className="contact__subdesc">Email us or give us a call, in English or French: we will be happy to help!</p>
              <div className="contact__socials">
                <a
                  href="https://www.instagram.com/agence_kameo/"
                  target="_blank"
                  rel="noopener"
                  className="contact__social"
                >
                  <SocialArrow />
                  Instagram{' '}
                </a>
                <a
                  href="https://www.linkedin.com/company/agence-kameo/"
                  target="_blank"
                  rel="noopener"
                  className="contact__social"
                >
                  <SocialArrow />
                  LinkedIn{' '}
                </a>
              </div>
            </div>
            {/* Colonne droite, formulaire */}
            <div className="contact__form-col">
              <ContactForm />
              {/* Informations pratiques */}
              <div className="cinfo">
                <div className="cinfo__item">
                  <span className="cinfo__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-map-location-dot" />
                    </svg>
                  </span>
                  <div>
                    <span className="cinfo__label">Registered office</span>
                    <p className="cinfo__value">6 rue des Pâtures, 75016 Paris</p>
                  </div>
                </div>
                <div className="cinfo__item">
                  <span className="cinfo__icon" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-earth-europe" />
                    </svg>
                  </span>
                  <div>
                    <span className="cinfo__label">Contact hours</span>
                    <p className="cinfo__value">Monday to Friday (9:00 a.m. - 5:00 p.m.)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ============ MAP (Google Maps, chargée à l'approche) ============ */}
        <section className="contact-map" aria-label="Kameo location">
          <div className="container">
            <iframe
              src="https://www.google.com/maps?q=6%20rue%20des%20P%C3%A2tures%2C%2075016%20Paris&output=embed"
              width="100%"
              height="380"
              style={{ border: '0', borderRadius: '16px', display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kameo, 6 rue des Pâtures, 75016 Paris"
            />
          </div>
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
