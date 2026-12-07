'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import MobileNav, { hrefEn, langSwitch } from './MobileNav';
import { CONTACT } from '@/lib/site';
import { auditsGeo, euros, plansGeo, prixDuJour } from '@/content/geo';
import { langOf, toFr } from '@/lib/i18n';

/* Navigation flottante pilule + mega menus GEO, Web et Image de marque (header.php + js/main.js). */

const WEB_SLUGS = [
  'agence-wordpress-paris', 'creation-site-wordpress', 'refonte-wordpress', 'maintenance-wordpress',
  'developpement-sur-mesure', 'creation-site-ecommerce', 'creation-marketplace', 'creation-crm-sur-mesure',
  'creation-saas-ia', 'realisations',
];
const MARQUE_SLUGS = ['expertises-branding', 'expertises-motion'];
/* Entrée « GEO » du menu, placée en premier depuis le recentrage de Kameo sur le GEO (09/11/2026). */
const GEO_SLUGS = ['agence-geo', 'audit-geo', 'accompagnement-geo', 'glossaire-geo', 'test-visibilite-ia'];
type Menu = 'geo' | 'web' | 'marque' | null;

/* Version anglaise (/en/) : prix au format anglais (€650). */
const eurosEn = (n: number) => '€' + n.toLocaleString('en-US');

/** Slug courant au sens de header.php : front-page, slug de page, « realisations » ou « blog ». */
export function currentSlug(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean);
  if (seg.length === 0) return 'front-page';
  if (seg[0] === 'realisations') return 'realisations';
  if (seg[0] === 'blog') return 'blog';
  return seg[0];
}

export default function Header() {
  const pathname = usePathname() || '/';
  const en = langOf(pathname) === 'en';
  // Page anglaise : lien actif calculé sur la page française correspondante
  const slug = currentSlug(en ? toFr(pathname) ?? pathname : pathname);
  const h = (p: string) => (en ? hrefEn(p) : p);
  const sw = langSwitch(pathname);
  const [openMenu, setOpenMenu] = useState<Menu>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const active = (s: string) => (s === slug ? ' nav__link--active' : '');

  // Nouvelle page : on referme menus et tiroir (le thème rechargeait la page)
  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  // Ombre de la nav au scroll, rAF + diff check
  useEffect(() => {
    let ticking = false;
    let last = window.scrollY > 20;
    setScrolled(last);
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const s = window.scrollY > 20;
        if (s !== last) {
          setScrolled(s);
          last = s;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mega menu : clic extérieur et Escape ferment ; Escape ferme aussi le tiroir
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Fermeture du tiroir au passage en desktop (> 960 px)
  useEffect(() => {
    let lastW: number | null = null;
    let ticking = false;
    const onResize = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const w = window.innerWidth;
        if (lastW !== null && w > 960 && lastW <= 960) setDrawerOpen(false);
        lastW = w;
        ticking = false;
      });
    };
    const init = () => (lastW = window.innerWidth);
    const idle = typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(init) : window.setTimeout(init, 250);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
    };
  }, []);

  const openSub = (m: Exclude<Menu, null>) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(m);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 150);
  };
  const toggle = (m: Exclude<Menu, null>) => (e: React.MouseEvent) => {
    e.stopPropagation();
    if (openMenu === m) setOpenMenu(null);
    else openSub(m);
  };

  return (
    <header className={'nav-wrap' + (scrolled ? ' is-scrolled' : '')} id="header">
      <div className="nav">
        <Link href={h('/')} className="nav__logo" aria-label={en ? 'Kameo, Home' : 'Kameo, Accueil'}>
          <img
            src="/images/hero.webp"
            srcSet="/images/hero-mobile.webp 200w, /images/hero.webp 400w"
            sizes="(max-width: 768px) 200px, 400px"
            alt="Kameo"
            className="nav__logo-img"
            width="400"
            height="126"
            fetchPriority="high"
          />
        </Link>
        <nav ref={navRef} className="nav__links" aria-label={en ? 'Main navigation' : 'Navigation principale'}>
          <Link href={h('/')} className={'nav__link' + active('front-page')}>
            {en ? 'Home' : 'Accueil'}
          </Link>
          <div
            className={'nav__sub' + (openMenu === 'geo' ? ' is-open' : '')}
            data-sub=""
            onMouseEnter={() => openSub('geo')}
            onMouseLeave={scheduleClose}
          >
            <button
              className={'nav__link nav__link--has-sub' + (GEO_SLUGS.includes(slug) ? ' nav__link--active' : '')}
              type="button"
              aria-expanded={openMenu === 'geo' ? 'true' : 'false'}
              aria-haspopup="true"
              data-sub-trigger=""
              onClick={toggle('geo')}
            >
              GEO <Icon name="chevron-down" />
            </button>
            <div className="mega-menu" role="menu" aria-label="GEO">
              <p className="mega-menu__label">{en ? 'GEO · AI search visibility' : 'GEO · visibilité dans les IA'}</p>
              <div className="mega-group">
                <Link href={h('/agence-geo/')} className="mega-item" role="menuitem">
                  <span className="mega-item__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3.5 21l1.4-4.6A8.5 8.5 0 1 1 21 12z" />
                      <path d="M12.5 7.8l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" />
                    </svg>
                  </span>
                  <div className="mega-item__body">
                    <strong className="mega-item__title">{en ? 'GEO agency' : 'Agence GEO'}</strong>
                    <p className="mega-item__desc">
                      {en ? 'Get cited and recommended by ChatGPT, Gemini and other AI tools' : 'Être cité et recommandé par ChatGPT, Gemini et les IA'}
                    </p>
                  </div>
                </Link>
                <div className="mega-group__sub">
                  <MegaSub
                    href={h('/audit-geo/')}
                    title={en ? `GEO audit · from ${eurosEn(auditsGeo()[0].price)} excl. VAT` : `Audit GEO · dès ${euros(auditsGeo()[0].price)} HT`}
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M8.5 13v-1.5M11 13V9M13.5 13v-2.5" />
                  </MegaSub>
                  <MegaSub
                    href={h('/accompagnement-geo/')}
                    title={
                      en
                        ? `Monthly GEO plan · from ${eurosEn(prixDuJour(plansGeo()[0]))} excl. VAT/month`
                        : `Accompagnement GEO · dès ${euros(prixDuJour(plansGeo()[0]))} HT/mois`
                    }
                  >
                    <polyline points="3 17 9 11 13 15 21 7" />
                    <polyline points="15 7 21 7 21 13" />
                  </MegaSub>
                  <MegaSub href={h('/test-visibilite-ia/')} title={en ? 'Free test: your visibility in AI answers' : 'Test gratuit : votre visibilité dans les IA'}>
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </MegaSub>
                </div>
              </div>
              <Link href={h('/agence-geo/#ressources')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                    <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
                    <path d="M9 8h7M9 12h5" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">{en ? 'GEO guides' : 'Guides GEO'}</strong>
                  <p className="mega-item__desc">
                    {en ? 'ChatGPT, pricing, tracking, WordPress, local businesses… (in French)' : 'ChatGPT, prix, mesure, WordPress, entreprises locales…'}
                  </p>
                </div>
              </Link>
              <Link href={h('/glossaire-geo/')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 6h13M8 12h13M8 18h13" />
                    <circle cx="3.5" cy="6" r="1" fill="currentColor" stroke="none" />
                    <circle cx="3.5" cy="12" r="1" fill="currentColor" stroke="none" />
                    <circle cx="3.5" cy="18" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">{en ? 'GEO glossary' : 'Glossaire GEO'}</strong>
                  <p className="mega-item__desc">{en ? 'AI SEO terms, explained simply' : 'Les mots du référencement IA, expliqués simplement'}</p>
                </div>
              </Link>
            </div>
          </div>
          <div
            className={'nav__sub' + (openMenu === 'web' ? ' is-open' : '')}
            data-sub=""
            onMouseEnter={() => openSub('web')}
            onMouseLeave={scheduleClose}
          >
            <button
              className={'nav__link nav__link--has-sub' + (WEB_SLUGS.includes(slug) ? ' nav__link--active' : '')}
              type="button"
              aria-expanded={openMenu === 'web' ? 'true' : 'false'}
              aria-haspopup="true"
              data-sub-trigger=""
              onClick={toggle('web')}
            >
              Web <Icon name="chevron-down" />
            </button>
            <div className="mega-menu" role="menu" aria-label="Web">
              <p className="mega-menu__label">{en ? 'Web design and development' : 'Création et développement web'}</p>
              <div className="mega-group">
                <Link href={h('/agence-wordpress-paris/')} className="mega-item" role="menuitem">
                  <span className="mega-item__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="16" rx="2.5" />
                      <path d="M3 9h18" />
                      <circle cx="6.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
                      <circle cx="8.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
                      <circle cx="10.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
                      <path d="M9.5 13l-2 2 2 2M14.5 13l2 2-2 2" />
                    </svg>
                  </span>
                  <div className="mega-item__body">
                    <strong className="mega-item__title">{en ? 'WordPress agency in Paris' : 'Agence WordPress Paris'}</strong>
                    <p className="mega-item__desc">
                      {en ? 'WordPress website design, redesign and maintenance' : 'Création, refonte et maintenance de sites WordPress'}
                    </p>
                  </div>
                </Link>
                <div className="mega-group__sub">
                  <MegaSub href={h('/creation-site-wordpress/')} title={en ? 'WordPress website design' : 'Création de site WordPress'}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M8 13h6M8 17h4" />
                  </MegaSub>
                  <MegaSub href={h('/refonte-wordpress/')} title={en ? 'WordPress website redesign' : 'Refonte site WordPress'}>
                    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
                    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                    <polyline points="21 3 21 8 16 8" />
                    <polyline points="3 21 3 16 8 16" />
                  </MegaSub>
                  <MegaSub href={h('/maintenance-wordpress/')} title={en ? 'WordPress maintenance' : 'Maintenance WordPress'}>
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </MegaSub>
                </div>
              </div>
              <div className="mega-group">
                <Link href={h('/developpement-sur-mesure/')} className="mega-item" role="menuitem">
                  <span className="mega-item__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                      <line x1="14" y1="4" x2="10" y2="20" />
                    </svg>
                  </span>
                  <div className="mega-item__body">
                    <strong className="mega-item__title">{en ? 'Custom development' : 'Développement sur-mesure'}</strong>
                    <p className="mega-item__desc">{en ? 'E-commerce, marketplaces, CRM, AI-powered SaaS' : 'E-commerce, marketplace, CRM, SaaS avec IA'}</p>
                  </div>
                </Link>
                <div className="mega-group__sub">
                  <MegaSub href={h('/creation-site-ecommerce/')} title={en ? 'E-commerce website development' : 'Création de site e-commerce'}>
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </MegaSub>
                  <MegaSub href={h('/creation-marketplace/')} title={en ? 'Marketplace development' : 'Création de marketplace'}>
                    <path d="M3 9l1-4h16l1 4" />
                    <path d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9" />
                    <path d="M3 9h18" />
                    <path d="M8 13h8" />
                  </MegaSub>
                  <MegaSub href={h('/creation-crm-sur-mesure/')} title={en ? 'Custom CRM development' : 'Création de CRM sur-mesure'}>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </MegaSub>
                  <MegaSub href={h('/creation-saas-ia/')} title={en ? 'AI SaaS development' : 'Création de SaaS IA'}>
                    <path d="M12 2a4 4 0 0 0-4 4v2a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4v2a4 4 0 0 0 8 0v-2a4 4 0 0 0 4-4v-2a4 4 0 0 0-4-4V6a4 4 0 0 0-4-4z" />
                    <path d="M9 10h.01M15 10h.01" />
                    <path d="M9 15c.5.5 1.5 1 3 1s2.5-.5 3-1" />
                  </MegaSub>
                </div>
              </div>
              <Link href={h('/realisations/')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">{en ? 'Portfolio' : 'Réalisations'}</strong>
                  <p className="mega-item__desc">{en ? 'Websites, online stores and apps we have delivered' : 'Sites, e-commerce et applications livrés'}</p>
                </div>
              </Link>
              <Link href={h('/realisations/wordpress/')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="16" rx="2.5" />
                    <circle cx="8.5" cy="9.5" r="1.5" />
                    <path d="M21 16l-5-5-9 9" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">{en ? 'WordPress portfolio' : 'Portfolio WordPress'}</strong>
                  <p className="mega-item__desc">{en ? 'Our WordPress websites and WooCommerce stores' : 'Nos sites WordPress et boutiques WooCommerce'}</p>
                </div>
              </Link>
            </div>
          </div>
          <div
            className={'nav__sub' + (openMenu === 'marque' ? ' is-open' : '')}
            data-sub=""
            onMouseEnter={() => openSub('marque')}
            onMouseLeave={scheduleClose}
          >
            <button
              className={'nav__link nav__link--has-sub' + (MARQUE_SLUGS.includes(slug) ? ' nav__link--active' : '')}
              type="button"
              aria-expanded={openMenu === 'marque' ? 'true' : 'false'}
              aria-haspopup="true"
              data-sub-trigger=""
              onClick={toggle('marque')}
            >
              {en ? 'Brand identity ' : 'Image de marque '}<Icon name="chevron-down" />
            </button>
            <div className="mega-menu" role="menu" aria-label={en ? 'Brand identity' : 'Image de marque'}>
              <p className="mega-menu__label">{en ? 'Brand identity' : 'Image de marque'}</p>
              <Link href={h('/expertises-branding/')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a9 9 0 1 0 0 18 2 2 0 0 0 2-2v-.5a1.5 1.5 0 0 1 1.5-1.5H18a3 3 0 0 0 3-3 9 9 0 0 0-9-11z" />
                    <circle cx="7.5" cy="11" r="1.1" fill="currentColor" stroke="none" />
                    <circle cx="11" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
                    <circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
                    <circle cx="17.5" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">Branding</strong>
                  <p className="mega-item__desc">
                    {en ? 'Visual identity design (logo, brand guidelines, banners…)' : 'Conception d’identité visuelle (Logo, Charte graphique, Bannière…)'}
                  </p>
                </div>
              </Link>
              <Link href={h('/expertises-motion/')} className="mega-item" role="menuitem">
                <span className="mega-item__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.5" y="7" width="13" height="10" rx="2" />
                    <path d="M15.5 10.5 L21.5 7.5 L21.5 16.5 L15.5 13.5 Z" />
                  </svg>
                </span>
                <div className="mega-item__body">
                  <strong className="mega-item__title">{en ? 'Motion design / Trailers' : 'Motion design / Trailer'}</strong>
                  <p className="mega-item__desc">
                    {en ? 'Animated videos and striking trailers that bring your projects to life' : 'Animations vidéo et trailers percutants pour donner vie à vos projets'}
                  </p>
                </div>
              </Link>
            </div>
          </div>
          <Link href={h('/notre-agence/')} className={'nav__link' + active('notre-agence')}>
            {en ? 'About us' : 'Notre agence'}
          </Link>
          <Link href={h('/contact/')} className={'nav__link' + active('contact')}>
            Contact
          </Link>
        </nav>
        {/* Sélecteur de langue : visible sur ordinateur et dans la pilule sur téléphone */}
        <a href={sw.href} hrefLang={sw.hrefLang} lang={sw.hrefLang} className="nav__link nav__lang" aria-label={sw.ariaLabel}>
          {sw.label}
        </a>
        <a href={CONTACT.calendly} target="_blank" rel="noopener" className="nav__cta">
          {en ? 'Book a call ' : 'Prendre rdv '}<Icon name="arrow-up-right-from-square" />
        </a>
        <button
          className={'nav__burger' + (drawerOpen ? ' is-open' : '')}
          id="burger"
          aria-label={en ? 'Open menu' : 'Ouvrir le menu'}
          aria-expanded={drawerOpen ? 'true' : 'false'}
          onClick={() => setDrawerOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <MobileNav open={drawerOpen} onClose={() => setDrawerOpen(false)} pathname={pathname} />
    </header>
  );
}

function MegaSub({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mega-sub" role="menuitem">
      <span className="mega-sub__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {children}
        </svg>
      </span>
      <span className="mega-sub__title">{title}</span>
    </Link>
  );
}
