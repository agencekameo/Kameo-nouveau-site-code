/**
 * Données globales du site — équivalent du panneau Customizer « Kameo » du thème
 * WordPress (kameo_opt) et des « chiffres de preuve » (section 00 de functions.php).
 * Toute affirmation chiffrée du site passe par ces constantes.
 */
export const SITE_URL = 'https://agence-kameo.fr';
export const SITE_NAME = 'Agence Kameo';

export const CONTACT = {
  phone: '06 62 37 99 85',
  phoneE164: '+33662379985',
  phoneDisplayIntl: '+33 6 62 37 99 85',
  email: 'contact@agence-kameo.fr',
  /** Même écriture partout (NAP) : voir ADDRESS pour la version structurée. */
  address: '9 rue des Colonnes, 75002 Paris',
  calendly: 'https://calendly.com/contact-agence-kameo/30min',
  /** Discussion WhatsApp (même numéro que le téléphone). */
  whatsapp: 'https://wa.me/33662379985',
} as const;

/**
 * Identité de la société (mentions légales), source unique des données structurées.
 * Le SIREN est formé des 9 premiers chiffres du SIRET.
 */
export const COMPANY = {
  /** Nom commercial. */
  name: 'Kameo',
  alternateName: 'Agence Kameo',
  /** Dénomination sociale ; forme juridique : SAS. */
  legalName: 'KAMEO',
  legalForm: 'SAS',
  siret: '98057398400021',
  siren: '980573984',
  vatID: 'FR54980573984',
  foundingDate: '2023-10-11',
  /** Équipe : 6 personnes, dirigeants compris. */
  teamSize: 6,
} as const;

/**
 * Adresse publique (adresse de correspondance). Personne ne travaille à cette adresse
 * et aucun client n'y est reçu : les rendez-vous se font en visio. Le siège social
 * est à Labège : voir HEAD_OFFICE.
 */
export const ADDRESS = {
  streetAddress: '9 rue des Colonnes',
  postalCode: '75002',
  addressLocality: 'Paris',
  addressRegion: 'Île-de-France',
  addressCountry: 'FR',
} as const;

/**
 * Siège social inscrit au registre, seul établissement ouvert (celui du SIRET de COMPANY).
 * Quand le transfert à Paris sera inscrit : mettre à jour ce bloc, HEAD_OFFICE_LINE, le SIRET,
 * les mentions légales, la politique de confidentialité, llms.txt et humans.txt.
 */
export const HEAD_OFFICE = {
  streetAddress: '1862 avenue La Lauragaise',
  postalCode: '31670',
  addressLocality: 'Labège',
  addressRegion: 'Occitanie',
  addressCountry: 'FR',
} as const;

/** Le siège en une ligne : pied de page, Contact et Notre agence. */
export const HEAD_OFFICE_LINE = '1862 avenue La Lauragaise, 31670 Labège (transfert à Paris en cours)';

/** Joignabilité par téléphone et e-mail (ce ne sont pas des horaires d'accueil). */
export const HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '09:00',
  closes: '17:00',
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/agence_kameo/',
  linkedin: 'https://www.linkedin.com/company/agence-kameo/',
  /** Profil LinkedIn de Benjamin (vérifié le 30/11/2026 ; l'ancienne adresse « benjamin-dayan » renvoyait une 404). */
  founderLinkedin: 'https://www.linkedin.com/in/benjamindayan/',
  trustpilot: 'https://fr.trustpilot.com/review/agence-kameo.fr',
} as const;

/**
 * Fiches officielles de l'agence (annuaires, plateformes, registre), reprises en sameAs.
 * Les avis Trustpilot ne sont jamais balisés en Review / AggregateRating : Google interdit
 * de baliser des avis recueillis sur un autre site.
 */
export const PROFILES = {
  sortlist: 'https://www.sortlist.fr/agency/kameo',
  /** Adresse historique de la fiche Sortlist, conservée. */
  sortlistCom: 'https://www.sortlist.com/agency/kameo',
  laFabriqueDuNet: 'https://www.lafabriquedunet.fr/agences/agence/kameo',
  codeur: 'https://www.codeur.com/-agencekameo',
  pappers: 'https://www.pappers.fr/entreprise/kameo-980573984',
} as const;

/* Chiffres arrêtés avec le client le 09/10/2026 (voir thème v2.10.0). */
export const PROOF = {
  projetsTotal: 50,
  avisNombre: 26,
  avisNote: '4,6',
} as const;
export const avisNoteSchema = () => PROOF.avisNote.replace(',', '.');

/**
 * Date du dernier relevé des chiffres publics : note et nombre d'avis Trustpilot et sites livrés (PROOF), équipe de
 * 6 personnes. Affichée sur /agence-wordpress-paris/ (plan d'action GEO de Kameo, tâche 10 : « indiquer la date de
 * relevé de chaque chiffre »). À avancer à chaque nouveau relevé.
 */
export const CHIFFRES_AU = '30 novembre 2026';
/**
 * Date des tarifs WordPress affichés (landing 1 299, vitrine 1 999, e-commerce 2 999,99 € HT), sur
 * /agence-wordpress-paris/ et /creation-site-wordpress/ (plan d'action GEO, tâche 3 : « dater les tarifs »).
 * À avancer quand un prix change.
 */
export const TARIFS_WP_AU = '30 novembre 2026';

/* Coordonnées de l'établissement, source unique (kameo_geo). */
export const GEO = { lat: '48.8688998', lng: '2.3398863' } as const;

/* Script de suivi injecté dans le <head> de toutes les pages (kameo_head_scripts). */
export const TRACKER = {
  src: 'https://taap.it/scripts/tracker.js',
  project: 'pk_35a0d6dabc61e293c20a1f243568f00f',
} as const;

/* Date de dernière mise à jour du contenu des pages (sitemaps). À avancer quand une page change. */
/** Icône du site (mêmes fichiers et adresses que sous WordPress). */
export const SITE_ICON = '/wp-content/uploads/2026/05/cropped-favicon-dark';

/** Balise de validation de la propriété Search Console, présente sur l'accueil WordPress. */
export const GOOGLE_SITE_VERIFICATION = 'i8B4YTZYfB95QooLeJsDbIMjkJtJ-zv4_r8QuzANVw0';

/** Balise de validation de Bing Webmaster Tools (compte dev.agencekameo, 13/11/2026). À garder : Bing la revérifie. */
export const BING_SITE_VERIFICATION = 'B3DFF50B5A3DB81F33893A4E168A3DF9';

export const CONTENT_UPDATED = '2026-11-03T10:00:00+00:00';

/** URL absolue d'un chemin du site ; une URL déjà absolue (images de l'outil de rédaction) est gardée telle quelle. */
export const abs = (path = '/') => (/^https?:\/\//i.test(path) ? path : SITE_URL + (path.startsWith('/') ? path : '/' + path));
export const img = (file: string) => '/images/' + file.split('/').map(encodeURIComponent).join('/');
