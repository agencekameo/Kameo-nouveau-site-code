import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { faqSchema } from '@/components/geo/GeoBlocks';
import type { FaqItem } from '@/content/geo';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { REALISATIONS, REALISATIONS_WORDPRESS } from '@/content/realisations';
import { CHIFFRES_AU, COMPANY, PROFILES, PROOF, SOCIAL } from '@/lib/site';

const PATH = '/notre-agence/';

/* Données structurées de la FAQ visible plus bas (mêmes questions, mêmes réponses), ajoutées le 03/12/2026 :
   la FAQ existait, mais Google et les IA ne la voyaient pas comme une FAQ. À modifier en même temps que le texte. */
const FAQ: FaqItem[] = [
  { q: 'Quels sont vos délais de réalisation ?', a: 'Les délais varient selon la complexité et le type de projet. Vous trouverez les délais précis pour chaque prestation sur les pages de nos services, dans les rubriques GEO, Web et Image de marque du menu. Nous établissons également un planning détaillé dès le début de notre collaboration.' },
  { q: 'Travaillez-vous avec des entreprises de toutes tailles ?', a: 'Oui : indépendants, startups et PME. Chaque projet commence par un brief découverte de 30 minutes en visio, gratuit, pour cadrer le besoin, quelle que soit la taille de l’entreprise.' },
  { q: 'Proposez-vous un suivi après la livraison ?', a: 'Oui, nous assurons un suivi post-livraison systématique. Selon votre projet, cela inclut des analyses de performances, du support technique, et des recommandations d’optimisation. Nous restons disponibles 5j/7 pour vous accompagner.' },
  { q: 'Comment se déroule la collaboration ?', a: 'Vos chefs de projet sont les deux dirigeants, Benjamin Dayan et Louison Boutet : ils suivent votre projet du début à la fin. Vous bénéficiez de points réguliers, d’une communication fluide et de validations à chaque étape clé. Tout est transparent et collaboratif pour garantir un résultat qui vous ressemble.' },
  { q: 'Quels secteurs d’activité couvrez-vous ?', a: 'Nous travaillons avec des secteurs variés : cosmétique, assurance, juridique, médical, e-commerce, et bien d’autres. Notre approche sur-mesure nous permet de nous adapter à n’importe quel univers métier.' },
  { q: 'Vos tarifs sont-ils fixes ou personnalisés ?', a: 'Les deux. Nos sites WordPress ont des prix publics, fixés à l’avance (à partir de 1 299 € HT pour une landing page), et les projets plus spécifiques sont chiffrés sur devis. Dans tous les cas, vous recevez un devis détaillé sous 24 h, sans coût caché.' },
  { q: 'Puis-je modifier mon site après sa création ?', a: 'Bien sûr ! Nous créons des sites facilement modifiables via des CMS intuitifs. Nous vous formons à leur utilisation et restons disponibles pour toute assistance. Vous gardez le contrôle total de votre contenu.' },
];
const TITLE = 'Kameo, agence GEO et web : découvrir l’équipe';
const DESCRIPTION =
  'Kameo, agence GEO et web à taille humaine : vos projets GEO, web, branding et motion, en visio partout en France. 50+ clients, 4,6/5 sur Trustpilot.';
const CRUMBS = [
  { name: 'Accueil', path: '/' },
  { name: 'Notre agence', path: '/notre-agence/' },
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

/* « Kameo en bref » (audit SEO du 08/12/2026 : page jugée « générique, rien de vérifiable »). Uniquement des faits
   vérifiables, lus dans le code : identité (COMPANY), avis (PROOF, relevé du CHIFFRES_AU), portfolio (realisations.ts).
   Pas de RCS ni de SIRET : le répertoire SIRENE n'affiche pas encore le siège de Paris (voir ADDRESS dans site.ts).
   Mêmes pastilles que « Le projet en bref » des études de cas. À reporter sur /en/about/. */
const SIREN = COMPANY.siren.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
const PASTILLE = { padding: '14px 16px' } as const;

function Pastille({ label, span, children }: { label: string; span: number; children: React.ReactNode }) {
  return (
    <div className="proj-meta__item" style={{ ...PASTILLE, '--span': span } as React.CSSProperties}>
      <dt className="proj-meta__label">{label}</dt>
      <dd className="proj-meta__value">{children}</dd>
    </div>
  );
}

function KameoEnBref() {
  return (
    <section className="proj-brief" aria-labelledby="kameo-en-bref" style={{ paddingBottom: 'clamp(40px, 6vw, 72px)' }}>
      <div className="container">
        <h2 className="proj-brief__title" id="kameo-en-bref">
          Kameo en bref
        </h2>
        <dl className="proj-meta">
          <Pastille label="Société" span={6}>
            {COMPANY.legalName}, {COMPANY.legalForm} · SIREN {SIREN}
          </Pastille>
          <Pastille label="Création" span={6}>
            11 octobre 2023, par Benjamin Dayan
          </Pastille>
          <Pastille label="Direction" span={6}>
            <Link href="/benjamin-dayan/" style={TEXT_LINK}>
              Benjamin Dayan
            </Link>
            , président, et Louison Boutet, directeur général. Ce sont aussi vos deux chefs de projet.
          </Pastille>
          <Pastille label="Équipe" span={6}>
            {COMPANY.teamSize} personnes, qui travaillent à distance. Tout est fait en interne, sans sous-traitance.
          </Pastille>
          <Pastille label="Siège social" span={6}>
            6 rue des Pâtures, 75016 Paris. Rendez-vous en visio, partout en France.
          </Pastille>
          <Pastille label="Premier contact" span={6}>
            Brief découverte gratuit de 30 minutes en visio, puis devis détaillé sous 24 h.
          </Pastille>
          <Pastille label="Réalisations" span={6}>
            <Link href="/realisations/" style={TEXT_LINK}>
              {REALISATIONS.length} projets dans le portfolio
            </Link>
            , dont{' '}
            <Link href="/realisations/wordpress/" style={TEXT_LINK}>
              {REALISATIONS_WORDPRESS.length} sites WordPress
            </Link>
            . Plus de {PROOF.projetsTotal} entreprises accompagnées.
          </Pastille>
          <Pastille label="Avis clients" span={6}>
            <a href={SOCIAL.trustpilot} target="_blank" rel="noopener" style={TEXT_LINK}>
              {PROOF.avisNote}/5 sur Trustpilot
            </a>
            , {PROOF.avisNombre} avis (relevé du {CHIFFRES_AU}).
          </Pastille>
          <Pastille label="Métiers" span={12}>
            <Link href="/agence-geo/" style={TEXT_LINK}>
              GEO
            </Link>{' '}
            (
            <Link href="/audit-geo/" style={TEXT_LINK}>
              audit
            </Link>{' '}
            et{' '}
            <Link href="/accompagnement-geo/" style={TEXT_LINK}>
              accompagnement
            </Link>
            ), sites WordPress (
            <Link href="/creation-site-wordpress/" style={TEXT_LINK}>
              création
            </Link>
            ,{' '}
            <Link href="/refonte-wordpress/" style={TEXT_LINK}>
              refonte
            </Link>
            ,{' '}
            <Link href="/maintenance-wordpress/" style={TEXT_LINK}>
              maintenance
            </Link>
            ),{' '}
            <Link href="/creation-site-ecommerce/" style={TEXT_LINK}>
              e-commerce
            </Link>
            ,{' '}
            <Link href="/developpement-sur-mesure/" style={TEXT_LINK}>
              développement sur mesure
            </Link>
            ,{' '}
            <Link href="/expertises-branding/" style={TEXT_LINK}>
              image de marque
            </Link>{' '}
            et{' '}
            <Link href="/expertises-motion/" style={TEXT_LINK}>
              motion design
            </Link>
            .
          </Pastille>
        </dl>
      </div>
    </section>
  );
}

export default function NotreAgencePage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} />

      <main id="main">
        {/* ============ PAGE HERO ============ */}
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              À propos de Kameo <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              Kameo, agence GEO et web <br />
              <span className="page-hero__title-muted">fondée en 2023 par Benjamin Dayan</span>
            </h1>
            <p className="page-hero__text">
              Kameo est une agence GEO et web à Paris, fondée en 2023&nbsp;: une agence à taille humaine où chaque membre
              apporte son expertise pour donner vie à vos ambitions digitales.
            </p>
          </div>
        </section>
        {/* ============ ABOUT (image + texte) ============ */}
        <section className="about">
          <div className="container about__grid">
            <div className="about__media">
              <img
                src="/images/notre agence.webp"
                alt="L'équipe Kameo en réunion"
                loading="lazy"
                width="800"
                height="1000"
              />
            </div>
            <div className="about__body">
              <p className="about__text">
                Kameo, c’est 3 ans d’existence, une équipe de 6&nbsp;personnes et plus de 50 entreprises accompagnées
                dans des secteurs aussi variés que la cosmétique, l’assurance, le juridique ou le médical.
              </p>
              <p className="about__text">
                L’agence a été fondée en octobre 2023 par{' '}
                <Link href="/benjamin-dayan/" style={TEXT_LINK}>
                  Benjamin Dayan
                </Link>
                , son président, qui la dirige avec Louison Boutet, directeur général. Environ trois quarts des sites
                que nous livrons sont sous WordPress&nbsp;: une sélection est présentée dans notre{' '}
                <Link href="/realisations/wordpress/" style={TEXT_LINK}>
                  portfolio WordPress
                </Link>
                .
              </p>
              <p className="about__text">
                Le siège social de Kameo est au 6 rue des Pâtures, 75016 Paris. Les rendez-vous se font en visio, sans
                déplacement, partout en France.
              </p>
              <p className="about__text">
                Retrouvez Kameo sur{' '}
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
                , où vous pouvez lire tous nos avis, et{' '}
                <a href={PROFILES.laFabriqueDuNet} target="_blank" rel="noopener" style={TEXT_LINK}>
                  La Fabrique du Net
                </a>
                .
              </p>
              <p className="about__text">
                <strong>Notre ADN&nbsp;?</strong> Proximité, réactivité et dynamisme.
              </p>
            </div>
          </div>
        </section>
        {/* ============ KAMEO EN BREF ============ */}
        <KameoEnBref />
        {/* ============ LOGOS CLIENTS ============ */}
        <section className="logos" aria-label="Ils nous font confiance">
          <p className="logos__eyebrow">Ils nous font confiance</p>
          <div className="logos__viewport">
            <div className="logos__track" id="logosTrack">
              <div className="logo-item">
                <img
                  src="/images/logo clients/Dronespec.webp"
                  alt="Dronespec"
                  loading="lazy"
                  width="230"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img
                  src="/images/logo clients/Medical Market.webp"
                  alt="Medical Market"
                  loading="lazy"
                  width="617"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img src="/images/logo clients/Claimz.webp" alt="Claimz" loading="lazy" width="499" height="180" />
              </div>
              <div className="logo-item">
                <img
                  src="/images/logo clients/Be Cherry.webp"
                  alt="Be Cherry"
                  loading="lazy"
                  width="342"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img src="/images/logo clients/Ohvale.webp" alt="Ohvale" loading="lazy" width="261" height="180" />
              </div>
              <div className="logo-item">
                <img src="/images/logo clients/Qunfil.webp" alt="Qunfil" loading="lazy" width="350" height="180" />
              </div>
              <div className="logo-item">
                <img src="/images/logo clients/Valeos.webp" alt="Valeos" loading="lazy" width="180" height="180" />
              </div>
              <div className="logo-item">
                <img
                  src="/images/logo clients/Axistone Capital.webp"
                  alt="Axistone Capital"
                  loading="lazy"
                  width="379"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img
                  src="/images/logo clients/Villa de luxe Bonifacio.webp"
                  alt="Villa de luxe Bonifacio"
                  loading="lazy"
                  width="464"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img
                  src="/images/logo clients/Compagnie des Autocars Lyonnais.webp"
                  alt="Compagnie des Autocars Lyonnais"
                  loading="lazy"
                  width="494"
                  height="180"
                />
              </div>
              <div className="logo-item">
                <img src="/images/logo clients/Defikart.webp" alt="Defikart" loading="lazy" width="180" height="180" />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Dronespec.webp"
                  alt="Dronespec"
                  loading="lazy"
                  width="230"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Medical Market.webp"
                  alt="Medical Market"
                  loading="lazy"
                  width="617"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img src="/images/logo clients/Claimz.webp" alt="Claimz" loading="lazy" width="499" height="180" />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Be Cherry.webp"
                  alt="Be Cherry"
                  loading="lazy"
                  width="342"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img src="/images/logo clients/Ohvale.webp" alt="Ohvale" loading="lazy" width="261" height="180" />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img src="/images/logo clients/Qunfil.webp" alt="Qunfil" loading="lazy" width="350" height="180" />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img src="/images/logo clients/Valeos.webp" alt="Valeos" loading="lazy" width="180" height="180" />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Axistone Capital.webp"
                  alt="Axistone Capital"
                  loading="lazy"
                  width="379"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Villa de luxe Bonifacio.webp"
                  alt="Villa de luxe Bonifacio"
                  loading="lazy"
                  width="464"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img
                  src="/images/logo clients/Compagnie des Autocars Lyonnais.webp"
                  alt="Compagnie des Autocars Lyonnais"
                  loading="lazy"
                  width="494"
                  height="180"
                />
              </div>
              <div className="logo-item" inert aria-hidden="true">
                <img src="/images/logo clients/Defikart.webp" alt="Defikart" loading="lazy" width="180" height="180" />
              </div>
            </div>
          </div>
        </section>
        {/* ============ TESTIMONIAL ============ */}
        <section className="testimonial">
          <div className="container testimonial__inner">
            <span className="testimonial__quote" aria-hidden="true">
              <svg viewBox="0 0 40 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0c-4.4 0-8 3.6-8 8v16h16V8H8c0-.5.5-1 1-1h5V0H8zm20 0c-4.4 0-8 3.6-8 8v16h16V8h-8c0-.5.5-1 1-1h5V0h-6z" />
              </svg>
            </span>
            <blockquote className="testimonial__quote-text">
              Extrêmement content du travail effectué par l’agence{' '}
              <span className="testimonial__muted">Kameo, nouveau logo, charte graphique et site internet.</span>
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
                <span className="testimonial__role">Joonetsu knives</span>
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
                  notre équipe <span className="team__bracket team__bracket--bl" aria-hidden="true" />
                </span>
                <h2 className="team__title">L’équipe</h2>
              </div>
              <p className="team__intro">
                Nous sommes une équipe de créatifs passionnés qui conçoit des projets digitaux modernes et uniques.
                Chaque client bénéficie d’un accompagnement personnalisé et d’une expertise pointue pour se démarquer
                vraiment.
              </p>
            </div>
            <div className="team__grid">
              <article className="member">
                <div className="member__photo">
                  <img src="/images/benjamin.webp" alt="Benjamin Dayan" loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Benjamin Dayan">
                    <a
                      href="https://www.linkedin.com/in/benjamindayan/"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Benjamin Dayan</p>
                <p className="member__role">Président</p>
                <p style={MEMBER_TASK}>Direction de l’agence et pilotage des projets</p>
              </article>
              <article className="member">
                <div className="member__photo">
                  <img src="/images/Louison.webp" alt="Louison B." loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Louison B.">
                    <a
                      href="https://www.linkedin.com/in/louison-boutet/"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Louison B.</p>
                <p className="member__role">Directeur Général</p>
                <p style={MEMBER_TASK}>Gestion de l’agence et pilotage des projets</p>
              </article>
              <article className="member">
                <div className="member__photo">
                  <img src="/images/Anthony.webp" alt="Anthony" loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Anthony">
                    <a
                      href="https://www.linkedin.com/company/agence-kameo/posts/?feedView=all"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Anthony</p>
                <p className="member__role">Développeur</p>
                <p style={MEMBER_TASK}>Développement et intégration des sites</p>
              </article>
              <article className="member">
                <div className="member__photo">
                  <img src="/images/Angel.webp" alt="Angel C." loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Angel C.">
                    <a
                      href="https://www.linkedin.com/company/agence-kameo/posts/?feedView=all"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Angel C.</p>
                <p className="member__role">Designer</p>
                <p style={MEMBER_TASK}>Maquettes et design</p>
              </article>
              <article className="member">
                <div className="member__photo">
                  <img src="/images/Aysha.webp" alt="Aysha B." loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Aysha B.">
                    <a
                      href="https://www.linkedin.com/company/agence-kameo/posts/?feedView=all"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Aysha B.</p>
                <p className="member__role">Directrice artistique</p>
                <p style={MEMBER_TASK}>Direction artistique et maquettes</p>
              </article>
              <article className="member">
                <div className="member__photo">
                  <img src="/images/Kelly.webp" alt="Kelly M." loading="lazy" width="400" height="400" />
                  <div className="member__socials" aria-label="Réseaux sociaux de Kelly M.">
                    <a
                      href="https://www.linkedin.com/company/agence-kameo/posts/?feedView=all"
                      target="_blank"
                      rel="noopener"
                      className="member__social"
                      aria-label="LinkedIn"
                    >
                      <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                        <use href="/icons.svg#i-brands-linkedin-in" />
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="member__name">Kelly M.</p>
                <p className="member__role">Business Developer</p>
                <p style={MEMBER_TASK}>Développement commercial et prospection</p>
              </article>
            </div>
          </div>
        </section>
        {/* ============ COMPARATIF ============ */}
        <section className="comparison">
          <div className="container">
            <div className="comparison__head">
              <span className="comparison__eyebrow">
                <span className="comparison__bracket comparison__bracket--tr" aria-hidden="true" />
                Comparatif <span className="comparison__bracket comparison__bracket--bl" aria-hidden="true" />
              </span>
              <h2 className="comparison__title">Pourquoi travailler avec nous&nbsp;?</h2>
              <p className="comparison__text">Voici nos valeurs ajoutées qui fait notre différence&nbsp;:</p>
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
                    <h3 className="comp-col__title">Agences classiques&nbsp;:</h3>
                  </header>
                  <div className="comp-card">
                    <ul className="comp-list">
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Solutions standardisées et génériques
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Designs anciens qui vieillissent rapidement
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Interlocuteurs multiples et disponibilité limitée
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Prestations basiques et peu qualitatives
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Aucun suivi après livraison du projet
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--neg" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-xmark" />
                          </svg>
                        </span>
                        Tarifs hors de prix et coûts additionnels cachés
                      </li>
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
                    <h3 className="comp-col__title">Kameo&nbsp;:</h3>
                  </header>
                  <div className="comp-card">
                    <ul className="comp-list">
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-user-check" />
                          </svg>
                        </span>
                        Livrables personnalisables et sur-mesure
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-wand-magic-sparkles" />
                          </svg>
                        </span>
                        Rendus modernes et durables dans le temps
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-file-shield" />
                          </svg>
                        </span>
                        Chef de projet dédié (réactif &amp; à votre écoute 5j/7)
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-chart-column" />
                          </svg>
                        </span>
                        Services performants et haut de gamme
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-comment-dots" />
                          </svg>
                        </span>
                        Accompagne&nbsp;: Suivi, analyses, tracking
                      </li>
                      <li>
                        <span className="comp-ico comp-ico--pos" aria-hidden="true">
                          <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                            <use href="/icons.svg#i-solid-bullseye" />
                          </svg>
                        </span>
                        Tarifs accessibles et transparents
                      </li>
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
                Des questions&nbsp;? <br />
                <span className="faq__title-muted">Nous y répondons.</span>
              </h2>
              <p className="faq__lead">
                Tout ce que vous devez savoir sur notre processus et comment nous obtenons des résultats.
              </p>
              <div className="faq__cta">
                <p className="faq__cta-title">Vous n’avez pas eu votre réponse&nbsp;?</p>
                <p className="faq__cta-text">Parlons-en ensemble, notre équipe est là pour vous&nbsp;!</p>
                <Link href="/contact/" className="faq__cta-btn">
                  <span>Contactez-nous</span>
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
              <details className="faq-item" open>
                <summary>
                  <span>Quels sont vos délais de réalisation&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Les délais varient selon la complexité et le type de projet. Vous trouverez les délais précis pour
                    chaque prestation sur les pages de nos services, dans les rubriques GEO, Web et Image de marque du menu. Nous établissons
                    également un planning détaillé dès le début de notre collaboration.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Travaillez-vous avec des entreprises de toutes tailles&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Oui : indépendants, startups et PME. Chaque projet commence par un brief découverte de 30 minutes en
                    visio, gratuit, pour cadrer le besoin, quelle que soit la taille de l’entreprise.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Proposez-vous un suivi après la livraison&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Oui, nous assurons un suivi post-livraison systématique. Selon votre projet, cela inclut des
                    analyses de performances, du support technique, et des recommandations d’optimisation. Nous restons
                    disponibles 5j/7 pour vous accompagner.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Comment se déroule la collaboration&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Vos chefs de projet sont les deux dirigeants, Benjamin Dayan et Louison Boutet : ils suivent votre
                    projet du début à la fin. Vous bénéficiez de points réguliers, d’une
                    communication fluide et de validations à chaque étape clé. Tout est transparent et collaboratif pour
                    garantir un résultat qui vous ressemble.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Quels secteurs d’activité couvrez-vous&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Nous travaillons avec des secteurs variés&nbsp;: cosmétique, assurance, juridique, médical,
                    e-commerce, et bien d’autres. Notre approche sur-mesure nous permet de nous adapter à n’importe quel
                    univers métier.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Vos tarifs sont-ils fixes ou personnalisés&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Les deux. Nos sites WordPress ont des prix publics, fixés à l’avance (à partir de 1&nbsp;299&nbsp;€
                    HT pour une landing page), et les projets plus spécifiques sont chiffrés sur devis. Dans tous les
                    cas, vous recevez un devis détaillé sous 24&nbsp;h, sans coût caché.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>
                  <span>Puis-je modifier mon site après sa création&nbsp;?</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__body">
                  <p>
                    Bien sûr&nbsp;! Nous créons des sites facilement modifiables via des CMS intuitifs. Nous vous
                    formons à leur utilisation et restons disponibles pour toute assistance. Vous gardez le contrôle
                    total de votre contenu.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS }),
          websiteGraph({ path: PATH, title: TITLE }),
          faqSchema(FAQ, PATH),
        ]}
      />
    </>
  );
}
