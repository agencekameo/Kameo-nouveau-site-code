'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import { CONTACT } from '@/lib/site';
import { enHref, isEnPath, langOf, switchPath, toFr } from '@/lib/i18n';

/* Menu mobile en tiroir latéral — port de la section « Menu mobile » de js/main.js.
   Rendu dans <body> (portail) pour échapper au contexte d'empilement de .nav-wrap. */

type Item = { href: string; icon: string; text: string; match?: string[] };
type Sub = { href: string; icon: string; title: string; desc: string; match: string[] };

const MAIN: Item[] = [
  { href: '/', icon: 'fa-house', text: 'Accueil', match: ['index.html', '/', ''] },
  { href: '/notre-agence/', icon: 'fa-building', text: 'Notre agence', match: ['notre-agence'] },
];
/* GEO en premier (recentrage de Kameo sur le GEO, 09/11/2026). */
const GEO: Sub[] = [
  { href: '/agence-geo/', icon: 'fa-wand-magic-sparkles', title: 'Agence GEO', desc: 'Être cité par ChatGPT, Gemini et les IA', match: ['agence-geo'] },
  { href: '/audit-geo/', icon: 'fa-magnifying-glass-chart', title: 'Audit GEO', desc: 'Ce que les IA disent de vous', match: ['audit-geo'] },
  { href: '/accompagnement-geo/', icon: 'fa-arrow-trend-up', title: 'Accompagnement GEO', desc: 'Suivi mensuel, audit offert', match: ['accompagnement-geo'] },
  { href: '/test-visibilite-ia/', icon: 'fa-circle-check', title: 'Test gratuit', desc: 'Votre visibilité dans les IA en 10 questions', match: ['test-visibilite-ia'] },
  { href: '/agence-geo/#ressources', icon: 'fa-file-lines', title: 'Guides GEO', desc: 'ChatGPT, prix, mesure, WordPress…', match: [] },
  { href: '/glossaire-geo/', icon: 'fa-list-check', title: 'Glossaire GEO', desc: 'Les mots du référencement IA', match: ['glossaire-geo'] },
];
const WEB: Sub[] = [
  { href: '/agence-wordpress-paris/', icon: 'fa-desktop', title: 'Agence WordPress', desc: "Vue d'ensemble de notre offre", match: ['agence-wordpress-paris', 'expertises-web'] },
  { href: '/creation-site-wordpress/', icon: 'fa-file-lines', title: 'Création WordPress', desc: 'Landing, vitrine, e-commerce sur-mesure', match: ['creation-site-wordpress'] },
  { href: '/refonte-wordpress/', icon: 'fa-arrows-rotate', title: 'Refonte WordPress', desc: 'Moderniser sans perdre votre SEO', match: ['refonte-wordpress'] },
  { href: '/maintenance-wordpress/', icon: 'fa-wrench', title: 'Maintenance WordPress', desc: 'Forfaits dès 79 € HT/mois', match: ['maintenance-wordpress'] },
  { href: '/developpement-sur-mesure/', icon: 'fa-code', title: 'Développement sur-mesure', desc: 'E-commerce, marketplace, CRM, SaaS IA', match: ['developpement-sur-mesure'] },
  { href: '/creation-site-ecommerce/', icon: 'fa-cart-shopping', title: 'Création e-commerce', desc: 'WooCommerce, Shopify, headless', match: ['creation-site-ecommerce'] },
  { href: '/creation-marketplace/', icon: 'fa-shop', title: 'Création marketplace', desc: 'Multi-vendeurs, Stripe Connect', match: ['creation-marketplace'] },
  { href: '/creation-crm-sur-mesure/', icon: 'fa-users-gear', title: 'CRM sur-mesure', desc: 'Alternative Salesforce / HubSpot', match: ['creation-crm-sur-mesure'] },
  { href: '/creation-saas-ia/', icon: 'fa-brain', title: 'SaaS avec IA', desc: 'Claude, GPT, RAG, multi-tenant', match: ['creation-saas-ia'] },
  { href: '/realisations/', icon: 'fa-table-cells', title: 'Réalisations', desc: 'Sites et applications livrés', match: ['realisations'] },
];
const MARQUE: Sub[] = [
  { href: '/expertises-branding/', icon: 'fa-palette', title: 'Branding', desc: 'Logo, Charte graphique…', match: ['expertises-branding'] },
  { href: '/expertises-motion/', icon: 'fa-film', title: 'Motion design', desc: 'Animations & trailers', match: ['expertises-motion'] },
];
const AFTER: Item[] = [
  { href: '/contact/', icon: 'fa-envelope', text: 'Contact', match: ['contact'] },
  { href: '/blog/', icon: 'fa-pen-nib', text: 'Blog', match: ['blog'] },
];
/* Version anglaise (/en/) : textes par lien français ; les liens mènent aux pages anglaises, le blog reste en français. */
const EN_TEXT: Record<string, [string, string?]> = {
  '/': ['Home'],
  '/notre-agence/': ['About us'],
  '/agence-geo/': ['GEO agency', 'Get cited by ChatGPT, Gemini and other AI tools'],
  '/audit-geo/': ['GEO audit', 'What AI tools say about you'],
  '/accompagnement-geo/': ['Monthly GEO plan', 'Monthly tracking, free audit included'],
  '/test-visibilite-ia/': ['Free test', 'Your AI visibility in 10 questions'],
  '/agence-geo/#ressources': ['GEO guides', 'ChatGPT, pricing, tracking, WordPress… (in French)'],
  '/glossaire-geo/': ['GEO glossary', 'AI SEO terms explained'],
  '/agence-wordpress-paris/': ['WordPress agency', 'An overview of our services'],
  '/creation-site-wordpress/': ['WordPress website design', 'Landing pages, showcase sites, custom e-commerce'],
  '/refonte-wordpress/': ['WordPress redesign', 'Modernize without losing your SEO'],
  '/maintenance-wordpress/': ['WordPress maintenance', 'Plans from €79 excl. VAT/month'],
  '/developpement-sur-mesure/': ['Custom development', 'E-commerce, marketplaces, CRM, AI SaaS'],
  '/creation-site-ecommerce/': ['E-commerce websites', 'WooCommerce, Shopify, headless'],
  '/creation-marketplace/': ['Marketplace development', 'Multi-vendor, Stripe Connect'],
  '/creation-crm-sur-mesure/': ['Custom CRM', 'An alternative to Salesforce / HubSpot'],
  '/creation-saas-ia/': ['AI-powered SaaS', 'Claude, GPT, RAG, multi-tenant'],
  '/realisations/': ['Portfolio', 'Websites and apps we have delivered'],
  '/expertises-branding/': ['Branding', 'Logo, brand guidelines…'],
  '/expertises-motion/': ['Motion design', 'Animations & trailers'],
  '/contact/': ['Contact'],
  '/blog/': ['Blog (FR)'],
};
/** Lien vers la page anglaise d'une page française, ancre comprise (/agence-geo/#ressources → /en/geo-agency/#ressources). */
export const hrefEn = (p: string) => {
  const i = p.indexOf('#');
  return i < 0 ? enHref(p) : enHref(p.slice(0, i)) + p.slice(i);
};
/** Sélecteur de langue (en-tête et menu mobile) : même page dans l'autre langue, à défaut l'accueil de l'autre langue.
 *  Lien classique (pas next/link) : la page se recharge et la balise <html lang> suit. */
export function langSwitch(pathname: string) {
  const en = isEnPath(pathname);
  return {
    href: switchPath(pathname),
    label: en ? 'FR' : 'EN',
    hrefLang: en ? 'fr' : 'en',
    ariaLabel: en ? 'Lire cette page en français' : 'Read this page in English',
  };
}

const itemEn = (it: Item): Item => ({ ...it, href: it.href === '/blog/' ? it.href : hrefEn(it.href), text: EN_TEXT[it.href]?.[0] ?? it.text });
const subEn = (s: Sub): Sub => ({ ...s, href: hrefEn(s.href), title: EN_TEXT[s.href]?.[0] ?? s.title, desc: EN_TEXT[s.href]?.[1] ?? s.desc });

/* Landing page one-page : liste des sections. */
const LP_LINKS: Item[] = [
  { href: '#benefices', icon: 'fa-bolt', text: 'Pourquoi Kameo' },
  { href: '#process', icon: 'fa-list-check', text: 'Notre processus' },
  { href: '#resultats', icon: 'fa-chart-line', text: 'Résultats' },
  { href: '#realisations', icon: 'fa-table-cells', text: 'Réalisations' },
  { href: '#tarifs', icon: 'fa-tag', text: 'Nos offres' },
  { href: '#avis', icon: 'fa-star', text: 'Avis clients' },
  { href: '#faq', icon: 'fa-circle-question', text: 'FAQ' },
  { href: '#rdv', icon: 'fa-envelope', text: 'Contact' },
];

function NavItem({ item, active, lp }: { item: Item; active: boolean; lp: boolean }) {
  const inner = (
    <>
      <span className="mnav__icon">
        <Icon name={item.icon} />
      </span>
      <span className="mnav__text">{item.text}</span>
      <Icon name="chevron-right" className="mnav__arrow" />
    </>
  );
  const className = 'mnav__item' + (active ? ' is-active' : '');
  return lp ? (
    <a href={item.href} className={className}>
      {inner}
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {inner}
    </Link>
  );
}

export default function MobileNav({
  open,
  onClose,
  pathname,
  variant = 'site',
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  variant?: 'site' | 'lp';
}) {
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<Element | null>(null);
  const lp = variant === 'lp';
  const en = langOf(pathname) === 'en';
  const sw = langSwitch(pathname);
  const main = en ? MAIN.map(itemEn) : MAIN;
  const geo = en ? GEO.map(subEn) : GEO;
  const web = en ? WEB.map(subEn) : WEB;
  const marque = en ? MARQUE.map(subEn) : MARQUE;
  const after = en ? AFTER.map(itemEn) : AFTER;

  useEffect(() => setMounted(true), []);

  // Focus : bouton fermer à l'ouverture, restitution à la fermeture (WCAG 2.4.3)
  useEffect(() => {
    if (!mounted) return;
    if (open) {
      lastFocused.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      const t = window.setTimeout(() => closeRef.current?.focus(), 50);
      const trap = (e: KeyboardEvent) => {
        if (e.key !== 'Tab' || !navRef.current) return;
        const f = navRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };
      document.addEventListener('keydown', trap);
      return () => {
        window.clearTimeout(t);
        document.removeEventListener('keydown', trap);
      };
    }
    document.body.style.overflow = '';
    const el = lastFocused.current as HTMLElement | null;
    if (el && typeof el.focus === 'function') el.focus();
    lastFocused.current = null;
  }, [open, mounted]);

  // Page anglaise : lien actif calculé sur la page française correspondante
  const matchPath = en ? toFr(pathname) ?? pathname : pathname;
  const currentSlug = (matchPath.split('/').filter(Boolean).pop() || 'index.html').replace(/\.html$/, '').toLowerCase();
  const isCurrent = useCallback(
    (match?: string[]) => !!match && match.some((m) => m.replace(/\.html$/, '').toLowerCase() === currentSlug),
    [currentSlug],
  );

  if (!mounted) return null;

  const onNavClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) onClose();
  };

  return createPortal(
    <>
      <div
        ref={navRef}
        className={'mobile-nav' + (open ? ' is-open' : '')}
        id="mobileNav"
        aria-hidden={open ? undefined : 'true'}
        inert={!open}
        onClick={onNavClick}
      >
        <div className="mobile-nav__header">
          {lp ? (
            <a href="#cin-hero" className="mobile-nav__brand">
              <img src="/images/hero.webp" alt="Kameo" width="400" height="126" />
            </a>
          ) : (
            <Link href={en ? '/en/' : '/'} className="mobile-nav__brand">
              <img src="/images/hero.webp" alt="Kameo" width="400" height="126" />
            </Link>
          )}
          {!lp && (
            <a href={sw.href} hrefLang={sw.hrefLang} lang={sw.hrefLang} className="nav__link nav__lang" aria-label={sw.ariaLabel}>
              {sw.label}
            </a>
          )}
          <button
            ref={closeRef}
            type="button"
            className="mobile-nav__close"
            aria-label={en ? 'Close menu' : 'Fermer le menu'}
            onClick={onClose}
          >
            <Icon name="xmark" />
          </button>
        </div>
        <div className="mobile-nav__body">
          {(lp ? LP_LINKS : main).map((it) => (
            <NavItem key={it.href} item={it} active={isCurrent(it.match)} lp={lp} />
          ))}
          {!lp && (
            <>
              <div className="mnav__sep" />
              <span className="mnav__label">{en ? 'GEO · AI search visibility' : 'GEO · visibilité dans les IA'}</span>
              <div className="mnav__sub">
                {geo.map((s) => (
                  <Link key={s.href} href={s.href} className={'mnav__sub-item' + (isCurrent(s.match) ? ' is-active' : '')}>
                    <span className="mnav__sub-icon">
                      <Icon name={s.icon} />
                    </span>
                    <span className="mnav__sub-body">
                      <strong className="mnav__sub-title">{s.title}</strong>
                      <span className="mnav__sub-desc">{s.desc}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mnav__sep" />
              <span className="mnav__label">Web</span>
              <div className="mnav__sub">
                {web.map((s) => (
                  <Link key={s.href} href={s.href} className={'mnav__sub-item' + (isCurrent(s.match) ? ' is-active' : '')}>
                    <span className="mnav__sub-icon">
                      <Icon name={s.icon} />
                    </span>
                    <span className="mnav__sub-body">
                      <strong className="mnav__sub-title">{s.title}</strong>
                      <span className="mnav__sub-desc">{s.desc}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mnav__sep" />
              <span className="mnav__label">{en ? 'Brand identity' : 'Image de marque'}</span>
              <div className="mnav__sub">
                {marque.map((s) => (
                  <Link key={s.href} href={s.href} className={'mnav__sub-item' + (isCurrent(s.match) ? ' is-active' : '')}>
                    <span className="mnav__sub-icon">
                      <Icon name={s.icon} />
                    </span>
                    <span className="mnav__sub-body">
                      <strong className="mnav__sub-title">{s.title}</strong>
                      <span className="mnav__sub-desc">{s.desc}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mnav__sep" />
              {after.map((it) => (
                // Page anglaise : le blog (français) s'ouvre par un lien classique, la page se recharge en français
                <NavItem key={it.href} item={it} active={isCurrent(it.match)} lp={en && it.href === '/blog/'} />
              ))}
            </>
          )}
        </div>
        <div className="mobile-nav__footer">
          <a href={CONTACT.calendly} target="_blank" rel="noopener" className="btn btn--primary">
            {en ? 'Book a call\u00a0' : 'Prendre rdv\u00a0'}
            <Icon name="arrow-right" />
          </a>
        </div>
      </div>
      <div className={'mobile-nav-overlay' + (open ? ' is-open' : '')} onClick={onClose} />
    </>,
    document.body,
  );
}
