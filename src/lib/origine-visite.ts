/*
 * Origine de la visite, transmise à Calendly avec chaque prise de rendez-vous (demande de Benjamin du
 * 15/12/2026, après un rendez-vous important arrivé sans aucune source).
 *
 * À l'arrivée sur le site (première page chargée dans l'onglet), on note dans le stockage de session
 * (clé « kameo_origine », sans cookie ni identifiant, effacé à la fermeture de l'onglet) :
 *  - les paramètres utm_* de l'adresse (annonces, liens suivis, « utm_source=chatgpt.com » ajouté par ChatGPT) ;
 *  - à défaut, l'origine lue dans le référent : moteur de recherche (« google », medium « recherche »),
 *    assistant IA (« chatgpt.com », medium « ia »), réseau social, autre site (medium « lien ») ou « direct » ;
 *  - la page d'arrivée.
 * Au moment d'afficher ou d'ouvrir le calendrier, ces informations partent dans les paramètres utm_* de
 * l'adresse Calendly, qui les garde dans le détail de la réservation (« UTM_Source », etc.) :
 *  - utm_source / utm_medium / utm_campaign / utm_content : ceux de la page en cours, sinon ceux de l'arrivée,
 *    sinon l'origine lue dans le référent ; les valeurs par défaut de la page (blog, landing) complètent les vides ;
 *  - utm_term (ou utm_content s'il est pris) : la page où le rendez-vous est pris, et la page d'arrivée si elle
 *    diffère, par exemple « /creation-site-wordpress/ (arrivée /blog/prix-site-internet/) ».
 * Politique de confidentialité, § 9.2 (FR et EN).
 */

export const UTM_KEYS = ['utm_campaign', 'utm_source', 'utm_medium', 'utm_content', 'utm_term'] as const;
export type UtmKey = (typeof UTM_KEYS)[number];
export type Utm = Partial<Record<UtmKey, string>>;

type Origine = { utm: Utm; source: string; medium: string; entree: string };

const STORAGE_KEY = 'kameo_origine';
const MAX_LEN = 200;

/** Assistants IA : le référent dit d'où vient le visiteur (medium « ia »). */
const IA = [
  'chatgpt.com',
  'chat.openai.com',
  'openai.com',
  'perplexity.ai',
  'gemini.google.com',
  'bard.google.com',
  'copilot.microsoft.com',
  'claude.ai',
  'chat.mistral.ai',
  'chat.deepseek.com',
  'grok.com',
  'meta.ai',
  'you.com',
];
/** Moteurs de recherche : [domaine, nom court] (medium « recherche »). */
const MOTEURS: [string, string][] = [
  ['bing.com', 'bing'],
  ['duckduckgo.com', 'duckduckgo'],
  ['qwant.com', 'qwant'],
  ['ecosia.org', 'ecosia'],
  ['search.yahoo.com', 'yahoo'],
  ['search.brave.com', 'brave'],
  ['yandex.ru', 'yandex'],
  ['yandex.com', 'yandex'],
  ['baidu.com', 'baidu'],
  ['lilo.org', 'lilo'],
];
/** Réseaux sociaux : [domaine, nom court] (medium « reseau-social »). */
const SOCIAUX: [string, string][] = [
  ['facebook.com', 'facebook'],
  ['instagram.com', 'instagram'],
  ['linkedin.com', 'linkedin'],
  ['lnkd.in', 'linkedin'],
  ['t.co', 'x'],
  ['x.com', 'x'],
  ['twitter.com', 'x'],
  ['youtube.com', 'youtube'],
  ['tiktok.com', 'tiktok'],
  ['pinterest.com', 'pinterest'],
  ['pinterest.fr', 'pinterest'],
  ['reddit.com', 'reddit'],
];

const surDomaine = (host: string, domaine: string) => host === domaine || host.endsWith(`.${domaine}`);

/** Origine d'un nom d'hôte (« www.google.fr » → google / recherche). */
export function classerHote(hote: string): { source: string; medium: string } {
  const host = hote.toLowerCase().replace(/^www\./, '');
  const ia = IA.find((d) => surDomaine(host, d));
  if (ia) return { source: ia, medium: 'ia' };
  // google.fr, google.com, news.google.com… et l'appli Google sur Android (android-app://com.google.android.googlequicksearchbox)
  if (/(^|\.)google\.[a-z.]+$/.test(host) || host.includes('googlequicksearchbox')) return { source: 'google', medium: 'recherche' };
  const moteur = MOTEURS.find(([d]) => surDomaine(host, d));
  if (moteur) return { source: moteur[1], medium: 'recherche' };
  const social = SOCIAUX.find(([d]) => surDomaine(host, d));
  if (social) return { source: social[1], medium: 'reseau-social' };
  return { source: host, medium: 'lien' };
}

/** Origine d'un référent ; null si c'est une page du site (origine inconnue : onglet ouvert depuis le site). */
export function classerReferent(referent: string, hoteDuSite: string): { source: string; medium: string } | null {
  if (!referent) return { source: 'direct', medium: 'direct' };
  let host: string;
  try {
    host = new URL(referent).hostname;
  } catch {
    return { source: 'direct', medium: 'direct' };
  }
  if (!host) return { source: 'direct', medium: 'direct' };
  const site = hoteDuSite.toLowerCase().replace(/^www\./, '');
  if (host.toLowerCase().replace(/^www\./, '') === site) return null;
  return classerHote(host);
}

const court = (v: string) => v.slice(0, MAX_LEN);

/** Paramètres utm_* d'une chaîne de requête (« ?utm_source=… »). */
export function utmDe(search: string): Utm {
  const q = new URLSearchParams(search);
  const utm: Utm = {};
  for (const k of UTM_KEYS) {
    const v = q.get(k)?.trim();
    if (v) utm[k] = court(v);
  }
  return utm;
}

const aDesUtm = (utm: Utm) => UTM_KEYS.some((k) => !!utm[k]);

function lire(): Origine | null {
  try {
    const brut = sessionStorage.getItem(STORAGE_KEY);
    return brut ? (JSON.parse(brut) as Origine) : null;
  } catch {
    return null;
  }
}

/** Note l'origine de la visite à la première page chargée de l'onglet (sans effet ensuite). */
export function noterArrivee(): void {
  if (typeof window === 'undefined' || lire()) return;
  const utm = utmDe(location.search);
  const origine = classerReferent(document.referrer, location.hostname);
  // Onglet ouvert depuis une page du site, sans paramètres : origine inconnue, rien à noter.
  if (!origine && !aDesUtm(utm)) return;
  const valeur: Origine = { utm, source: origine?.source ?? '', medium: origine?.medium ?? '', entree: court(location.pathname) };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(valeur));
  } catch {
    /* stockage indisponible (navigation privée stricte) : l'origine est relue sur la page en cours */
  }
}

/**
 * Paramètres utm_* à joindre à l'adresse Calendly (voir en tête de fichier). `defauts` : ceux de la page
 * (articles du blog, landing), qui complètent les champs restés vides.
 */
export function utmRendezVous(defauts: Utm = {}, ici: string = location.pathname): Utm {
  noterArrivee();
  const arrivee = lire();
  const page = utmDe(location.search);
  let utm: Utm = {};
  if (aDesUtm(page)) utm = { ...page };
  else if (arrivee && aDesUtm(arrivee.utm)) utm = { ...arrivee.utm };
  else if (arrivee?.source) utm = { utm_source: arrivee.source, utm_medium: arrivee.medium };
  else {
    // Pas d'arrivée notée (stockage indisponible) : le référent de la page en cours, s'il vient d'ailleurs.
    const origine = classerReferent(document.referrer, location.hostname);
    if (origine) utm = { utm_source: origine.source, utm_medium: origine.medium };
  }
  // « utm_source=chatgpt.com » sans medium (lien cité par ChatGPT) : medium déduit de la source, avant les
  // valeurs par défaut de la page (sinon « article » sur le blog).
  if (utm.utm_source && !utm.utm_medium) {
    const c = classerHote(utm.utm_source);
    if (c.medium !== 'lien') utm.utm_medium = c.medium;
  }
  for (const k of UTM_KEYS) if (!utm[k] && defauts[k]) utm[k] = defauts[k];
  const page_rdv = court(ici) + (arrivee?.entree && arrivee.entree !== ici ? ` (arrivée ${arrivee.entree})` : '');
  if (!utm.utm_term) utm.utm_term = court(page_rdv);
  else if (!utm.utm_content) utm.utm_content = court(page_rdv);
  return utm;
}

/** Adresse Calendly avec les paramètres utm_* du rendez-vous (les autres paramètres sont gardés). */
export function avecOrigine(adresse: string, defauts: Utm = {}): string {
  try {
    const url = new URL(adresse);
    for (const k of UTM_KEYS) url.searchParams.delete(k);
    const utm = utmRendezVous(defauts);
    for (const k of UTM_KEYS) if (utm[k]) url.searchParams.set(k, utm[k]!);
    return url.toString();
  } catch {
    return adresse;
  }
}
