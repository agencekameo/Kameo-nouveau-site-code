import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import GeoPromo from '@/components/geo/GeoPromo';
import { pageMetadata } from '@/lib/seo';
import { websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from './styles';
import { PROOF, TARIFS_WP_AU } from '@/lib/site';
import { pageInfo } from '@/content/pages';

const PATH = '/creation-site-wordpress/';
/* Bandeau « Mis à jour le … · Rédigé par … », comme sur /maintenance-wordpress/ (audit SEO et GEO du 03/12/2026) :
   date de la dernière vraie modification, celle de src/content/pages.ts. */
const MAJ = pageInfo(PATH)?.modified ?? new Date().toISOString();
const MAJ_TEXTE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' }).format(new Date(MAJ));
const TITLE = 'Création site WordPress Paris : 3 formats dès 1 299 € | Kameo';
const DESCRIPTION =
  'Création site WordPress à Paris : landing 1 299 €, vitrine 1 999 €, e-commerce 2 999,99 € HT. Elementor Pro ou thème codé, SEO inclus. Devis gratuit sous 24 h.';
const CRUMBS = [
  { name: 'Accueil', path: '/' },
  { name: 'Agence WordPress Paris', path: '/agence-wordpress-paris/' },
  { name: 'Création site WordPress', path: '/creation-site-wordpress/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function CreationSiteWordpressPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        {/* ============ HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              Création WordPress <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Création de site WordPress à Paris : <br />
              <span className="page-hero__title-muted">3 formats, prix transparents, livré rapide</span>
            </h1>
            <p className="page-hero__text">
              Kameo conçoit votre site WordPress sur-mesure à prix publics&nbsp;: landing page dès 1&nbsp;299&nbsp;€&nbsp;HT, site
              vitrine dès 1&nbsp;999&nbsp;€&nbsp;HT, e-commerce WooCommerce dès 2&nbsp;999,99&nbsp;€&nbsp;HT. Chaque site est construit
              avec Elementor Pro ou sur un thème codé, et pensé pour le SEO dès la stratégie. Devis détaillé sous 24 h,
              livraison en 14 jours à 1 mois selon le format.
            </p>
            <div className="expertise-trust" role="group" aria-label="Indicateurs de confiance">
              <span className="expertise-trust__item">
                <strong>★ 4,6/5</strong> sur Trustpilot · {PROOF.avisNombre} avis
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>50+ sites</strong> livrés depuis 2023
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Délais respectés à <strong>97 %</strong>
              </span>
            </div>
            <p style={{ margin: '14px 0 0', fontSize: '13px', opacity: 0.6 }}>
              Mis à jour le <time dateTime={MAJ.slice(0, 10)}>{MAJ_TEXTE}</time>
              <br />
              Rédigé par{' '}
              <Link href="/benjamin-dayan/" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
                Benjamin Dayan
              </Link>
              , fondateur de Kameo
            </p>
            <div className="page-hero__actions">
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="page-hero__btn"
              >
                Réserver mon brief gratuit{' '}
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
              <a href="#formats" className="page-hero__btn page-hero__btn--secondary">
                Voir les 3 formats{' '}
              </a>
            </div>
          </div>
        </section>
        {/* ============ POURQUOI NOUS (6 features création) ============ */}
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Pourquoi Kameo pour votre création</span>
              <h2 className="ccrea-why__title">Une création WordPress sans mauvaise surprise</h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-stopwatch" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Devis détaillé sous 24 h</h3>
                <p className="ccrea-why__text">
                  Après un brief de 30 minutes, vous recevez un devis chiffré avec périmètre fonctionnel, planning
                  précis et livrables détaillés. Tarif fixe, aucune zone grise.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-calendar-check" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Délai garanti à 97 %</h3>
                <p className="ccrea-why__text">
                  Notre équipe intégrée tient ses engagements. Sur 50+ projets livrés depuis 2023, 97 % l'ont été dans
                  le délai annoncé au devis. Pas d'intermédiaire : les deux dirigeants pilotent eux-mêmes les projets.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Design WordPress 100 % sur-mesure</h3>
                <p className="ccrea-why__text">
                  Pas de thème acheté : votre maquette Figma est construite avec Elementor Pro, ou sur un thème codé
                  quand le projet le demande. Un site rapide, sécurisé et que Google indexe sans friction.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">SEO natif dès la stratégie</h3>
                <p className="ccrea-why__text">
                  Audit mots-clés, architecture en silos, balisage Schema.org, Core Web Vitals 90+ : votre site
                  WordPress arrive prêt à ranker dès la mise en ligne. Pas de SEO bricolé à posteriori.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-graduation-cap" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Formation incluse</h3>
                <p className="ccrea-why__text">
                  Vous modifiez vous-même vos textes, images et pages, sans développeur. Formation visio d'1 h.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-handshake" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Zéro sous-traitance</h3>
                <p className="ccrea-why__text">
                  Design, développement, SEO et rédaction sont faits par la même équipe. Un seul interlocuteur, une responsabilité claire, des décisions rapides.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ 3 FORMATS ============ */}
        <section className="pricing" id="formats">
          <div className="container">
            <header className="pricing__head">
              <span className="pricing__badge">
                <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-check" />
                </svg>
                Tarifs transparents, sans devis surprise{' '}
              </span>
              <h2 className="pricing__title">Nos offres de création de site WordPress&nbsp;: landing page, site vitrine, e-commerce</h2>
              <p className="pricing__intro">
                Landing page dès <strong>1&nbsp;299 € HT</strong>, site vitrine dès <strong>1&nbsp;999 € HT</strong>,
                e-commerce dès <strong>2&nbsp;999,99 € HT</strong>. Échelonnement 3× sans frais au-delà de 3&nbsp;000 € HT.
                Tarifs hors taxes (TVA de 20&nbsp;% en plus) en vigueur au {TARIFS_WP_AU}, hors hébergement, nom de domaine
                et contenus photo ou vidéo.
              </p>
            </header>
            <div className="pricing__wrap">
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-file-lines" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">Landing page</h3>
                <p className="pcard-offer__desc">
                  Idéale pour créer ou refondre une page web qui capte l'attention et génère des résultats concrets
                  grâce à un design optimisé pour la conversion.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">À partir de</span>
                  <p className="pcard-offer__price">
                    1&nbsp;299 € <small>HT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                    1 page
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Livré en 14 jours
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Optimisation du référencement (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Adaptation mobile (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Design moderne &amp; épuré
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Animations dynamiques
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Rapport mensuel des statistiques
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Facile de prise en main
                  </li>
                </ul>
              </article>
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-heart" />
                  </svg>
                </span>
                <div className="pcard-offer__title-row">
                  <h3 className="pcard-offer__title">Site vitrine</h3>
                  <span className="pcard-offer__badge">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-fire" />
                    </svg>
                    Popular{' '}
                  </span>
                </div>
                <p className="pcard-offer__desc">
                  Conçu pour les entreprises qui souhaitent développer leur présence en ligne avec un site professionnel
                  alliant design et stratégie marketing.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">À partir de</span>
                  <p className="pcard-offer__price">
                    1&nbsp;999 € <small>/HT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                    Jusqu'à 5 pages
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Livré en 14 jours
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Optimisation du référencement (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Adaptation mobile (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Design moderne &amp; épuré
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Animations dynamiques
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Rapport mensuel des statistiques
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Facile de prise en main
                  </li>
                </ul>
              </article>
              <article className="pcard-offer">
                <span className="pcard-offer__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bag-shopping" />
                  </svg>
                </span>
                <h3 className="pcard-offer__title">E-commerce</h3>
                <p className="pcard-offer__desc">
                  Pensée pour les marques qui veulent vendre en ligne : catalogue produits, paiement sécurisé et
                  parcours d'achat optimisé pour maximiser vos conversions.
                </p>
                <div className="pcard-offer__price-block">
                  <span className="pcard-offer__from">À partir de</span>
                  <p className="pcard-offer__price">
                    2&nbsp;999,99 € <small>/HT</small>
                  </p>
                </div>
                <ul className="pcard-offer__list">
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-file" />
                    </svg>
                    Pages illimitées &amp; catalogue produits
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-clock" />
                    </svg>
                    Livré en 1 mois
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                    </svg>
                    Optimisation du référencement (SEO)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-credit-card" />
                    </svg>
                    Paiement sécurisé &amp; multi-devises
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                    </svg>
                    Adaptation mobile (responsive)
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-palette" />
                    </svg>
                    Design moderne &amp; épuré
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-chart-bar" />
                    </svg>
                    Rapport mensuel des statistiques
                  </li>
                  <li>
                    <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-regular-hand-point-up" />
                    </svg>
                    Gestion des stocks intuitive
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF DES 3 FORMULES ============ */}
        <section className="ccrea-compare">
          <div className="container">
            <header className="ccrea-compare__head">
              <h2 className="ccrea-compare__title">Le détail des 3 formules en un coup d'œil</h2>
            </header>
            <div className="ccrea-compare__wrap">
              <table className="ccrea-compare__table">
                <thead>
                  <tr>
                    <th scope="col">Inclusion</th>
                    <th scope="col">Landing</th>
                    <th scope="col">Vitrine</th>
                    <th scope="col">E-commerce</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Nombre de pages</th>
                    <td>1</td>
                    <td>5</td>
                    <td>Illimité + catalogue</td>
                  </tr>
                  <tr>
                    <th scope="row">Délai de livraison</th>
                    <td>14 jours</td>
                    <td>14 jours</td>
                    <td>1 mois</td>
                  </tr>
                  <tr>
                    <th scope="row">Thème WordPress sur-mesure</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Maquette Figma validée avant dev</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">SEO technique et éditorial inclus</th>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Blog pré-configuré</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">WooCommerce (paiement, stocks)</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Multilingue (WPML/Polylang)</th>
                    <td>Option</td>
                    <td>Option</td>
                    <td>Option</td>
                  </tr>
                  <tr>
                    <th scope="row">Formation à l'édition (visio 1 h)</th>
                    <td>
                      <span className="ccrea-compare__dash">—</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                    <td>
                      <span className="ccrea-compare__check">✓</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Support post-livraison</th>
                    <td>30 jours</td>
                    <td>30 jours</td>
                    <td>30 jours</td>
                  </tr>
                  <tr>
                    <th scope="row">Hébergement et nom de domaine</th>
                    <td>Non compris</td>
                    <td>Non compris</td>
                    <td>Non compris</td>
                  </tr>
                  <tr>
                    <th scope="row">Photos et vidéos</th>
                    <td>Non compris</td>
                    <td>Non compris</td>
                    <td>Non compris</td>
                  </tr>
                  <tr>
                    <th scope="row">À partir de (HT)</th>
                    <td>
                      <strong>1 299 €</strong>
                    </td>
                    <td>
                      <strong>1 999 €</strong>
                    </td>
                    <td>
                      <strong>2 999,99 €</strong>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Soit, TVA de 20&nbsp;% comprise (TTC)</th>
                    <td>1&nbsp;558,80&nbsp;€</td>
                    <td>2&nbsp;398,80&nbsp;€</td>
                    <td>3&nbsp;599,99&nbsp;€</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ BUDGET SUR 3 ANS ============ */}
        {/* Plan d'action GEO (02/12/2026) : « présenter sur la page de prix un devis type et le coût sur trois ans,
            maintenance comprise », « confirmer le caractère HT ou TTC » et « un encart sur ce qui n'est pas inclus, avec
            un lien vers France Num ». Uniquement des prix publiés sur le site (vitrine, forfaits de maintenance) et les
            repères du guide France Num « Combien payer pour un site web ou un site e-commerce ? » (mis à jour le
            27/10/2026, relu le 02/12/2026). Mêmes chiffres que l'article « Combien coûte un site internet vitrine pour
            une PME ? » (outil de rédaction). TTC = HT × 1,2. */}
        <section className="ccrea-budget" id="budget-3-ans" aria-labelledby="budget-title">
          <div className="container">
            <header className="ccrea-budget__head">
              <h2 className="ccrea-budget__title" id="budget-title">
                Combien coûte un site vitrine sur 3 ans, maintenance comprise ?
              </h2>
              <p className="ccrea-budget__intro">
                Un devis type pour un site vitrine de 5 pages, avec nos tarifs publics au {TARIFS_WP_AU}. Tous nos prix
                sont hors taxes : ajoutez 20&nbsp;% de TVA pour le TTC.
              </p>
            </header>
            <div className="ccrea-compare__wrap">
              <table className="ccrea-compare__table">
                <caption className="sr-only">
                  Devis type d&apos;un site vitrine Kameo et coût sur 3 ans avec la maintenance, en HT et en TTC
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Poste</th>
                    <th scope="col">HT</th>
                    <th scope="col">TTC</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      Création du site vitrine
                      <span className="ccrea-budget__detail">
                        Jusqu&apos;à 5 pages, maquette Figma, SEO technique, formation d&apos;1 h, 30 jours de support,
                        livré en 14 jours
                      </span>
                    </th>
                    <td>1&nbsp;999&nbsp;€</td>
                    <td>2&nbsp;398,80&nbsp;€</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Maintenance Essentiel pendant 36 mois
                      <span className="ccrea-budget__detail">79 € HT par mois, sans engagement</span>
                    </th>
                    <td>2&nbsp;844&nbsp;€</td>
                    <td>3&nbsp;412,80&nbsp;€</td>
                  </tr>
                  <tr className="ccrea-budget__total">
                    <th scope="row">Total Kameo sur 3 ans</th>
                    <td>4&nbsp;843&nbsp;€</td>
                    <td>5&nbsp;811,60&nbsp;€</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Hébergement et nom de domaine pendant 3 ans (non compris)
                      <span className="ccrea-budget__detail">
                        Repères France Num : 5 à 50 € HT par mois d&apos;hébergement, 5 à 50 € HT par an de domaine
                      </span>
                    </th>
                    <td>195 à 1&nbsp;950&nbsp;€</td>
                    <td>234 à 2&nbsp;340&nbsp;€</td>
                  </tr>
                  <tr className="ccrea-budget__total">
                    <th scope="row">Total sur 3 ans, hébergement et domaine compris</th>
                    <td>5&nbsp;038 à 6&nbsp;793&nbsp;€</td>
                    <td>6&nbsp;045,60 à 8&nbsp;151,60&nbsp;€</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      Variante : total Kameo avec la maintenance Pro
                      <span className="ccrea-budget__detail">
                        149 € HT par mois pendant 36 mois (5 364 € HT), avec 1 h de développement par mois ; hors
                        hébergement et domaine
                      </span>
                    </th>
                    <td>7&nbsp;363&nbsp;€</td>
                    <td>8&nbsp;835,60&nbsp;€</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="ccrea-budget__grid">
              <div className="ccrea-budget__box">
                <h3>Ce qui n&apos;est pas compris dans nos prix</h3>
                <ul>
                  <li>L&apos;hébergement, chez l&apos;hébergeur de votre choix.</li>
                  <li>Le nom de domaine, à enregistrer à votre nom.</li>
                  <li>Les photos et les vidéos (shooting ou banque d&apos;images).</li>
                  <li>
                    Au-delà de 5 pages, le multilingue, un espace membre ou une intégration CRM : devis sur-mesure.
                  </li>
                  <li>
                    La maintenance après les 30 jours de support : en option, avec nos{' '}
                    <Link href="/maintenance-wordpress/">forfaits dès 79 € HT par mois</Link>.
                  </li>
                </ul>
              </div>
              <div className="ccrea-budget__box">
                <h3>Pour situer ce budget</h3>
                <p style={{ margin: 0 }}>
                  Selon l&apos;Observatoire de l&apos;achat de sites internet relayé par{' '}
                  <a
                    href="https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-web/combien-payer-pour-un-site-web-ou-un-site-e"
                    target="_blank"
                    rel="noopener"
                  >
                    France Num
                  </a>{' '}
                  (guide mis à jour le 27 octobre 2026), un site vitrine au forfait coûte 1 200 € en médiane, et la
                  maintenance 49 € par mois en médiane, sans précision HT ou TTC. Notre vitrine à 1 999 € HT est
                  au-dessus de cette médiane : elle comprend un design sur-mesure, le SEO et la formation. Le détail des
                  autres postes est dans notre article{' '}
                  <Link href="/blog/combien-coute-un-site-internet-vitrine/">
                    combien coûte un site internet vitrine pour une PME
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* ============ MÉTHODOLOGIE 6 ÉTAPES DÉTAILLÉE ============ */}
        <section className="ccrea-steps">
          <div className="container">
            <header className="ccrea-steps__head">
              <h2 className="ccrea-steps__title">Conception et développement de votre site WordPress : la méthode en 6 étapes</h2>
            </header>
            <ol className="ccrea-steps__list">
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">01</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Brief découverte <span className="ccrea-steps__duration">30 min · gratuit</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    RDV en visio. On comprend votre activité, votre cible, vos
                    concurrents, vos objectifs business et votre budget. Si on est faits pour bosser ensemble, on
                    enchaîne. Sinon on vous oriente honnêtement.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>compte-rendu écrit, recommandation honnête.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">02</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Devis détaillé <span className="ccrea-steps__duration">24 h</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Vous recevez un devis chiffré sous 24 h avec périmètre fonctionnel, planning, livrables par étape et
                    tarif fixe. Conditions de paiement : 40 % à la commande, 40 % à la livraison de la maquette, 20 % à
                    la mise en ligne.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>devis détaillé, conditions de vente, planning.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">03</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Audit SEO et cadrage stratégique <span className="ccrea-steps__duration">2 à 3 j</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Étude des mots-clés de votre secteur, analyse SERP, benchmark concurrents, sitemap et arborescence
                    en silos. Le squelette SEO est défini avant tout design ou code. C'est la base d'un site qui
                    rankera.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>rapport SEO, sitemap, plan éditorial, validation client.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">04</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Rédaction et maquettes <span className="ccrea-steps__duration">4 à 10 j</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    En parallèle : nous rédigeons les contenus SEO de chaque page et notre directrice
                    artistique conçoit les maquettes Figma. Vous validez les deux avant qu'on code une seule ligne.
                    Maximum 2 cycles de retours inclus.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>contenus rédigés, maquette Figma desktop + mobile.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">05</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Développement WordPress sur-mesure <span className="ccrea-steps__duration">7 à 18 j</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Intégration au pixel près avec Elementor Pro, ou thème codé sur mesure selon le projet, optimisation
                    des Core Web Vitals, balisage Schema.org, sécurité. Site documenté pour la suite.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>site en environnement de staging, accès pour recette.
                  </p>
                </div>
              </li>
              <li className="ccrea-steps__item">
                <span className="ccrea-steps__num">06</span>
                <div>
                  <h3 className="ccrea-steps__name">
                    Mise en ligne et formation <span className="ccrea-steps__duration">1 à 2 j</span>
                  </h3>
                  <p className="ccrea-steps__desc">
                    Migration vers votre hébergement final, mise en ligne, soumission à Google Search Console, formation
                    visio à l'édition de votre site (1 h) et remise de la documentation Notion personnalisée. Bonus : 30 jours
                    de support technique inclus.
                  </p>
                  <p className="ccrea-steps__deliv">
                    <strong>Livrables :</strong>site en ligne, formation, documentation, support 30 j.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        {/* ============ STACK TECHNIQUE ============ */}
        <section className="ccrea-stack">
          <div className="container">
            <header className="ccrea-stack__head">
              <h2 className="ccrea-stack__title">La stack technique de votre site WordPress</h2>
              <p className="ccrea-stack__intro">
                Pas de magie : on utilise des outils éprouvés, bien maîtrisés, et on évite tout ce qui plombe les
                performances ou crée de la dette technique inutile.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Front-end</h3>
                <ul className="ccrea-stack__card-list">
                  <li>WordPress 6.x</li>
                  <li>Elementor Pro</li>
                  <li>Thème codé sur mesure (PHP) selon le projet</li>
                  <li>CSS moderne (variables, grid)</li>
                  <li>JavaScript vanilla léger</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-bolt" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Performance</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Images WebP optimisées</li>
                  <li>Lazy-loading natif</li>
                  <li>CSS critique inliné</li>
                  <li>Cache serveur + CDN</li>
                  <li>Core Web Vitals 90+ mobile</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass-chart" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">SEO</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Yoast ou Rank Math</li>
                  <li>Schema.org JSON-LD</li>
                  <li>Sitemap.xml dynamique</li>
                  <li>Robots.txt et redirections</li>
                  <li>Search Console intégré</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-stack__card-name">Sécurité</h3>
                <ul className="ccrea-stack__card-list">
                  <li>Durcissement admin (URL, 2FA)</li>
                  <li>Wordfence ou Sucuri</li>
                  <li>Sauvegardes externalisées</li>
                  <li>SSL Let's Encrypt</li>
                  <li>RGPD (consentement, formulaires)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF VS AUTRES TECHNO ============ */}
        <section className="ccrea-vs" id="comparatif">
          <div className="container">
            <header className="ccrea-vs__head">
              <h2 className="ccrea-vs__title">WordPress sur-mesure vs les autres solutions</h2>
              <p className="ccrea-vs__intro">
                On a vu passer toutes les techno. Notre conviction est que{' '}
                <strong>WordPress sur-mesure reste le meilleur rapport puissance / prix / pérennité</strong> pour 90 %
                des projets PME. Voici notre comparatif honnête.
              </p>
            </header>
            <div className="ccrea-vs__wrap">
              <table className="ccrea-vs__table">
                <thead>
                  <tr>
                    <th scope="col">Critère</th>
                    <th scope="col" className="is-winner">
                      <span className="ccrea-vs__winner-badge">
                        <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                          <use href="/icons.svg#i-solid-crown" />
                        </svg>
                        Recommandé
                      </span>
                      <span className="ccrea-vs__winner-title">WordPress sur-mesure</span>
                    </th>
                    <th scope="col">WP + thème acheté</th>
                    <th scope="col">Webflow</th>
                    <th scope="col">Wix / Squarespace</th>
                    <th scope="col">Shopify</th>
                    <th scope="col">Framer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Coût initial</th>
                    <td className="is-winner ccrea-vs__rate--top">€€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                    <td className="ccrea-vs__rate--mid">€€€</td>
                    <td className="ccrea-vs__rate--top">€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                    <td className="ccrea-vs__rate--mid">€€</td>
                  </tr>
                  <tr>
                    <th scope="row">Coût récurrent (abo)</th>
                    <td className="is-winner ccrea-vs__rate--top">0 €</td>
                    <td className="ccrea-vs__rate--top">0 €</td>
                    <td className="ccrea-vs__rate--low">~30 €/mois</td>
                    <td className="ccrea-vs__rate--low">~25 €/mois</td>
                    <td className="ccrea-vs__rate--low">~40 €/mois + %</td>
                    <td className="ccrea-vs__rate--low">~20 €/mois</td>
                  </tr>
                  <tr>
                    <th scope="row">SEO technique</th>
                    <td className="is-winner ccrea-vs__rate--top">Excellent</td>
                    <td className="ccrea-vs__rate--mid">Bon mais lourd</td>
                    <td className="ccrea-vs__rate--mid">Bon</td>
                    <td className="ccrea-vs__rate--low">Limité</td>
                    <td className="ccrea-vs__rate--mid">Bon</td>
                    <td className="ccrea-vs__rate--mid">Bon</td>
                  </tr>
                  <tr>
                    <th scope="row">Performance (CWV)</th>
                    <td className="is-winner ccrea-vs__rate--top">Optimisée</td>
                    <td className="ccrea-vs__rate--low">Souvent lente</td>
                    <td className="ccrea-vs__rate--top">Bonne</td>
                    <td className="ccrea-vs__rate--mid">Variable</td>
                    <td className="ccrea-vs__rate--mid">Bonne</td>
                    <td className="ccrea-vs__rate--top">Excellente</td>
                  </tr>
                  <tr>
                    <th scope="row">Liberté / personnalisation</th>
                    <td className="is-winner ccrea-vs__rate--top">Totale</td>
                    <td className="ccrea-vs__rate--mid">Limitée par le thème</td>
                    <td className="ccrea-vs__rate--mid">Bonne</td>
                    <td className="ccrea-vs__rate--low">Très limitée</td>
                    <td className="ccrea-vs__rate--low">Cadre e-commerce</td>
                    <td className="ccrea-vs__rate--mid">Design-first</td>
                  </tr>
                  <tr>
                    <th scope="row">Propriété / portabilité</th>
                    <td className="is-winner ccrea-vs__rate--top">100 % à vous</td>
                    <td className="ccrea-vs__rate--top">100 % à vous</td>
                    <td className="ccrea-vs__rate--low">Hébergé Webflow</td>
                    <td className="ccrea-vs__rate--low">Lock-in plateforme</td>
                    <td className="ccrea-vs__rate--low">Lock-in Shopify</td>
                    <td className="ccrea-vs__rate--low">Hébergé Framer</td>
                  </tr>
                  <tr>
                    <th scope="row">Évolutivité long terme</th>
                    <td className="is-winner ccrea-vs__rate--top">Excellente</td>
                    <td className="ccrea-vs__rate--mid">Bonne</td>
                    <td className="ccrea-vs__rate--mid">Bonne</td>
                    <td className="ccrea-vs__rate--low">Plafond rapide</td>
                    <td className="ccrea-vs__rate--mid">Bonne (e-com)</td>
                    <td className="ccrea-vs__rate--mid">Bonne</td>
                  </tr>
                  <tr>
                    <th scope="row">E-commerce sérieux</th>
                    <td className="is-winner ccrea-vs__rate--top">WooCommerce</td>
                    <td className="ccrea-vs__rate--mid">WooCommerce</td>
                    <td className="ccrea-vs__rate--mid">Webflow Ecommerce</td>
                    <td className="ccrea-vs__rate--low">Limité</td>
                    <td className="ccrea-vs__rate--top">Cœur de métier</td>
                    <td className="ccrea-vs__rate--low">Pas adapté</td>
                  </tr>
                  <tr>
                    <th scope="row">Adapté pour…</th>
                    <td className="is-winner ccrea-vs__rate--top">PME, scale-ups, marques</td>
                    <td className="ccrea-vs__rate--mid">Indépendants</td>
                    <td className="ccrea-vs__rate--mid">Startups design-driven</td>
                    <td className="ccrea-vs__rate--mid">Très petits projets</td>
                    <td className="ccrea-vs__rate--mid">Pure-player e-com</td>
                    <td className="ccrea-vs__rate--mid">Sites portfolio</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {/* ============ CAS CLIENTS CHIFFRÉS ============ */}
        <section
          className="wp-cases"
          style={{ padding: 'clamp(64px, 8vw, 100px) 0', background: '#fff' }}
          id="cas-clients"
        >
          <div className="container">
            <header style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto clamp(40px, 5vw, 56px)' }}>
              <span className="ccrea-why__eyebrow">Cas clients récents</span>
              <h2
                style={{
                  fontSize: 'clamp(28px,3.4vw,44px)',
                  fontWeight: '900',
                  letterSpacing: '-.03em',
                  lineHeight: '1.1',
                  color: '#0f1115',
                  margin: '0',
                }}
              >
                Les chiffres parlent. <br />
                Pour nous.
              </h2>
            </header>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '22px',
                maxWidth: '1000px',
                margin: '0 auto',
              }}
            >
              <article
                style={{
                  background: '#fff',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '22px',
                  padding: 'clamp(22px,2.4vw,30px)',
                  boxShadow: '0 24px 50px -28px rgba(15,17,21,.14)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span style={{ fontWeight: '800', fontSize: '16px', color: '#0f1115' }}>Nexus Games</span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      color: '#ED6E63',
                      background: 'rgba(237,110,99,.1)',
                      border: '1px solid rgba(237,110,99,.25)',
                      padding: '4px 11px',
                      borderRadius: '999px',
                    }}
                  >
                    6 mois post-lancement
                  </span>
                </div>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(15,17,21,.04)',
                    border: '1px solid rgba(15,17,21,.06)',
                    marginBottom: '18px',
                    minHeight: '130px',
                  }}
                >
                  <img
                    src="/images/landing_page/Nexusgames.webp"
                    alt="Courbe Google Search Console de Nexus Games"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    width="1292"
                    height="394"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×3
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      clics / jour
                      <br />
                      180 → 550
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×10
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      impressions
                      <br />4 K → 40 K
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      18 → 4
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      position moyenne
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  Nexus Games est une société de Benjamin Dayan, fondateur de Kameo. Son site est développé avec
                  Next.js, pas WordPress : ce cas montre notre travail de référencement.
                </p>
              </article>
              <article
                style={{
                  background: '#fff',
                  border: '1px solid rgba(15,17,21,.08)',
                  borderRadius: '22px',
                  padding: 'clamp(22px,2.4vw,30px)',
                  boxShadow: '0 24px 50px -28px rgba(15,17,21,.14)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '14px',
                  }}
                >
                  <span style={{ fontWeight: '800', fontSize: '16px', color: '#0f1115' }}>Medical Market</span>
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '600',
                      letterSpacing: '.04em',
                      color: '#ED6E63',
                      background: 'rgba(237,110,99,.1)',
                      border: '1px solid rgba(237,110,99,.25)',
                      padding: '4px 11px',
                      borderRadius: '999px',
                    }}
                  >
                    6 mois post-lancement
                  </span>
                </div>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: 'rgba(15,17,21,.04)',
                    border: '1px solid rgba(15,17,21,.06)',
                    marginBottom: '18px',
                    minHeight: '130px',
                  }}
                >
                  <img
                    src="/images/landing_page/MedicalMarket.webp"
                    alt="Site WordPress Medical Market par Kameo : courbe Search Console"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    width="1280"
                    height="393"
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×10
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      de clics
                      <br />6 → 60
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      ×3,6
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      impressions
                      <br />
                      700 → 2 500
                    </div>
                  </div>
                  <div
                    style={{
                      background: '#F9FAFB',
                      border: '1px solid rgba(15,17,21,.05)',
                      borderRadius: '10px',
                      padding: '12px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Satoshi',sans-serif",
                        fontWeight: '900',
                        fontSize: 'clamp(18px,2vw,22px)',
                        letterSpacing: '-.02em',
                        color: '#0f1115',
                      }}
                    >
                      +20%
                    </div>
                    <div style={{ fontSize: '11px', color: 'rgba(15,17,21,.55)', marginTop: '4px', lineHeight: '1.3' }}>
                      commandes en ligne
                    </div>
                  </div>
                </div>
                {/* Plan d'action GEO (02/12/2026) : stack et source, reprises de realisations.ts (medical-market). */}
                <p style={{ fontSize: '12px', color: 'rgba(15,17,21,.55)', margin: '14px 0 0', lineHeight: '1.5' }}>
                  Boutique WooCommerce sur WordPress, avec un thème codé sur mesure, livrée en 1 mois. Clics et
                  impressions mesurés dans Google Search Console, sur les 6 mois suivant la mise en ligne.{' '}
                  <Link href="/realisations/medical-market/" style={{ color: '#0f1115', fontWeight: 700 }}>
                    Lire l&apos;étude de cas Medical Market
                  </Link>
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ ÉQUIPE ============ */}
        {/* ============ WOOCOMMERCE APPROFONDI ============ */}
        <section className="ccrea-woo">
          <div className="container">
            <header className="ccrea-woo__head">
              <span className="ccrea-woo__eyebrow">E-commerce WordPress</span>
              <h2 className="ccrea-woo__title">
                WooCommerce : pourquoi c'est devenu la solution e-commerce de référence sur WordPress
              </h2>
              <p className="ccrea-woo__intro">
                23 % des boutiques en ligne mondiales tournent sous WooCommerce. Cette domination n'est pas un hasard :
                voici concrètement ce que WooCommerce apporte à un e-commerce français, et quand c'est pertinent de
                l'utiliser plutôt qu'une alternative SaaS.
              </p>
            </header>
            <div className="ccrea-woo__grid">
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Paiement &amp; encaissement</h3>
                <p className="ccrea-woo__card-text">
                  WooCommerce s'intègre nativement à Stripe, PayPal, Mollie, Adyen, Klarna, Apple Pay, Google Pay. La
                  passerelle Stripe gère 3D Secure 2, virements SEPA, paiement en 3 ou 4 fois sans frais, abonnements
                  récurrents. Tout est cadré PCI-DSS sans que vous ayez à stocker une seule donnée bancaire.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">TVA &amp; comptabilité française</h3>
                <p className="ccrea-woo__card-text">
                  Calcul automatique de la TVA selon le pays de livraison, gestion des taux multiples (5,5 % / 10 % / 20
                  %), génération de factures PDF conformes (article 289 CGI), export vers les outils de compta français
                  : Pennylane, Sellsy, Sage, Cegid via API ou Zapier.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Logistique &amp; livraison</h3>
                <p className="ccrea-woo__card-text">
                  Connexion native à Chronopost, Colissimo, Mondial Relay, DPD, UPS. Calcul du tarif selon poids et
                  destination, génération automatique des étiquettes, suivi colis intégré au compte client. Pour les
                  gros volumes, intégration avec les WMS (Boxtal, ShipStation).
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Stock &amp; produits</h3>
                <p className="ccrea-woo__card-text">
                  Gestion des variations (taille, couleur, finition), stocks par entrepôt, alertes seuil bas, ventes
                  croisées et upsell automatiques, produits téléchargeables, produits sur abonnement. Import / export
                  CSV ou Excel pour mettre à jour le catalogue en masse.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">SEO e-commerce natif</h3>
                <p className="ccrea-woo__card-text">
                  URLs propres, balisage Schema.org Product et Offer, données structurées avis (AggregateRating),
                  sitemap produits dédié, optimisation des images au format WebP, lazy loading. Yoast WooCommerce ou
                  Rank Math complète avec les méta-titres dynamiques et le contrôle des facettes.
                </p>
              </article>
              <article className="ccrea-woo__card">
                <h3 className="ccrea-woo__card-title">Marketing &amp; conversion</h3>
                <p className="ccrea-woo__card-text">
                  Coupons et promos avancées (premier achat, panier minimum, BOGO), abandons de panier avec relance
                  email (Klaviyo, Brevo), pop-ups exit-intent, programme de fidélité (points, parrainage), live chat
                  (Crisp, Tidio). Tunnel de conversion entièrement personnalisable.
                </p>
              </article>
            </div>
            <div className="ccrea-woo__vs">
              <h3 className="ccrea-woo__vs-title">WooCommerce vs Shopify vs Prestashop : notre lecture honnête</h3>
              <p className="ccrea-woo__vs-text">
                <strong>WooCommerce</strong> gagne sur le contrôle, la flexibilité, le SEO, le coût récurrent (pas
                d'abonnement plateforme, juste hébergement + plugins). Idéal de 50 à 5 000 références, avec un besoin de
                contenu éditorial fort (blog, guides, magazine). <br />
                <br />
                <strong>Shopify</strong> gagne sur la rapidité de mise en route et la robustesse opérationnelle, au prix
                d'un abonnement mensuel + commission, d'un SEO contraint (URLs imposées, blog limité) et d'un lock-in
                fort. <br />
                <br />
                <strong>Prestashop</strong> reste pertinent en France pour les gros catalogues B2B, mais souffre d'un
                écosystème plus pauvre que WooCommerce et de coûts modules plus élevés à long terme. <br />
                <br />
                Pour la majorité des e-commerces français entre 50 et 5 000 SKU,{' '}
                <strong>WooCommerce reste le meilleur rapport contrôle / coût / SEO</strong>. Notre{' '}
                <a href="/agence-wordpress-paris/" style={{ color: '#ED6E63', fontWeight: '700' }}>
                  agence WordPress à Paris
                </a>{' '}
                a livré plus de 15 e-commerces WooCommerce depuis 2023, voir notre cas{' '}
                <a href="#cas-clients" style={{ color: '#ED6E63', fontWeight: '700' }}>
                  Medical Market
                </a>{' '}
                pour un exemple concret.{' '}
              </p>
            </div>
          </div>
        </section>
        <section className="ccrea-team">
          <div className="container">
            <header className="ccrea-team__head">
              <span className="ccrea-team__eyebrow">L'équipe qui construit votre site</span>
              <h2 className="ccrea-team__title">
                Vous parlez directement aux dirigeants, sans intermédiaire ni sous-traitance
              </h2>
              <p className="ccrea-team__intro">
                Kameo compte 6&nbsp;personnes. Les chefs de projet sont les deux dirigeants, Benjamin Dayan et Louison
                Boutet : vous échangez avec eux dès le brief, pendant tout le projet, et ils vous forment à la livraison.
              </p>
            </header>
            <div className="ccrea-team__grid">
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/benjamin.webp"
                    alt="Benjamin Dayan, Fondateur Kameo agence WordPress Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Benjamin Dayan</h3>
                <p className="ccrea-team__role">Fondateur · Stratégie &amp; SEO</p>
                <p className="ccrea-team__bio">
                  Pilote la stratégie SEO, le cadrage projet et la relation client. Garantit que votre site WordPress
                  sera conçu pour ranker dès la mise en ligne.
                </p>
              </article>
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/Aysha.webp"
                    alt="Aysha, Directrice artistique Kameo agence WordPress Paris"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Aysha</h3>
                <p className="ccrea-team__role">Directrice artistique</p>
                <p className="ccrea-team__bio">
                  Conçoit les maquettes Figma de votre site WordPress. Design pensé pour guider le regard, créer la
                  confiance et déclencher l'action.
                </p>
              </article>
              <article className="ccrea-team__card">
                <div className="ccrea-team__avatar">
                  <img
                    src="/images/Louison.webp"
                    alt="Louison Boutet, directeur général de Kameo"
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <h3 className="ccrea-team__name">Louison Boutet</h3>
                <p className="ccrea-team__role">Directeur général · Chef de projet WordPress</p>
                <p className="ccrea-team__bio">
                  Pilote vos projets avec Benjamin, construit votre site (Elementor Pro ou thème codé), optimise les
                  Core Web Vitals et gère la mise en ligne.
                </p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ GARANTIES POST-LIVRAISON ============ */}
        <section className="ccrea-guard">
          <div className="container">
            <div className="ccrea-guard__wrap">
              <div>
                <span className="ccrea-guard__eyebrow">Garanties post-livraison</span>
                <h2 className="ccrea-guard__title">Ce qui se passe une fois le site mis en ligne</h2>
                <p className="ccrea-guard__text">
                  Beaucoup d'agences disparaissent à la livraison. Pas nous. Notre engagement post-mise en ligne est
                  cadré, écrit dans le devis, et appliqué à la lettre. Vous n'êtes jamais seul devant votre site.
                </p>
              </div>
              <ul className="ccrea-guard__list">
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">30 jours de support technique inclus</p>
                    <p className="ccrea-guard__desc">
                      Bug, blocage admin, micro-ajustement : on intervient sans facturer pendant un mois après la mise
                      en ligne.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Formation à l'édition de votre site (1 h en visio)</p>
                    <p className="ccrea-guard__desc">
                      On vous forme à l'admin de votre site WordPress sur les cas d'usage réels : ajouter une page,
                      modifier le menu, publier un article.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Sauvegarde de remise en service</p>
                    <p className="ccrea-guard__desc">
                      Vous gardez une sauvegarde complète du site livré. En cas de problème grave, on peut tout
                      restaurer en moins d'une heure.
                    </p>
                  </div>
                </li>
                <li className="ccrea-guard__item">
                  <span className="ccrea-guard__check">
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-check" />
                    </svg>
                  </span>
                  <div>
                    <p className="ccrea-guard__name">Option maintenance dès 79 € HT/mois</p>
                    <p className="ccrea-guard__desc">
                      Pour aller plus loin que les 30 jours offerts, notre forfait maintenance prend le relais. Sans
                      engagement, résiliable chaque mois.{' '}
                      <Link href="/maintenance-wordpress/" style={{ color: '#ED6E63' }}>
                        Voir les forfaits
                      </Link>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ============ CARROUSEL PROJETS WP ============ */}
        <section className="carousel" aria-label="Nos projets WordPress">
          <div className="carousel__track" id="carouselTrack">
            <article className="pcard">
              <Link href="/realisations/medical-market/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/medical-market.webp"
                    width="800"
                    height="445"
                    alt="Projet Medical Market"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Medical Market</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Site Web</span>
                      <span>Réseaux sociaux</span>
                      <span>Fiche Google</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/realisations/dronespec/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/dronespec.webp"
                    width="800"
                    height="600"
                    alt="Projet DroneSpec"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">DroneSpec</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/realisations/les-cars-du-plateau/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/les-cars-du-plateau.webp"
                    width="1535"
                    height="829"
                    alt="Projet Les Cars du Plateau"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Les Cars du Plateau</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard">
              <Link href="/realisations/claimz/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/claimz.webp"
                    width="800"
                    height="454"
                    alt="Projet Claimz"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Claimz</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                      <span>Réseaux Sociaux</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Performance pub
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/realisations/medical-market/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/medical-market.webp"
                    width="800"
                    height="445"
                    alt="Projet Medical Market"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Medical Market</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>Site Web</span>
                      <span>Réseaux sociaux</span>
                      <span>Fiche Google</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/realisations/dronespec/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/dronespec.webp"
                    width="800"
                    height="600"
                    alt="Projet DroneSpec"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">DroneSpec</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/realisations/les-cars-du-plateau/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/les-cars-du-plateau.webp"
                    width="1535"
                    height="829"
                    alt="Projet Les Cars du Plateau"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Les Cars du Plateau</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
            <article className="pcard" inert aria-hidden="true">
              <Link href="/realisations/claimz/" className="pcard__link">
                <div className="pcard__media">
                  <img
                    src="/images/portfolio/claimz.webp"
                    width="800"
                    height="454"
                    alt="Projet Claimz"
                    loading="lazy"
                  />
                </div>
                <span className="pcard__hover">Voir le projet</span>
                <div className="pcard__info">
                  <p className="pcard__title">Claimz</p>
                  <div className="pcard__meta">
                    <div className="pcard__tags">
                      <span>DA</span>
                      <span>Site Web</span>
                      <span>Réseaux Sociaux</span>
                    </div>
                    <div className="pcard__stat">
                      <strong>+120%</strong> Performance pub
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          </div>
          <div className="carousel__cta">
            <Link href="/realisations/" className="btn btn--outline-pill">
              Voir plus de projets{' '}
              <span className="btn--outline-pill__icon">
                <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                  <use href="/icons.svg#i-solid-arrow-up-right-from-square" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <GeoPromo variant="wordpress" />
        {/* ============ FAQ création-spécifique ============ */}
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Questions fréquentes sur la création de site WordPress
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Que comprend exactement le tarif de 1 299 € pour une landing page WordPress ?{' '}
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
                    Le tarif inclut : <strong>une page WordPress sur-mesure</strong> (pas un template), le copywriting
                    orienté conversion rédigé par notre équipe, le design Figma desktop et mobile, l'intégration sur
                    WordPress, un formulaire de contact connecté, le tracking GA4 et Meta Pixel,
                    la conformité RGPD, le SEO technique et la mise en ligne. <strong>Hors périmètre :</strong> le
                    contenu photo/vidéo, l'hébergement (50 à 500 €/an au choix), le nom de domaine.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Que comprend le tarif vitrine 1 999 € HT ? Combien de pages exactement ?{' '}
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
                    Le forfait vitrine couvre <strong>jusqu'à 5 pages</strong> validées au devis : accueil, à propos, services,
                    blog et contact. Au-delà de 5 pages ou pour des fonctionnalités spécifiques (espace membre,
                    multilingue, intégration CRM) : on bascule sur un devis sur-mesure. La formation d'1 h à l'édition du
                    site est incluse. <strong>Hors périmètre :</strong> l'hébergement, le nom de domaine et les contenus
                    photo ou vidéo.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Que comprend le tarif e-commerce 2 999,99 € HT sur WooCommerce ?{' '}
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
                    Le forfait e-commerce couvre WooCommerce sur-mesure pour <strong>jusqu'à 50 fiches produits</strong>{' '}
                    (catalogue manuel ou import CSV), le tunnel de commande optimisé, le paiement Stripe ou Mollie, la
                    gestion des stocks, les fiches produits SEO-friendly, le pixel Meta + GA4 e-commerce, et la
                    formation à la gestion catalogue. Au-delà de 50 SKU ou pour des intégrations spécifiques (ERP,
                    marketplace, dropshipping), devis sur-mesure. <strong>Hors périmètre :</strong> l'hébergement, le nom
                    de domaine et les contenus photo ou vidéo.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Elementor Pro ou thème codé : comment choisissez-vous ?{' '}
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
                    Selon le projet. La plupart de nos sites sont construits avec <strong>Elementor Pro</strong>, comme{' '}
                    <Link href="/realisations/defikart/">Défikart</Link> ou{' '}
                    <Link href="/realisations/axistone-capital/">Axistone Capital</Link> : vous modifiez vous-même
                    textes, images et pages, en visuel, et n'importe quel prestataire WordPress peut reprendre le site.
                    Certains projets, comme <Link href="/realisations/dronespec/">DroneSpec</Link>{' '}
                    ou <Link href="/realisations/medical-market/">Medical Market</Link>, ont un{' '}
                    <strong>thème codé sur mesure</strong>. Dans les deux cas, le design part d'une maquette Figma créée
                    pour vous, jamais d'un thème acheté. Notre <Link href="/realisations/wordpress/">portfolio WordPress</Link>{' '}
                    indique la construction de chaque site.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Que se passe-t-il si je veux ajouter des pages ou fonctionnalités en cours de projet ?{' '}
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
                    Pas de problème, mais on cadre clairement : on évalue ensemble l'impact sur le périmètre, le délai
                    et le tarif. Si l'ajout reste dans le format prévu, on l'intègre sans surcoût. Si ça dépasse, on
                    signe un <strong>avenant écrit</strong> qui chiffre exactement le supplément. Pas de surprise sur la
                    facture finale.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Mon site WordPress sera-t-il facile à modifier moi-même après livraison ?{' '}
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
                    Oui, vos contenus, vos pages, votre blog, vos images : tout se modifie depuis l'administration
                    WordPress, en visuel avec <strong>Elementor Pro</strong> sur la plupart de nos sites. La formation
                    visio d'1 h vous donne tous les réflexes. Pour les évolutions plus
                    techniques (nouvelle fonction, intégration CRM), notre forfait{' '}
                    <Link href="/maintenance-wordpress/">maintenance</Link> prend le relais.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Que se passe-t-il après la livraison du site ?{' '}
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
                    Inclus dans tous les forfaits : <strong>30 jours de support technique</strong> gratuit (bug, blocage
                    admin, micro-ajustement), formation d'1 h en visio, et sauvegarde de remise en service.
                    Au-delà des 30 jours, notre{' '}
                    <Link href="/maintenance-wordpress/">forfait maintenance WordPress</Link> dès 79 € HT/mois prend le
                    relais (mises à jour, sauvegardes, sécurité, support). Sans engagement.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        {/* ============ CTA FINAL ============ */}
        <section className="creation-cta">
          <div className="creation-cta__container">
            <div className="creation-cta__box">
              <div className="creation-cta__wrap">
                <h2 className="creation-cta__title">Démarrons votre projet WordPress</h2>
                <p className="creation-cta__text">
                  Un brief découverte de 30 minutes, gratuit, sans engagement. Vous repartez avec une recommandation
                  honnête, même si on ne travaille pas ensemble. Devis détaillé sous 24 h.
                </p>
                <div className="creation-cta__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="creation-cta__btn creation-cta__btn--primary"
                  >
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-calendar-check" />
                    </svg>
                    Réserver mon brief découverte{' '}
                  </a>
                  <Link href="/realisations/" className="creation-cta__btn creation-cta__btn--secondary">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-eye" />
                    </svg>
                    Voir nos réalisations{' '}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd data={[...pageSchemas, websiteGraph({ path: PATH, title: TITLE })]} />
    </>
  );
}
