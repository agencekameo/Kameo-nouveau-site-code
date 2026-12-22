/**
 * Données structurées — port de la section 9b de functions.php (v2.10.7).
 * Mêmes entités, mêmes @id : Person #benjamin et #louison, Organization
 * #organization, BreadcrumbList, Blog, BlogPosting, ItemList, Service + Offer,
 * CreativeWork des réalisations.
 *
 * Une seule entité décrit l'entreprise : #organization, à laquelle tout renvoie.
 * La fiche ProfessionalService/LocalBusiness #localbusiness, qui la doublait (même nom, même
 * adresse, même zone, plus un priceRange « €€ »), a été retirée le 16/11/2026 à la demande de
 * Benjamin : deux entreprises décrites brouillent l'identité de Kameo. Ne pas recréer de seconde entité.
 * Depuis le 07/12/2026, à la demande de Benjamin (« je le veux quand même, la balise »), cette entité
 * unique porte les deux types Organization et ProfessionalService (siège à Paris, service GEO) :
 * toujours sans horaires d'ouverture ni accueil de clients, les rendez-vous se faisant en visio.
 *
 * Identité : uniquement des faits vérifiés (mentions légales, site.ts). Pas de Review
 * ni d'AggregateRating issus de Trustpilot (avis recueillis sur un autre site, interdit
 * par les consignes Google) : Trustpilot n'apparaît qu'en sameAs. Pas d'horaires
 * d'ouverture sur l'adresse parisienne, où aucun client n'est reçu : les horaires
 * sont ceux de la joignabilité (ContactPoint.hoursAvailable).
 */
import { GEO_ENGINES, GEO_PROMO, auditsGeo, euros, fourchetteQuestions, grilleDecembreActive, plansGeo, prixApresOffre, prixDuJour } from '@/content/geo';
import * as GeoEn from '@/content/en/geo';
import { pageInfo } from '@/content/pages';
import { isEnPath, toEn, type Lang } from './i18n';
import { ADDRESS, COMPANY, CONTACT, HOURS, PROFILES, SITE_URL, SOCIAL, abs } from './site';

const HOME = SITE_URL + '/';
const ORG_ID = HOME + '#organization';
export const BENJAMIN_ID = HOME + '#benjamin';
const LOUISON_ID = HOME + '#louison';
const LOGO = abs('/images/hero.webp');
const OG_IMG = abs('/images/og-image.jpg');

type Json = Record<string, unknown>;
export type Crumb = { name: string; path: string };

/* Zone d'intervention : Paris, l'Île-de-France et le reste de la France (rendez-vous en visio). */
const areaServed = (): Json[] => [
  { '@type': 'City', name: 'Paris' },
  { '@type': 'AdministrativeArea', name: 'Île-de-France' },
  { '@type': 'Country', name: 'France' },
];

/* Le siège social, seule adresse de la société (statuts du 27/11/2026). */
const postalAddresses = (): Json[] => [{ '@type': 'PostalAddress', name: 'Siège social', ...ADDRESS }];

/* Téléphone et e-mail, joignables du lundi au vendredi de 9 h à 17 h, en français et en anglais. */
const contactPoint = (): Json => ({
  '@type': 'ContactPoint',
  contactType: 'customer service',
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  url: abs('/contact/'),
  areaServed: 'FR',
  // Clients suivis en français et en anglais (Benjamin, 07/12/2026).
  availableLanguage: ['fr', 'en'],
  hoursAvailable: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [...HOURS.days],
    opens: HOURS.opens,
    closes: HOURS.closes,
  },
});

const ORG_DESCRIPTION =
  "Agence GEO et web à Paris fondée en 2023 par Benjamin Dayan : GEO (visibilité dans les réponses de ChatGPT, Gemini, Perplexity et Claude), création, refonte et maintenance de sites WordPress sur-mesure (Elementor Pro ou thème codé), développement d'applications sur-mesure (CRM, marketplaces, SaaS avec IA), branding et motion design. " +
  `Équipe de ${COMPANY.teamSize} personnes ; rendez-vous en visio, sans déplacement, pour des clients à Paris, en Île-de-France et dans toute la France.`;

export const personBenjamin = (): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': BENJAMIN_ID,
  name: 'Benjamin Dayan',
  jobTitle: 'Fondateur et président',
  url: abs('/benjamin-dayan/'),
  image: abs('/images/benjamin.webp'),
  worksFor: { '@id': ORG_ID },
  sameAs: [SOCIAL.founderLinkedin],
  knowsAbout: ['GEO (Generative Engine Optimization)', 'Référencement IA', 'WordPress', 'SEO', 'Design web', 'Direction artistique', 'SaaS IA', 'Motion Design'],
});

/** Directeur général (mandataire social avec Benjamin Dayan) : aucun autre attribut que ceux vérifiés. */
export const personLouison = (): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': LOUISON_ID,
  name: 'Louison Boutet',
  jobTitle: 'Directeur général',
  worksFor: { '@id': ORG_ID },
});

export const organization = (): Json => ({
  '@context': 'https://schema.org',
  // Organization et ProfessionalService (agence GEO à Paris) : voir l'en-tête du fichier (07/12/2026).
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: COMPANY.name,
  alternateName: COMPANY.alternateName,
  legalName: COMPANY.legalName,
  url: HOME,
  logo: { '@type': 'ImageObject', url: LOGO },
  image: OG_IMG,
  description: ORG_DESCRIPTION,
  foundingDate: COMPANY.foundingDate,
  founder: { '@id': BENJAMIN_ID },
  employee: [{ '@id': BENJAMIN_ID }, { '@id': LOUISON_ID }],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: COMPANY.teamSize },
  vatID: COMPANY.vatID,
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'SIREN', value: COMPANY.siren },
  ],
  address: postalAddresses(),
  areaServed: areaServed(),
  knowsLanguage: ['fr', 'en'],
  slogan: 'Faites-vous recommander par les IA, avec un site sur-mesure qui convertit.',
  knowsAbout: [
    'WordPress', 'WooCommerce', 'Elementor', 'SEO technique', 'Schema.org', 'Motion Design', 'Branding', 'SaaS',
    'React', 'Next.js', 'Claude API', 'OpenAI API', 'Stripe Connect', 'Développement sur-mesure', 'CRM sur-mesure',
    'Marketplace multi-vendeurs', 'Direction artistique', 'GEO (Generative Engine Optimization)', 'Référencement IA',
  ],
  email: CONTACT.email,
  telephone: CONTACT.phoneE164,
  sameAs: [
    SOCIAL.instagram,
    SOCIAL.linkedin,
    SOCIAL.trustpilot,
    PROFILES.sortlistCom,
    PROFILES.pappers,
    PROFILES.sortlist,
    PROFILES.laFabriqueDuNet,
    PROFILES.codeur,
    PROFILES.clutch,
    PROFILES.wikidata,
  ],
  contactPoint: contactPoint(),
});

/**
 * Les entités d'identité (Person ×2, Organization) sans @context, prêtes à
 * être insérées dans le @graph d'une page (pages du silo WordPress) : chaque @id porte
 * alors exactement les mêmes données sur tout le site.
 */
export function identityGraphNodes(): Json[] {
  return [personBenjamin(), personLouison(), organization()].map((node) => {
    const copy = { ...node };
    delete copy['@context'];
    return copy;
  });
}

export const breadcrumbList = (path: string, crumbs: Crumb[]): Json => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': abs(path) + '#breadcrumb',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const blogSchema = (): Json => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': abs('/blog/'),
  name: 'Blog Kameo',
  description: "Conseils et stratégies web, branding et SEO par l'agence Kameo.",
  url: abs('/blog/'),
  inLanguage: 'fr-FR',
  publisher: { '@id': ORG_ID },
});

/* Balisage des prix réellement affichés dans les pages (kameo_offre). */
function offre(min: number, max?: number): Json {
  if (max === undefined) {
    return {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: min, priceCurrency: 'EUR', valueAddedTaxIncluded: false },
    };
  }
  return { '@type': 'AggregateOffer', availability: 'https://schema.org/InStock', lowPrice: min, highPrice: max, priceCurrency: 'EUR', offerCount: 1 };
}

/* Forfait mensuel « à partir de », HT (maintenance). */
function offreMensuelle(min: number, lang: Lang = 'fr'): Json {
  return {
    '@type': 'Offer',
    availability: 'https://schema.org/InStock',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      minPrice: min,
      priceCurrency: 'EUR',
      valueAddedTaxIncluded: false,
      unitCode: 'MON',
      unitText: lang === 'en' ? 'month' : 'mois',
    },
  };
}

/* Les trois formats WordPress à prix publics, HT. */
const offresWordpress = (lang: Lang = 'fr'): Json[] =>
  lang === 'en'
    ? [
        { ...offre(1299), name: 'WordPress landing page' },
        { ...offre(1999), name: 'WordPress showcase website' },
        { ...offre(2999.99), name: 'WordPress e-commerce website (WooCommerce)' },
      ]
    : [
        { ...offre(1299), name: 'Landing page WordPress' },
        { ...offre(1999), name: 'Site vitrine WordPress' },
        { ...offre(2999.99), name: 'E-commerce WordPress (WooCommerce)' },
      ];

/*
 * Offres GEO à prix publics, HT (src/content/geo.ts) : audits en paiement unique, accompagnements au mois.
 * Pendant une offre (Black Friday…), le prix de l'offre vaut jusqu'à sa fin (validThrough) et le prix normal à partir
 * du lendemain (validFrom) : depuis le 27/11/2026, ce prix normal n'a jamais été pratiqué avant l'offre, donc pas de
 * ListPrice (prix de référence). L'offre elle-même n'expire pas ; l'offre finie, il ne reste que le prix normal.
 */
function offreGeo(
  name: string,
  price: number,
  monthly: boolean,
  path: string,
  promo?: { prixNormal: number; fin: string; reprise: string },
  lang: Lang = 'fr',
): Json {
  const spec = (montant: number): Json => ({
    ...(monthly ? { '@type': 'UnitPriceSpecification', unitCode: 'MON', unitText: lang === 'en' ? 'month' : 'mois' } : { '@type': 'PriceSpecification' }),
    price: String(montant),
    priceCurrency: 'EUR',
    valueAddedTaxIncluded: false,
  });
  return {
    '@type': 'Offer',
    name,
    url: abs(lang === 'en' ? toEn(path) ?? path : path),
    price: String(price),
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    priceSpecification: promo
      ? [
          { ...spec(price), validThrough: promo.fin },
          { ...spec(promo.prixNormal), validFrom: promo.reprise },
        ]
      : spec(price),
  };
}
const offresAuditGeo = (lang: Lang = 'fr'): Json[] =>
  (lang === 'en' ? GeoEn.auditsGeo() : auditsGeo()).map((o) => offreGeo(o.name, o.price, false, '/audit-geo/', undefined, lang));
const offresAccompagnementGeo = (lang: Lang = 'fr'): Json[] =>
  (lang === 'en' ? GeoEn.plansGeo() : plansGeo()).map((o) => {
    const prixNormal = prixApresOffre(o);
    return offreGeo(
      lang === 'en' ? `${o.name} monthly GEO plan` : `Accompagnement GEO ${o.name}`,
      prixDuJour(o),
      true,
      '/accompagnement-geo/',
      prixNormal !== null ? { prixNormal, fin: GEO_PROMO.fin, reprise: GEO_PROMO.reprise } : undefined,
      lang,
    );
  });
const IA = GEO_ENGINES.join(', ').replace(/, (?=[^,]*$)/, ' et ');
const IA_EN = GEO_ENGINES.join(', ').replace(/, (?=[^,]*$)/, ' and ');

type ServiceData = { name: string; serviceType: string; description: string; alternateName?: string[]; offers?: Json | Json[] };

/* Fonction et non constante : les prix GEO suivent l'offre en cours (GEO_PROMO), calculés à l'affichage. */
const services = (): Record<string, ServiceData> => ({
  'agence-geo': {
    name: 'Agence GEO (Generative Engine Optimization)',
    serviceType: 'Generative Engine Optimization (GEO)',
    alternateName: ['Agence GEO Paris', 'Référencement IA', 'SEO pour les IA'],
    description: `Visibilité des entreprises dans les réponses de ${IA} : mesure, corrections du site et notoriété. Audit GEO dès ${euros(auditsGeo()[0].price)} HT, accompagnement mensuel dès ${euros(prixDuJour(plansGeo()[0]))} HT.`,
    offers: [...offresAuditGeo(), ...offresAccompagnementGeo()],
  },
  'audit-geo': {
    name: 'Audit GEO',
    serviceType: 'Audit de visibilité dans les IA génératives',
    alternateName: ['Audit de visibilité IA', 'Audit référencement IA'],
    description: `Audit de la visibilité d'une entreprise dans les réponses de ${IA}, diagnostic technique du site et plan d'action priorisé. Express ${euros(auditsGeo()[0].price)} HT, Complet ${euros(auditsGeo()[1].price)} HT.`,
    offers: offresAuditGeo(),
  },
  'accompagnement-geo': {
    name: 'Accompagnement GEO',
    serviceType: 'Accompagnement mensuel en Generative Engine Optimization',
    alternateName: ['Suivi de visibilité IA', 'Stratégie GEO'],
    description: grilleDecembreActive()
      ? `Suivi de la visibilité dans ${IA} (de ${fourchetteQuestions().min} à ${fourchetteQuestions().max} questions, posées 3 fois toutes les deux semaines), corrections du site, indexation dans Google, Bing et Brave, fiche ChatGPT, présence externe et contenus selon la formule. Dès ${euros(prixDuJour(plansGeo()[0]))} HT par mois, 6 mois d'engagement puis sans engagement.`
      : `Suivi mensuel de la visibilité dans ${IA} (50 questions clés), corrections du site, présence externe et contenus optimisés pour les IA. Dès ${euros(prixDuJour(plansGeo()[0]))} HT par mois, 6 mois minimum.`,
    offers: offresAccompagnementGeo(),
  },
  'agence-wordpress-paris': {
    name: 'Agence WordPress Paris',
    serviceType: 'WordPress development & SEO',
    description: 'Agence WordPress à Paris : création, refonte et maintenance de sites WordPress sur-mesure pour PME, startups et marques.',
    offers: offresWordpress(),
  },
  'creation-site-wordpress': {
    name: 'Création de site WordPress',
    serviceType: 'WordPress website creation',
    description:
      'Création de site WordPress sur-mesure : landing page, vitrine, e-commerce WooCommerce, construits avec Elementor Pro ou sur un thème codé selon le projet. SEO inclus.',
    offers: offresWordpress(),
  },
  'refonte-wordpress': {
    name: 'Refonte de site WordPress',
    serviceType: 'WordPress website redesign',
    description: 'Refonte de site WordPress avec plan de redirections 301 maîtrisé. Audit performance, SEO, UX et migration sans perte.',
  },
  'maintenance-wordpress': {
    name: 'Maintenance WordPress',
    serviceType: 'WordPress maintenance & support',
    description: 'Maintenance WordPress mensuelle : mises à jour, sauvegardes, monitoring sécurité (24/7 dès le forfait Pro) et support technique.',
    offers: offreMensuelle(79),
  },
  'expertises-branding': {
    name: 'Branding & identité visuelle',
    serviceType: 'Brand identity design',
    description: 'Création d’identité visuelle : logo, charte graphique, direction artistique et stratégie de marque.',
    offers: offre(499),
  },
  'expertises-motion': {
    name: 'Motion design & vidéo',
    serviceType: 'Motion graphics',
    description: 'Vidéos animées, motion design, trailers et habillages graphiques pour donner vie à vos projets.',
    offers: offre(1200, 6000),
  },
  'developpement-sur-mesure': {
    name: "Développement d'applications sur-mesure",
    serviceType: 'Custom application development',
    description:
      "Développement d'applications sur-mesure à Paris : e-commerce, marketplaces multi-vendeurs, CRM propriétaires et SaaS avec IA. Code propriétaire, hébergement en France.",
    /* Le moins cher des formats affichés sur la page : le CRM, dès 7 999 € HT. */
    offers: offre(7999),
  },
  'creation-site-ecommerce': {
    name: 'Création de site e-commerce sur-mesure',
    serviceType: 'E-commerce website development',
    description:
      "Création de boutique en ligne sur-mesure : Shopify Plus, WooCommerce, Prestashop ou headless Next.js. Tunnel optimisé, SEO intégré, catalogue jusqu'à 10 000 SKU.",
    offers: offre(2999.99, 50000),
  },
  'creation-marketplace': {
    name: 'Création de marketplace multi-vendeurs',
    serviceType: 'Marketplace platform development',
    description:
      'Développement de marketplace BtoC ou BtoB : onboarding vendeurs, split de paiement Stripe Connect ou Mangopay, KYC intégré, dashboard admin complet.',
    offers: offre(8000, 60000),
  },
  'creation-crm-sur-mesure': {
    name: 'Création de CRM sur-mesure',
    serviceType: 'Custom CRM development',
    description:
      'CRM sur-mesure adapté à votre pipeline commercial : contacts, tâches, deals, reporting, intégrations métier (Pennylane, Aircall, Yousign), RGPD natif, hébergement en France.',
    offers: offre(7999),
  },
  'creation-saas-ia': {
    name: 'Création de SaaS avec intelligence artificielle',
    serviceType: 'AI-powered SaaS development',
    description:
      'Développement de SaaS avec IA générative : intégration Claude/GPT, RAG sur base documentaire, agents autonomes, auth multi-tenant, billing Stripe. MVP livré en 2 mois.',
    offers: offre(8000, 60000),
  },
});

/*
 * Version anglaise (pages /en/) : mêmes services, mêmes prix (calculés par src/content/geo.ts, noms d'offres GEO repris
 * de src/content/en/geo.ts), textes en anglais. Clé = slug français, comme services().
 */
const servicesEn = (): Record<string, ServiceData> => {
  const eur = GeoEn.euros;
  const audits = GeoEn.auditsGeo();
  const plan0 = prixDuJour(GeoEn.plansGeo()[0]);
  return {
    'agence-geo': {
      name: 'GEO agency (Generative Engine Optimization)',
      serviceType: 'Generative Engine Optimization (GEO)',
      alternateName: ['GEO agency in Paris', 'AI search visibility', 'AI SEO'],
      description: `Business visibility in answers from ${IA_EN}: measurement, website fixes and brand authority. GEO audit from ${eur(audits[0].price)} excl. VAT, monthly GEO plan from ${eur(plan0)} excl. VAT.`,
      offers: [...offresAuditGeo('en'), ...offresAccompagnementGeo('en')],
    },
    'audit-geo': {
      name: 'GEO audit',
      serviceType: 'Generative AI visibility audit',
      alternateName: ['AI visibility audit', 'AI SEO audit'],
      description: `Audit of a business's visibility in answers from ${IA_EN}, technical review of its website and a prioritized action plan. Express ${eur(audits[0].price)} excl. VAT, Complete ${eur(audits[1].price)} excl. VAT.`,
      offers: offresAuditGeo('en'),
    },
    'accompagnement-geo': {
      name: 'Monthly GEO plan',
      serviceType: 'Monthly Generative Engine Optimization support',
      alternateName: ['AI visibility tracking', 'GEO strategy'],
      description: grilleDecembreActive()
        ? `Tracking of visibility in ${IA_EN} (${fourchetteQuestions().min} to ${fourchetteQuestions().max} questions, each asked 3 times every two weeks), website fixes, indexing in Google, Bing and Brave, ChatGPT listing, external presence and content depending on the plan. From ${eur(plan0)} excl. VAT per month, 6-month commitment, then no commitment.`
        : `Monthly tracking of visibility in ${IA_EN} (50 key questions), website fixes, external presence and content optimized for AI tools. From ${eur(plan0)} excl. VAT per month, 6-month minimum.`,
      offers: offresAccompagnementGeo('en'),
    },
    'agence-wordpress-paris': {
      name: 'WordPress agency in Paris',
      serviceType: 'WordPress development & SEO',
      description: 'WordPress agency in Paris: custom WordPress website design, redesign and maintenance for SMEs, startups and brands.',
      offers: offresWordpress('en'),
    },
    'creation-site-wordpress': {
      name: 'WordPress website design',
      serviceType: 'WordPress website creation',
      description:
        'Custom WordPress website design: landing pages, showcase websites and WooCommerce e-commerce, built with Elementor Pro or a custom-coded theme depending on the project. SEO included.',
      offers: offresWordpress('en'),
    },
    'refonte-wordpress': {
      name: 'WordPress website redesign',
      serviceType: 'WordPress website redesign',
      description: 'WordPress website redesign with a carefully managed 301 redirect plan. Performance, SEO and UX audit, and migration without losses.',
    },
    'maintenance-wordpress': {
      name: 'WordPress maintenance',
      serviceType: 'WordPress maintenance & support',
      description: 'Monthly WordPress maintenance: updates, backups, security monitoring (24/7 from the Pro plan) and technical support.',
      offers: offreMensuelle(79, 'en'),
    },
    'expertises-branding': {
      name: 'Branding & visual identity',
      serviceType: 'Brand identity design',
      description: 'Visual identity design: logo, brand guidelines, art direction and brand strategy.',
      offers: offre(499),
    },
    'expertises-motion': {
      name: 'Motion design & video',
      serviceType: 'Motion graphics',
      description: 'Animated videos, motion design, trailers and graphic packaging that bring your projects to life.',
      offers: offre(1200, 6000),
    },
    'developpement-sur-mesure': {
      name: 'Custom application development',
      serviceType: 'Custom application development',
      description:
        'Custom application development in Paris: e-commerce, multi-vendor marketplaces, proprietary CRMs and AI-powered SaaS. Proprietary code, hosted in France.',
      offers: offre(7999),
    },
    'creation-site-ecommerce': {
      name: 'Custom e-commerce website development',
      serviceType: 'E-commerce website development',
      description:
        'Custom online store development: Shopify Plus, WooCommerce, Prestashop or headless Next.js. Optimized checkout funnel, built-in SEO, catalogs of up to 10,000 SKUs.',
      offers: offre(2999.99, 50000),
    },
    'creation-marketplace': {
      name: 'Multi-vendor marketplace development',
      serviceType: 'Marketplace platform development',
      description:
        'B2C or B2B marketplace development: vendor onboarding, split payments with Stripe Connect or Mangopay, built-in KYC, complete admin dashboard.',
      offers: offre(8000, 60000),
    },
    'creation-crm-sur-mesure': {
      name: 'Custom CRM development',
      serviceType: 'Custom CRM development',
      description:
        'Custom CRM built around your sales pipeline: contacts, tasks, deals, reporting, business integrations (Pennylane, Aircall, Yousign), GDPR compliance built in, hosted in France.',
      offers: offre(7999),
    },
    'creation-saas-ia': {
      name: 'AI-powered SaaS development',
      serviceType: 'AI-powered SaaS development',
      description:
        'Generative AI SaaS development: Claude/GPT integration, RAG over document bases, autonomous agents, multi-tenant auth, Stripe billing. MVP delivered in 2 months.',
      offers: offre(8000, 60000),
    },
  };
};

/** Service + offres d'une page de service. lang 'en' : textes anglais, adresse de la page anglaise (/en/…). */
export function serviceSchema(slug: string, lang: Lang = 'fr'): Json | null {
  const s = (lang === 'en' ? servicesEn() : services())[slug];
  if (!s) return null;
  const url = abs(lang === 'en' ? toEn('/' + slug + '/') ?? '/' + slug + '/' : '/' + slug + '/');
  const out: Json = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': url + '#service',
    name: s.name,
    ...(s.alternateName ? { alternateName: s.alternateName } : {}),
    serviceType: s.serviceType,
    description: s.description,
    provider: { '@id': ORG_ID },
    areaServed: areaServed(),
    url,
  };
  if (s.offers) out.offers = s.offers;
  return out;
}

/** Liste de réalisations. lang 'en' : nom par défaut « Kameo portfolio », adresse par défaut /en/portfolio/. */
export const itemListSchema = (
  items: { path: string; name: string }[],
  opts: { path?: string; name?: string; lang?: Lang } = {},
): Json => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': abs(opts.path ?? (opts.lang === 'en' ? '/en/portfolio/' : '/realisations/')) + '#list',
  name: opts.name ?? (opts.lang === 'en' ? 'Kameo portfolio' : 'Réalisations Kameo'),
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.path), name: it.name })),
});

export type PostingInput = {
  path: string;
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  wordCount: number;
};
export const blogPosting = (p: PostingInput): Json => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': abs(p.path) + '#article',
  headline: p.title,
  description: p.description,
  image: p.image ? abs(p.image) : OG_IMG,
  datePublished: p.datePublished,
  dateModified: p.dateModified,
  author: { '@id': BENJAMIN_ID },
  publisher: { '@id': ORG_ID },
  mainEntityOfPage: { '@type': 'WebPage', '@id': abs(p.path) },
  inLanguage: 'fr-FR',
  wordCount: p.wordCount,
});

/**
 * FAQPage généré depuis les questions-réponses visibles d'un contenu (<details><summary>),
 * comme kameo_faq_jsonld_from_html() le faisait pour les pages de service : le balisage
 * décrit exactement ce que lit le visiteur.
 */
export function faqFromHtml(html: string, path: string): Json | null {
  const strip = (s: string) =>
    s
      // Balises de mise en forme dans la phrase : retirées sans espace (« l'<strong>Audit</strong>, » → « l'Audit, »).
      .replace(/<\/?(?:a|abbr|b|code|em|i|mark|small|span|strong|sub|sup)\b[^>]*>/gi, '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&#8217;|&rsquo;/g, '’')
      .replace(/&laquo;/g, '«')
      .replace(/&raquo;/g, '»')
      .replace(/&#8230;/g, '…')
      .replace(/&amp;/g, '&')
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/\s+/g, ' ')
      .trim();
  const items: Json[] = [];
  for (const m of html.matchAll(/<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)) {
    const q = strip(m[1]);
    const a = strip(m[2]);
    if (q && a) items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
  }
  if (!items.length) return null;
  // Langue déduite de l'adresse : 'en' pour les pages /en/…
  return { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': abs(path) + '#faq', inLanguage: isEnPath(path) ? 'en' : 'fr-FR', mainEntity: items };
}

/**
 * Le bloc que le thème émettait dans le <head> de chaque page hors silo WordPress
 * (Person ×2, Organization, BreadcrumbList puis nœuds propres au type ; sans la fiche
 * LocalBusiness du thème, retirée le 16/11/2026).
 * Les 4 pages du silo WordPress portent à la place leur propre @graph unifié
 * (voir identityGraphNodes() pour y reprendre les mêmes entités).
 */
export function themeSchemas(opts: {
  path: string;
  crumbs?: Crumb[] | null;
  serviceSlug?: string;
  extra?: Json[];
  /** Pages anglaises : Service en anglais (fil d'Ariane : crumbs déjà en anglais, adresse /en/…). Défaut 'fr'. */
  lang?: Lang;
}): Json[] {
  const out: Json[] = [personBenjamin(), personLouison(), organization()];
  if (opts.crumbs && opts.crumbs.length) out.push(breadcrumbList(opts.path, opts.crumbs));
  if (opts.extra) out.push(...opts.extra);
  if (opts.serviceSlug) {
    const s = serviceSchema(opts.serviceSlug, opts.lang);
    if (s) out.push(s);
  }
  return out;
}

/**
 * Graphe WebSite + WebPage qu'ajoutait Rank Math (après filtrage par le thème des
 * nœuds Person, Organization, Article et BreadcrumbList), à l'identique du site en
 * ligne : dates de la page, référence au fil d'Ariane, recherche interne sur
 * l'accueil, image principale (ImageObject) sur les articles.
 */
export type GraphImage = { url: string; width?: number; height?: number; caption?: string };

export function websiteGraph(opts: { path: string; title: string; published?: string; modified?: string; image?: GraphImage; signee?: boolean }): Json {
  const url = abs(opts.path);
  const info = pageInfo(opts.path);
  const isHome = opts.path === '/';
  const published = opts.published ?? info?.published;
  const modified = opts.modified ?? info?.modified;
  const img = opts.image ? { ...opts.image, url: abs(opts.image.url) } : null;
  // Pages anglaises (/en/…) : la page et son image sont en anglais ; le site, lui, reste décrit en français.
  const pageLang = isEnPath(opts.path) ? 'en' : 'fr-FR';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': HOME + '#website',
        url: SITE_URL,
        name: 'Agence Kameo',
        alternateName: COMPANY.name,
        publisher: { '@id': ORG_ID },
        inLanguage: 'fr-FR',
        ...(isHome
          ? {
              potentialAction: {
                '@type': 'SearchAction',
                target: HOME + '?s={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }
          : {}),
      },
      ...(img
        ? [
            {
              '@type': 'ImageObject',
              '@id': img.url,
              url: img.url,
              ...(img.width ? { width: String(img.width) } : {}),
              ...(img.height ? { height: String(img.height) } : {}),
              ...(img.caption ? { caption: img.caption } : {}),
              inLanguage: pageLang,
            },
          ]
        : []),
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: opts.title,
        ...(published ? { datePublished: published } : {}),
        ...(modified ? { dateModified: modified } : {}),
        // Pages signées à l'écran (« Rédigé par Benjamin Dayan ») : même auteur pour les robots.
        ...(opts.signee ? { author: { '@id': BENJAMIN_ID } } : {}),
        ...(isHome ? { about: { '@id': ORG_ID } } : {}),
        isPartOf: { '@id': HOME + '#website' },
        ...(img ? { primaryImageOfPage: { '@id': img.url } } : {}),
        inLanguage: pageLang,
        ...(isHome ? {} : { breadcrumb: { '@id': url + '#breadcrumb' } }),
      },
    ],
  };
}
