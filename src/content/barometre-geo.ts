/**
 * Baromètre des prix du GEO en France : tâche 11 du plan GEO du 07/12/2026, faite le 08/12/2026 à la demande
 * de Benjamin. Le guide des prix /blog/prix-geo/ devient ce baromètre annuel (proposition du 07/12/2026) : une
 * seule page sur le sujet, à la même adresse, plutôt qu'une page « baromètre » qui ferait concurrence au guide.
 *
 * Ce fichier est la source unique des tableaux du baromètre (repères <!-- barometre-geo:… --> du guide, remplacés
 * à l'affichage par barometreGeo) et de ses données structurées (Dataset, offres avec PriceSpecification) : le
 * balisage décrit toujours exactement ce que lit le visiteur.
 *
 * Règles du relevé :
 * - seuls comptent les prix affichés publiquement (pages tarifs, conditions générales), jamais un devis ;
 * - les agences et freelances ne sont pas nommés (consigne du relevé de novembre : « ne pas citer de prix d'une
 *   agence nommée ») ; les outils le sont, leurs prix publics étant les mêmes pour tous ;
 * - Kameo est exclu des calculs (ses prix sont dans le tableau de Kameo, plus bas dans le guide) ;
 * - un prestataire compte une fois, pour son prix d'entrée (le plus bas affiché pour une offre GEO).
 * Détail et sources de chaque prix : research_notes/Offres GEO concurrentes et grille Kameo/ (relevé du 20/11/2026).
 *
 * Édition suivante : novembre 2027, même méthode. Mettre à jour les dates ci-dessous, les listes de prix et
 * la date « modified » de l'article.
 */
import { auditsGeo, euros, nombre, plansGeo, prixDuJour } from '@/content/geo';
import { SITE_URL, abs } from '@/lib/site';

export const BAROMETRE_PATH = '/blog/prix-geo/';

export const BAROMETRE = {
  edition: 2026,
  /** Relevé des agences, freelances et repères publiés. */
  releve: { debut: '2026-11-09', fin: '2026-11-20', texte: 'du 9 au 20 novembre 2026' },
  /** Prix des outils revérifiés sur la page tarifs de chaque éditeur. */
  outils: { date: '2026-12-08', texte: '8 décembre 2026' },
  publie: '2026-12-08',
  prochaineEdition: 'novembre 2027',
};

const ORG_ID = SITE_URL + '/#organization';

/* ============================== Synthèse ============================== */

type Fourchette = {
  type: string;
  min: number;
  /** Absent : « à partir de ». */
  max?: number;
  mensuel: boolean;
  /** true : prix HT ; false : prix tels qu'affichés, HT ou non selon le prestataire (rien dans le balisage). */
  ht: boolean;
  texte: string;
};

/** Fourchettes par type d'offre (relevé de novembre 2026, hors Kameo). */
export const SYNTHESE: Fourchette[] = [
  { type: 'Audit par un freelance ou sur une plateforme', min: 200, max: 600, mensuel: false, ht: false, texte: '200 à 600 €' },
  { type: "Audit packagé d'une petite structure", min: 600, max: 1500, mensuel: false, ht: false, texte: '600 à 1 500 €' },
  { type: "Audit d'une agence française", min: 1000, max: 5000, mensuel: false, ht: true, texte: '1 000 à 5 000 € HT' },
  // Outils : premier palier payant, voir OUTILS.
  { type: 'Outil de suivi seul, premier palier payant', min: 30, max: 300, mensuel: true, ht: false, texte: 'environ 30 à 300 € par mois' },
  { type: "Accompagnement d'agence, entrée de gamme PME", min: 350, max: 1000, mensuel: true, ht: true, texte: '350 à 1 000 € HT par mois' },
  { type: "Accompagnement d'agence, cœur du marché PME", min: 1000, max: 3000, mensuel: true, ht: true, texte: '1 000 à 3 000 € HT par mois' },
  { type: "Accompagnement d'une grande agence", min: 3000, mensuel: true, ht: false, texte: "à partir d'environ 3 000 € par mois" },
];

/* ============================== Outils ============================== */

type Outil = {
  nom: string;
  url: string;
  francais?: boolean;
  devise: 'EUR' | 'USD';
  /** Prix affichés HT (true), ou sans précision (undefined). */
  ht?: boolean;
  entree: { palier: string; prix: number; suit: string };
  /** Palier public le plus cher. */
  haut?: { palier: string; prix: number };
  /** À la place de haut : « Formule unique », « Enterprise sur devis »… */
  hautTexte?: string;
};

/**
 * Outils de suivi à prix public, vérifiés le 08/12/2026 sur la page tarifs de chaque éditeur, prix vus depuis la
 * France (Peec AI et LLMrefs affichent alors des euros, Semrush 94,94 € pour 99 $). Ahrefs Brand Radar est écarté :
 * ses packs de questions dépendent d'un abonnement Ahrefs et ses deux pages tarifs se contredisent.
 * Changement depuis le 20/11/2026 : Scrunch a remplacé Starter (300 $) et Growth (500 $) par Core (250 $), compté en réponses.
 */
export const OUTILS: Outil[] = [
  { nom: 'Otterly.AI', url: 'https://otterly.ai/pricing', devise: 'EUR', ht: true, entree: { palier: 'Lite', prix: 29, suit: '16 questions, 4 IA au choix' }, haut: { palier: 'Premium', prix: 489 } },
  { nom: 'Citeme', url: 'https://www.citeme.io/fr/pricing', francais: true, devise: 'EUR', ht: true, entree: { palier: 'Starter', prix: 69, suit: '50 questions par jour, 3 IA au choix' }, haut: { palier: 'Pro', prix: 349 } },
  { nom: 'Meteoria', url: 'https://meteoria.ai/tarifs', francais: true, devise: 'EUR', entree: { palier: 'Starter', prix: 75, suit: '25 questions, 3 IA au choix' }, haut: { palier: 'Entreprise', prix: 700 } },
  { nom: 'LLMrefs', url: 'https://llmrefs.com/pricing', devise: 'EUR', entree: { palier: 'All in One', prix: 79, suit: '500 questions, 9 IA' }, hautTexte: 'Formule unique' },
  { nom: 'Qwairy', url: 'https://www.qwairy.co/pricing', francais: true, devise: 'EUR', ht: true, entree: { palier: 'Starter', prix: 79, suit: '2 500 crédits, questions illimitées, 13 IA' }, haut: { palier: 'Business', prix: 449 } },
  { nom: 'SE Visible (SE Ranking)', url: 'https://visible.seranking.com/pricing/', devise: 'EUR', entree: { palier: 'Basic', prix: 80, suit: '75 questions, 5 IA' }, haut: { palier: 'Agency', prix: 355 } },
  { nom: 'Peec AI', url: 'https://peec.ai/pricing', devise: 'EUR', entree: { palier: 'Starter', prix: 85, suit: '50 questions, 3 IA au choix' }, haut: { palier: 'Advanced', prix: 425 } },
  { nom: 'Semrush AI Visibility Toolkit', url: 'https://www.semrush.com/pricing/ai/', devise: 'EUR', entree: { palier: 'Formule de base', prix: 94.94, suit: '25 questions, 4 IA' }, hautTexte: 'Enterprise sur devis' },
  { nom: 'Rankscale', url: 'https://rankscale.ai/pricing', devise: 'EUR', entree: { palier: 'Pro', prix: 99, suit: "1 200 crédits (jusqu'à 4 800 réponses), plus de 17 IA" }, haut: { palier: 'Enterprise', prix: 780 } },
  { nom: 'Scrunch', url: 'https://scrunch.com/pricing/', devise: 'USD', entree: { palier: 'Core', prix: 250, suit: '15 000 réponses par mois, 8 IA' }, hautTexte: 'Enterprise sur devis' },
  { nom: 'AthenaHQ', url: 'https://www.athenahq.ai/pricing', devise: 'USD', entree: { palier: 'Starter', prix: 295, suit: '3 600 crédits, 11 IA' }, hautTexte: 'Enterprise sur devis' },
];

/** Outils vendus sur devis seulement, à la même date. */
export const OUTILS_DEVIS: string[] = ['Profound', 'GetMint'];

/* ============================== Audits ============================== */

/**
 * Prix d'entrée des audits GEO payants à prix public (relevé du 20/11/2026, hors Kameo), un par prestataire.
 * NEWP 500 € HT, Beeleven 500 € HT, DigiGab 500 €, Genn 899 € HT, ARETA 990 € HT, Askly 1 000 €, Méridien 1 200 € HT,
 * Triaina 1 700 €, NEXUS GEO 1 750 € TTC, RobZ IA 1 990 €, Webconversion 2 000 € HT, Arkeris 2 500 € HT, Junto 2 670 €.
 */
const PRIX_AUDITS = [500, 500, 500, 899, 990, 1000, 1200, 1700, 1750, 1990, 2000, 2500, 2670];

/**
 * Prestataires qui offrent un premier audit ou pré-audit fait par une personne (relevé du 20/11/2026) : Archipel et
 * ses marques (comptés une fois), Jalousie, DICREA, Datashake, Keyweo, Optimize 360, Pixalione, Onze. Les scores
 * automatiques (Junto, Eskimoz) et les tests de 3 questions ne comptent pas.
 */
const AUDITS_OFFERTS = 8;

type Tranche = { tranche: string; min: number; max?: number; contenu: string };

const TRANCHES_AUDITS: Tranche[] = [
  { tranche: 'De 500 à 999 €', min: 500, max: 999, contenu: "De 50 à 100 questions quand le nombre est affiché, posées à 2 à 7 IA, avec un diagnostic et des recommandations." },
  { tranche: 'De 1 000 à 1 999 €', min: 1000, max: 1999, contenu: "Comparaison avec 3 à 5 concurrents et plan d'action sur 6 à 12 mois. Remis en 10 jours à 3 semaines quand le délai est affiché." },
  { tranche: '2 000 € et plus', min: 2000, contenu: "Surtout des agences établies : audits plus larges (concurrence, contenus, feuille de route sur 12 mois), jusqu'à 5 000 € HT environ." },
];

/* ============================== Accompagnements ============================== */

/**
 * Prix d'entrée mensuels des accompagnements GEO à prix public (relevé du 20/11/2026, hors Kameo), un par prestataire.
 * DICREA 250 € (GEO dans une offre SEO), ZivRank 340 € HT (suivi seul), NEWP 350 € HT, Triaina 500 €, MagicGEO 500 € HT,
 * DigiGab 500 €, Ma Réputation En Ligne 590 €, Archipel 990 € HT, ARETA 990 € HT, Webconversion 1 000 € HT, Genn 1 500 € HT,
 * Méridien 1 500 €, Junto 1 780 € HT, Askly 2 200 €, Arkeris 2 500 € HT, Primelis 65 000 € par an (≈ 5 417 € par mois).
 */
const PRIX_MENSUELS = [250, 340, 350, 500, 500, 500, 590, 990, 990, 1000, 1500, 1500, 1780, 2200, 2500, 5417];

const TRANCHES_MENSUELLES: Tranche[] = [
  { tranche: 'Moins de 500 €', min: 0, max: 499, contenu: 'Offres partielles : suivi seul, ou GEO inclus dans une offre SEO.' },
  { tranche: 'De 500 à 999 €', min: 500, max: 999, contenu: "L'entrée la plus fréquente chez les petites agences : mesure mensuelle et recommandations, avec ou sans contenus selon l'offre." },
  { tranche: 'De 1 000 à 2 499 €', min: 1000, max: 2499, contenu: "Contenus chaque mois (4 à 6 quand le nombre est affiché), travail sur les sources externes, interlocuteur dédié." },
  { tranche: '2 500 € et plus', min: 2500, contenu: 'Dispositifs complets et grands comptes, avec des forfaits annuels à partir de 65 000 €.' },
];

/** Durée d'engagement minimale affichée (relevé du 20/11/2026) : nombre de prestataires. */
const ENGAGEMENTS: { duree: string; nb: number }[] = [
  { duree: 'Aucun engagement', nb: 2 }, // NEWP, ARETA
  { duree: '3 mois', nb: 2 }, // Triaina, Askly
  { duree: '6 mois', nb: 4 }, // Archipel, Genn, ZivRank, Méridien
  { duree: '12 mois fermes', nb: 1 }, // MagicGEO
];

/* ============================== Calculs et rendu ============================== */

const mediane = (liste: number[]) => {
  const t = [...liste].sort((a, b) => a - b);
  const m = Math.floor(t.length / 2);
  return t.length % 2 ? t[m] : Math.round((t[m - 1] + t[m]) / 2);
};
const dans = (t: Tranche) => (n: number) => n >= t.min && (t.max === undefined || n <= t.max);

/** Espaces insécables de la typographie française, comme dans les autres repères des articles. */
const insecables = (s: string) => s.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');
const montant = (n: number, devise: Outil['devise']) => (devise === 'USD' ? `${nombre(n)} $` : euros(n));
const lien = (href: string, texte: string) => `<a href="${href}" target="_blank" rel="noopener">${texte}</a>`;

const syntheseHtml = () =>
  [
    `<table><thead><tr><th>Type d'offre</th><th>Prix relevé (baromètre Kameo ${BAROMETRE.edition})</th></tr></thead><tbody>`,
    ...SYNTHESE.map((f) => `<tr><td>${f.type}</td><td>${f.texte}</td></tr>`),
    '</tbody></table>',
  ].join('');

const outilsHtml = () =>
  [
    '<table><thead><tr><th>Outil</th><th>Premier palier payant</th><th>Ce qu\'il suit</th><th>Palier public le plus cher</th></tr></thead><tbody>',
    ...OUTILS.map(
      (o) =>
        `<tr><td>${lien(o.url, o.nom)}${o.francais ? ' (français)' : ''}</td><td>${o.entree.palier} : ${montant(o.entree.prix, o.devise)} par mois${o.ht ? ' HT' : ''}</td><td>${o.entree.suit}</td><td>${o.haut ? `${o.haut.palier} : ${montant(o.haut.prix, o.devise)} par mois${o.ht ? ' HT' : ''}` : (o.hautTexte ?? '')}</td></tr>`,
    ),
    '</tbody></table>',
    `<p>Prix mensuels sans engagement, hors remise annuelle, tels qu'affichés depuis la France le ${BAROMETRE.outils.texte} (en dollars pour les outils qui ne facturent qu'en dollars). Les outils comptés en crédits ou en réponses ne donnent pas de nombre de questions : leur premier palier ne se compare pas directement aux autres. LLMrefs présente son prix comme une offre limitée dans le temps.${
      OUTILS_DEVIS.length ? ` ${OUTILS_DEVIS.join(' et ')} ne vendent que sur devis.` : ''
    }</p>`,
  ].join('');

const tranchesHtml = (tranches: Tranche[], prix: number[], unite: string) =>
  [
    `<table><thead><tr><th>Prix d'entrée${unite}</th><th>Prestataires</th><th>Ce que l'on obtient en général</th></tr></thead><tbody>`,
    ...tranches.map((t) => `<tr><td>${t.tranche}</td><td>${prix.filter(dans(t)).length} sur ${prix.length}</td><td>${t.contenu}</td></tr>`),
    '</tbody></table>',
  ].join('');

const auditsHtml = () =>
  [
    tranchesHtml(TRANCHES_AUDITS, PRIX_AUDITS, ''),
    `<p>Sur les ${PRIX_AUDITS.length} audits GEO à prix public relevés (hors Kameo), le prix d'entrée médian est de <strong>${euros(mediane(PRIX_AUDITS))}</strong>, la plupart du temps HT. Au moins ${AUDITS_OFFERTS} autres prestataires offrent un premier audit, souvent pour proposer ensuite un accompagnement de plusieurs mois.</p>`,
  ].join('');

const accompagnementsHtml = () =>
  [
    tranchesHtml(TRANCHES_MENSUELLES, PRIX_MENSUELS, ', par mois'),
    `<p>Sur les ${PRIX_MENSUELS.length} accompagnements GEO à prix public relevés (hors Kameo), le prix d'entrée médian est de <strong>${euros(mediane(PRIX_MENSUELS))} par mois</strong>, la plupart du temps HT.</p>`,
    '<table><thead><tr><th>Engagement minimum affiché</th><th>Prestataires</th></tr></thead><tbody>',
    ...ENGAGEMENTS.map((e) => `<tr><td>${e.duree}</td><td>${e.nb}</td></tr>`),
    '</tbody></table>',
    `<p>Les ${PRIX_MENSUELS.length - ENGAGEMENTS.reduce((n, e) => n + e.nb, 0)} autres prestataires du relevé n'affichent pas de durée minimale claire. Chez Kameo : 6 mois, puis sans engagement.</p>`,
  ].join('');

const reperesHtml = () =>
  [
    '<table><thead><tr><th>Source</th><th>Ce qu\'elle mesure</th><th>Résultat</th></tr></thead><tbody>',
    `<tr><td>${lien('https://www.lafabriquedunet.fr/agences/pages/agences-geo/tarifs', 'La Fabrique du Net')}, calcul du 19 novembre 2026</td><td>Budget d'un projet GEO confié à une agence, sur 386 budgets</td><td>Médiane de 5 000 € : 4 000 € pour une TPE, 7 000 € pour une PME, 17 500 € pour un grand groupe</td></tr>`,
    `<tr><td>${lien('https://www.koino.fr/articles/top-10-des-meilleures-agences-de-referencement-ia-seo-aio-geo-en-france', 'Koïno')}, classement mis à jour le 17 novembre 2026</td><td>Agences de référencement IA qui affichent un prix GEO</td><td>2 sur 10</td></tr>`,
    `<tr><td>Kameo, relevé du 20 novembre 2026</td><td>Agences établies (SEO et GEO) qui affichent un prix GEO sur leur site</td><td>3 sur 12</td></tr>`,
    '</tbody></table>',
  ].join('');

const faqOutilsHtml = () => {
  const outil = SYNTHESE.find((f) => f.type.startsWith('Outil'));
  return OUTILS.length && outil
    ? `<p>Selon notre baromètre (prix vérifiés le ${BAROMETRE.outils.texte}), le premier palier payant d'un outil de suivi coûte ${outil.texte}, pour quelques dizaines à quelques centaines de questions suivies. Ces outils mesurent votre visibilité dans les IA, mais ne corrigent rien : il faut encore quelqu'un pour agir.</p>`
    : '';
};

/** Remplace les repères <!-- barometre-geo:… --> du guide des prix par les tableaux du baromètre. */
export const barometreGeo = (html: string): string => {
  const blocs: Record<string, () => string> = {
    synthese: syntheseHtml,
    outils: outilsHtml,
    audits: auditsHtml,
    accompagnements: accompagnementsHtml,
    reperes: reperesHtml,
    'faq-outils': faqOutilsHtml,
  };
  return html.replace(/<!-- barometre-geo:([a-z-]+) -->/g, (repere, nom: string) => (blocs[nom] ? insecables(blocs[nom]()) : repere));
};

/* ============================== Données structurées ============================== */

type Json = Record<string, unknown>;

const prixSpec = (o: { min: number; max?: number; mensuel: boolean; ht?: boolean; devise?: string }): Json => ({
  '@type': o.mensuel ? 'UnitPriceSpecification' : 'PriceSpecification',
  priceCurrency: o.devise ?? 'EUR',
  minPrice: o.min,
  ...(o.max !== undefined ? { maxPrice: o.max } : {}),
  ...(o.ht ? { valueAddedTaxIncluded: false } : {}),
  ...(o.mensuel ? { unitCode: 'MON', unitText: 'mois', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } : {}),
});

const prixFixe = (prix: number, mensuel: boolean, devise: string, ht?: boolean): Json => ({
  '@type': mensuel ? 'UnitPriceSpecification' : 'PriceSpecification',
  price: prix,
  priceCurrency: devise,
  ...(ht ? { valueAddedTaxIncluded: false } : {}),
  ...(mensuel ? { unitCode: 'MON', unitText: 'mois', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } : {}),
});

/** Offres de marché (fourchettes, sans vendeur) : une par ligne de la synthèse. */
const offresMarche = (): Json[] =>
  SYNTHESE.map((f) => ({
    '@type': 'AggregateOffer',
    name: f.type,
    priceCurrency: 'EUR',
    lowPrice: f.min,
    ...(f.max !== undefined ? { highPrice: f.max } : {}),
    areaServed: { '@type': 'Country', name: 'France' },
    itemOffered: { '@type': 'Service', name: f.type, serviceType: f.type.startsWith('Outil') ? 'Suivi de la visibilité dans les IA' : 'Generative Engine Optimization (GEO)' },
    priceSpecification: prixSpec(f),
  }));

/** Offres des outils nommés, avec leur éditeur. */
const offresOutils = (): Json[] =>
  OUTILS.map((o) => ({
    '@type': 'Offer',
    name: `${o.nom}, ${o.entree.palier}`,
    url: o.url,
    price: o.entree.prix,
    priceCurrency: o.devise,
    offeredBy: { '@type': 'Organization', name: o.nom, url: new URL(o.url).origin + '/' },
    itemOffered: { '@type': 'Service', name: `${o.nom} : ${o.entree.suit}`, serviceType: 'Suivi de la visibilité dans les IA' },
    priceSpecification: prixFixe(o.entree.prix, true, o.devise, o.ht),
  }));

/** Offres de Kameo, aux prix du jour (mêmes sources que le tableau de Kameo dans le guide). */
const offresKameo = (): Json[] =>
  [...auditsGeo(), ...plansGeo()].map((o) => ({
    '@type': 'Offer',
    name: `Kameo, ${o.name}`,
    url: abs(o.monthly ? '/accompagnement-geo/' : '/audit-geo/'),
    price: prixDuJour(o),
    priceCurrency: 'EUR',
    offeredBy: { '@id': ORG_ID },
    itemOffered: { '@type': 'Service', name: o.name, serviceType: 'Generative Engine Optimization (GEO)', provider: { '@id': ORG_ID } },
    priceSpecification: prixFixe(prixDuJour(o), o.monthly, 'EUR', true),
  }));

/** Données structurées du baromètre, pour le guide des prix seulement. */
export const barometreSchema = (path: string, modifie: string): Json[] => {
  if (path !== BAROMETRE_PATH) return [];
  const url = abs(path);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      '@id': url + '#barometre',
      name: `Baromètre des prix du GEO en France, édition ${BAROMETRE.edition}`,
      alternateName: `Prix du GEO en ${BAROMETRE.edition}`,
      description: `Prix affichés publiquement en France pour le GEO (référencement IA) : outils de suivi de la visibilité dans les IA, audits GEO et accompagnements mensuels d'agences. Relevé ${BAROMETRE.releve.texte}, prix des outils vérifiés le ${BAROMETRE.outils.texte}. Médiane des prix d'entrée : ${euros(mediane(PRIX_AUDITS))} pour un audit (${PRIX_AUDITS.length} prix), ${euros(mediane(PRIX_MENSUELS))} par mois pour un accompagnement (${PRIX_MENSUELS.length} prix). Édition annuelle, prochaine en ${BAROMETRE.prochaineEdition}.`,
      url,
      inLanguage: 'fr-FR',
      isAccessibleForFree: true,
      creator: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      datePublished: BAROMETRE.publie,
      dateModified: modifie,
      temporalCoverage: `${BAROMETRE.releve.debut}/${BAROMETRE.outils.date}`,
      spatialCoverage: { '@type': 'Country', name: 'France' },
      keywords: ['prix GEO', 'tarif audit GEO', 'prix agence GEO', 'prix référencement IA', 'outil de suivi IA', 'Generative Engine Optimization'],
      measurementTechnique:
        "Relevé des prix affichés publiquement sur le site des prestataires (pages tarifs, conditions générales), sans demande de devis. Un prix d'entrée par prestataire. Kameo exclu des calculs.",
      variableMeasured: [
        { '@type': 'PropertyValue', name: "Prix d'entrée médian d'un audit GEO", value: mediane(PRIX_AUDITS), minValue: Math.min(...PRIX_AUDITS), maxValue: Math.max(...PRIX_AUDITS), unitText: 'EUR' },
        { '@type': 'PropertyValue', name: "Prix d'entrée médian d'un accompagnement GEO", value: mediane(PRIX_MENSUELS), minValue: Math.min(...PRIX_MENSUELS), maxValue: Math.max(...PRIX_MENSUELS), unitText: 'EUR par mois' },
      ],
      mentions: [...offresMarche(), ...offresOutils(), ...offresKameo()],
      isPartOf: { '@id': url + '#article' },
    },
  ];
};
