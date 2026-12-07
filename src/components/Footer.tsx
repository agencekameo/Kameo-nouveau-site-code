import Link from 'next/link';
import CookieSettingsLink from './consent/CookieSettingsLink';
import Icon from './Icon';
import LaFabriqueBadge from './LaFabriqueBadge';
import { CLIENT_LOGOS, logoSrc } from '@/lib/clients';
import { enHref, type Lang } from '@/lib/i18n';
import { CONTACT, SOCIAL } from '@/lib/site';

/* CTA + watermark + colonnes + légal (footer.php). Version anglaise : <Footer lang="en" />, liens vers les pages
   anglaises (le blog reste en français). */

function CtaLogos({ clone }: { clone?: boolean }) {
  // Le marquee boucle sur deux copies de la liste ; la copie est masquée aux lecteurs d'écran.
  return (
    <>
      {CLIENT_LOGOS.map((l) => (
        <div className="cta__logo" key={l.name + (clone ? '-c' : '')} aria-hidden={clone ? 'true' : undefined}>
          <img loading="lazy" width={l.w} height="180" src={logoSrc(l.name)} alt={l.name} />
        </div>
      ))}
    </>
  );
}

/** Lien vers la page anglaise d'une page française, ancre comprise. */
const hrefEn = (p: string) => {
  const i = p.indexOf('#');
  return i < 0 ? enHref(p) : enHref(p.slice(0, i)) + p.slice(i);
};

export default function Footer({ lang = 'fr' }: { lang?: Lang } = {}) {
  const en = lang === 'en';
  const h = (p: string) => (en ? hrefEn(p) : p);
  return (
    <footer className="footer">
      <div className="container">
        <div className="cta__content">
          <span className="cta__eyebrow">
            <span className="cta__bracket cta__bracket--tr" aria-hidden="true" />
            {en ? 'Book a call ' : 'Réserver un appel '}<span className="cta__bracket cta__bracket--bl" aria-hidden="true" />
          </span>
          <h2 className="cta__title">
            {en ? 'Let’s talk about your growth ' : 'Discutons de votre croissance '}<br />
            {en ? 'over a virtual coffee' : 'autour d’un café virtuel'}
          </h2>
          <p className="cta__text">
            {en
              ? 'Schedule a free discovery call to discuss strategy, goals and growth opportunities.'
              : 'Planifiez un appel découverte gratuit pour discuter stratégie, objectifs et opportunités de croissance.'}
          </p>
          <div className="cta__logos-viewport" aria-hidden="true">
            <div className="cta__logos-track" id="ctaLogosTrack">
              <CtaLogos />
              <CtaLogos clone />
            </div>
          </div>
          <a href={CONTACT.calendly} target="_blank" rel="noopener" className="cta__btn">
            <span>{en ? 'Book a meeting' : 'Prendre un rendez-vous'}</span>
            <span className="cta__btn-arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 12 L12 4 M6 4 H12 V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
          <span className="cta__badge">
            <span className="cta__dot" />
            {en ? 'Only 2 spots available' : 'Uniquement 2 places disponibles'}{' '}
          </span>
        </div>
      </div>
      <div className="footer__watermark" aria-hidden="true">
        Kameo
      </div>
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link href={h('/')} className="footer__logo" aria-label={en ? 'Kameo, Home' : 'Kameo, Accueil'}>
            <img
              loading="lazy"
              width="400"
              height="126"
              src="/images/hero.webp"
              srcSet="/images/hero-mobile.webp 200w, /images/hero.webp 400w"
              sizes="(max-width: 768px) 200px, 400px"
              alt="Kameo"
              className="footer__logo-img"
            />
          </Link>
          <p className="footer__tagline">
            {en
              ? 'GEO and web agency: a brand recommended by AI tools, websites that convert.'
              : 'Agence GEO et web : une marque recommandée par les IA, des sites qui convertissent.'}
          </p>
          <LaFabriqueBadge />
        </div>
        <div className="footer__col footer__col--geo">
          <p className="footer__col-title">GEO</p>
          <ul>
            <li>
              <Link href={h('/agence-geo/')}>{en ? 'GEO agency' : 'Agence GEO'}</Link>
            </li>
            <li>
              <Link href={h('/audit-geo/')}>{en ? 'GEO audit' : 'Audit GEO'}</Link>
            </li>
            <li>
              <Link href={h('/accompagnement-geo/')}>{en ? 'Monthly GEO plan' : 'Accompagnement GEO'}</Link>
            </li>
            <li>
              <Link href={h('/test-visibilite-ia/')}>{en ? 'Free AI visibility test' : 'Test de visibilité gratuit'}</Link>
            </li>
            <li>
              <Link href={h('/agence-geo/#ressources')}>{en ? 'GEO guides' : 'Guides GEO'}</Link>
            </li>
            <li>
              <Link href={h('/glossaire-geo/')}>{en ? 'GEO glossary' : 'Glossaire GEO'}</Link>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Menu</p>
          <ul>
            <li>
              <Link href={h('/notre-agence/')}>{en ? 'About us' : 'Notre agence'}</Link>
            </li>
            <li>
              <Link href={h('/benjamin-dayan/')}>{en ? 'Benjamin Dayan, founder' : 'Benjamin Dayan, fondateur'}</Link>
            </li>
            <li>
              <Link href={h('/contact/')}>Contact</Link>
            </li>
            <li>
              {en ? (
                // Blog en français : lien classique, la page se recharge en français
                <a href="/blog/" hrefLang="fr">
                  Blog (FR)
                </a>
              ) : (
                <Link href="/blog/">Blog</Link>
              )}
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="footer__col-title">Web</p>
          <ul>
            <li>
              <Link href={h('/agence-wordpress-paris/')}>{en ? 'WordPress agency' : 'Agence WordPress'}</Link>
            </li>
            <li>
              <Link href={h('/developpement-sur-mesure/')}>{en ? 'Custom development' : 'Développement sur-mesure'}</Link>
            </li>
            <li>
              <Link href={h('/realisations/')}>{en ? 'Portfolio' : 'Réalisations'}</Link>
            </li>
          </ul>
          <p className="footer__col-title footer__col-title--suite">{en ? 'Brand identity' : 'Image de marque'}</p>
          <ul>
            <li>
              <Link href={h('/expertises-branding/')}>Branding</Link>
            </li>
            <li>
              <Link href={h('/expertises-motion/')}>Motion design</Link>
            </li>
          </ul>
        </div>
        <div className="footer__col footer__col--nap">
          <p className="footer__col-title">{en ? 'Contact us' : 'Nous contacter'}</p>
          <address className="footer__nap">
            <p>
              {en ? 'Kameo, GEO and web agency' : 'Kameo, agence GEO et web'}
              <br />6 rue des Pâtures
              <br />
              75016 Paris
            </p>
            <p>
              <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplayIntl}</a>
              <br />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </address>
          <div className="footer__socials" aria-label={en ? 'Social media' : 'Réseaux sociaux'}>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener" aria-label={en ? 'Kameo on Instagram' : 'Instagram Kameo'}>
              <Icon name="brands instagram" />
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener" aria-label={en ? 'Kameo on LinkedIn' : 'LinkedIn Kameo'}>
              <Icon name="brands linkedin-in" />
            </a>
            <a href={SOCIAL.trustpilot} target="_blank" rel="noopener" aria-label={en ? 'Kameo on Trustpilot' : 'Trustpilot Kameo'}>
              <Icon name="star" />
            </a>
          </div>
        </div>
      </div>
      <div className="container footer__legal">
        <p>
          © {new Date().getFullYear()}
          {en ? ' Agence Kameo. All rights reserved.' : ' Agence Kameo. Tous droits réservés.'}
        </p>
        <div className="footer__legal-links">
          <Link href={h('/mentions-legales/')}>{en ? 'Legal notice' : 'Mentions légales'}</Link>
          <Link href={h('/politique-de-confidentialite/')}>{en ? 'Privacy policy' : 'Politique de confidentialité'}</Link>
          <CookieSettingsLink />
        </div>
      </div>
    </footer>
  );
}
