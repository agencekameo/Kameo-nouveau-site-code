/**
 * Version anglaise de src/content/geo.ts (offres GEO), mêmes exports. Les prix, dates, interrupteurs d'offre et
 * calculs viennent du module français (jamais recopiés) ; seuls les textes sont réécrits ici, en anglais.
 *
 * La grille « de novembre » ne s'affiche plus depuis le 20/11/2026 (GEO_BASCULE passée, avant la version anglaise) :
 * les textes anglais ne décrivent que la grille en vigueur (dite « de décembre »). Les prix, eux, suivent toujours
 * la grille calculée par le module français.
 *
 * Les réponses des FAQ sont en HTML simple (<strong>, <a>), comme en français. Liens internes vers les pages
 * anglaises ; liens vers le blog (en français) signalés « (in French) ».
 */
import * as FR from '@/content/geo';
import type { FaqItem, GeoOffer, GeoResource, GeoTerm } from '@/content/geo';
import { avisNoteSchema, PROOF } from '@/lib/site';

export type { FaqItem, GeoOffer, GeoResource, GeoTerm } from '@/content/geo';

/* ---------- Chiffres et logique : repris tels quels du module français ---------- */
export const GEO_ENGINES = FR.GEO_ENGINES;
export const GEO_QUESTIONS = FR.GEO_QUESTIONS;
export const GEO_MIN_MONTHS = FR.GEO_MIN_MONTHS;
export const GEO_BASCULE = FR.GEO_BASCULE;
export const grilleDecembreActive = FR.grilleDecembreActive;
export const dateArticleGeo = FR.dateArticleGeo;
export const GEO_PASSAGES = FR.GEO_PASSAGES;
export const GEO_DELAIS_AUDIT = FR.GEO_DELAIS_AUDIT;
export const GEO_RELEVES_PAR_MOIS = FR.GEO_RELEVES_PAR_MOIS;
export const reponsesParMois = FR.reponsesParMois;
export const reponsesAudit = FR.reponsesAudit;
export const promoGeoActive = FR.promoGeoActive;
export const prixDuJour = FR.prixDuJour;
export const prixApresOffre = FR.prixApresOffre;
export const promoLandingActive = FR.promoLandingActive;
export const prixLanding = FR.prixLanding;
export const prixApresLanding = FR.prixApresLanding;
export const fourchetteQuestions = FR.fourchetteQuestions;
/** Repères des articles du blog : les articles sont en français, leurs repères restent donc en français. */
export const reperesGeo = FR.reperesGeo;

/** English number format: “1,440”. */
export const nombre = (n: number) => n.toLocaleString('en-US');
/** English price format: “€650”, “€1,450”. */
export const euros = (n: number) => `€${n.toLocaleString('en-US')}`;

/* ---------- Offres ---------- */

const CTA = 'Book a call';
type OfferText = { name: string; tagline: string; pourQui?: string; items: (o: GeoOffer) => string[] };

const AUDIT_TEXTS: Record<string, OfferText> = {
  express: {
    name: 'Express GEO Audit',
    tagline: 'To quickly find out where you stand and what to fix first.',
    items: (o) => [
      `${o.questions ?? 20} of your customers’ questions, each asked 3 times to ChatGPT, Gemini, Perplexity and Claude: ${nombre(reponsesAudit(o.questions ?? 20))} answers analyzed.`,
      'A technical diagnostic of your website and of what keeps AI tools from understanding you properly.',
      'A prioritized action plan you can carry out yourself or with us.',
      `Report delivered within ${FR.GEO_DELAIS_AUDIT.express} business days of the kickoff call.`,
    ],
  },
  complet: {
    name: 'Complete GEO Audit',
    tagline: 'To understand why your competitors get cited before you.',
    items: (o) => [
      `${o.questions ?? 40} of your customers’ questions, each asked 3 times to every AI: ${nombre(reponsesAudit(o.questions ?? 40))} answers analyzed.`,
      'The website diagnostic and action plan from the Express audit.',
      'A comparison of your visibility with 3 direct competitors.',
      'The list of websites and media that AI tools cite as sources in your industry.',
      `Report delivered within ${FR.GEO_DELAIS_AUDIT.complet} business days of the kickoff call, followed by a one-hour video call to walk you through it.`,
    ],
  },
};

const PLAN_TEXTS: Record<string, OfferText> = {
  essentiel: {
    name: 'Essential',
    tagline: 'Your website becomes readable by AI tools, and every month you know where you stand.',
    pourQui: 'One main line of business, in one area or across France.',
    items: (o) => [
      'Express GEO Audit included at kickoff: your baseline measurement and your action plan.',
      `${o.questions ?? 20} questions tracked, each asked 3 times to ChatGPT, Gemini, Perplexity and Claude every two weeks: ${nombre(reponsesParMois(o.questions ?? 20))} answers analyzed per month.`,
      'AI errors about your business (address, prices, services) spotted and fixed at the source: on your website, or by asking the site that published them to correct them.',
      'Your pages submitted to Google, Bing and Brave, the search engines where AI tools find their answers, then checked every month.',
      'Technical fixes on your website (access for AI crawlers, consistent information everywhere) and 3 existing pages improved every month.',
      '3 actions per month for you to carry out (Google and Bing listings, directories, reviews), with ready-to-use copy.',
      'Monthly report, plus a video call at kickoff and at the 3-month review.',
    ],
  },
  croissance: {
    name: 'Growth',
    tagline: 'We build your presence and your content where AI tools look for their answers.',
    pourQui: 'Up to 3 services or 3 cities.',
    items: (o) => [
      'Everything in Essential, with the Complete GEO Audit included at kickoff.',
      `${o.questions ?? 40} questions tracked and 3 competitors: ${nombre(reponsesParMois(o.questions ?? 40))} answers analyzed per month.`,
      '2 new pieces of content per month on your website (pages or articles), written to answer the questions you track and approved by you before publication.',
      'Your ChatGPT business listing (Business Hub) claimed, verified with you and kept up to date, if your business is eligible.',
      '1 listing per month in the directories and review sites that AI tools cite in your industry.',
      '3 outreach actions per month to comparison sites, media or partners chosen among the sources AI tools cite, never paying for placement.',
      '5 existing pages improved and a 30-minute video call every month.',
    ],
  },
  autorite: {
    name: 'Authority',
    tagline: 'We get you talked about in the sources AI tools cite.',
    pourQui: 'Up to 6 services or cities, or a highly competitive industry.',
    items: (o) => [
      `Everything in Growth, with a Complete GEO Audit extended to your ${o.questions ?? 60} questions and 5 competitors.`,
      `${o.questions ?? 60} questions tracked and 5 competitors: ${nombre(reponsesParMois(o.questions ?? 60))} answers analyzed per month.`,
      'Your Google and Bing business listings created or taken over, then kept up to date.',
      '4 new pieces of content per month on your website (pages or articles), approved by you before publication.',
      '10 existing pages improved every month.',
      '1 hour every month with Benjamin Dayan, founder, and a quarterly review.',
    ],
  },
};

const traduire = (o: GeoOffer, texts: Record<string, OfferText>): GeoOffer => {
  const t = texts[o.id];
  if (!t) return o;
  return { ...o, name: t.name, tagline: t.tagline, pourQui: t.pourQui ?? o.pourQui, items: t.items(o), cta: CTA };
};

/** Audits currently on offer (prices from the French module). Call at render time. */
export const auditsGeo = (): GeoOffer[] => FR.auditsGeo().map((o) => traduire(o, AUDIT_TEXTS));
/** Monthly plans currently on offer (prices from the French module). Call at render time. */
export const plansGeo = (): GeoOffer[] => FR.plansGeo().map((o) => traduire(o, PLAN_TEXTS));

/** Same offer mechanism as the French module; only the displayed dates are in English. */
export const GEO_PROMO = {
  ...FR.GEO_PROMO,
  finTexte: 'November 27, 2026',
  repriseCourte: 'December 1',
  repriseTexte: 'December 1, 2026',
} as const;

/** Date the displayed GEO prices took effect (FR: GEO_PRIX_DEPUIS). */
export const GEO_PRIX_DEPUIS = 'November 27, 2026';

/** Terms of the monthly plans. */
export const termsGeo = (): GeoTerm[] =>
  grilleDecembreActive()
    ? [
        { icon: 'unlock-keyhole', html: '<strong>6-month commitment</strong>, then no commitment: cancel by simple email, with 30 days’ notice.' },
        { icon: 'piggy-bank', html: '<strong>12 months for the price of 11</strong> if you commit for a year.' },
        { icon: 'shield-halved', html: '<strong>Deliverables guarantee</strong>: any deliverable planned but not done within the month is deducted from your next invoice.' },
        { icon: 'percent', html: '<strong>Audit fee deducted</strong> if you move on to a monthly plan within a month of your audit.' },
      ]
    : [
        { icon: 'calendar-check', html: `<strong>${GEO_MIN_MONTHS}-month minimum</strong> on monthly plans, the time it takes for AI tools to pick up the changes.` },
        { icon: 'piggy-bank', html: '<strong>1 month free</strong> with any annual commitment, whichever plan you choose.' },
        { icon: 'percent', html: '<strong>Audit fee deducted</strong> if you move on to a monthly plan within a month of your audit.' },
      ];

/** Date and terms of the GEO offers, in one sentence (home page). */
export const conditionsGeo = () =>
  `Prices excl. VAT, in effect since ${GEO_PRIX_DEPUIS}: audits are a one-time payment; monthly plans have a 6-month commitment, then no commitment, and can be canceled with 30 days’ notice.`;

/** Commitment line under the price of a monthly plan. */
export const noteEngagementGeo = () =>
  grilleDecembreActive() ? '6-month commitment, then no commitment' : `${GEO_MIN_MONTHS}-month minimum commitment`;

/** Our commitments, in black and white (GEO support page). */
export const GEO_ENGAGEMENTS: [string, string][] = [
  ['Changing plans', 'Upgrade at any time, with no new commitment; downgrade at the end of any month, after the first 6 months.'],
  ['Our guarantee', 'Every deliverable included in your plan is done within the month; if not, it is deducted from your next invoice, unless it is waiting on access or approval from you.'],
  ['What no one can guarantee', 'That an AI tool will cite you: they choose their own sources. We commit to the planned work and to transparent measurement.'],
  ['What belongs to you', 'Your listings, your accounts, your content, your list of questions and your measurement history, which you keep if you leave.'],
  ['Not included', 'Advertising (including ads in ChatGPT), buying links or sponsored articles, paid placements in directories, website redesign, translation, photos and videos: quoted separately.'],
];

/** What the monthly report shows, in every plan. */
export const GEO_RAPPORT: [string, string][] = [
  ['Your presence rate', 'The share of answers that name you, AI by AI, with the margin of error and the trend over 3 months.'],
  ['How you appear', 'Absent, mentioned, cited with a link, or recommended.'],
  ['Who gets cited instead of you', 'The brands and competitors named in the same answers.'],
  ['Where the answers come from', 'The websites AI tools cite for your questions.'],
  ['Your indexed pages', 'The ones Google, Bing and Brave know about, and the ones still missing.'],
  ['What it brings you', 'Your visits from AI tools (if you use Google Analytics), your citations in Copilot and, from Growth up, the mentions, views and clicks of your ChatGPT listing.'],
  ['What we did', 'The list of the month’s deliverables and the plan for the next month.'],
  ['Your data', 'Your list of questions and an export of every answer, on request.'],
];

/** “Kameo’s GEO offer, criterion by criterion” (/en/geo-agency/#criteres). Figures come from the offers above. */
/** Criterion-by-criterion sheet. ailleurs = shown outside /en/geo-agency/: the case-study link then points there. */
export const ficheGeo = (ailleurs = false): [string, string][] => {
  const audits = auditsGeo();
  const plans = plansGeo();
  const f = fourchetteQuestions();
  const ia = `${GEO_ENGINES.slice(0, -1).join(', ')} and ${GEO_ENGINES[GEO_ENGINES.length - 1]}`;
  const court = (o: GeoOffer) => o.name.replace(' GEO Audit', '');
  const liste = (offres: GeoOffer[], prix: (o: GeoOffer) => number) =>
    offres.map((o, i) => `${i === offres.length - 1 ? 'and ' : ''}${court(o)} ${euros(prix(o))}`).join(', ').replace(', and ', ' and ');
  return [
    ['AI platforms tracked', `${ia}, in audits as well as in monthly plans.`],
    [
      'Measurement frequency',
      `Monthly plan: one measurement every two weeks, on ${f.min} to ${f.max} questions depending on the plan, each asked ${GEO_PASSAGES} times to every AI. Audit: one measurement, on ${audits[0].questions} questions (${court(audits[0])}) or ${audits[1].questions} (${court(audits[1])}).`,
    ],
    [
      'Deliverables',
      `Audit: website diagnostic and prioritized action plan; the ${court(audits[1])} audit adds a comparison with 3 competitors, the sources cited by AI tools and a one-hour video call to walk through the report. Monthly plan: monthly report, fixes on your website, 3, 5 or 10 pages improved per month and, from ${plans[1].name} up, 2 or 4 new pieces of content per month (<a href="/en/geo-support/">details by plan</a>).`,
    ],
    [
      'Delivery time',
      `Audit: report delivered within ${FR.GEO_DELAIS_AUDIT.express} business days (${court(audits[0])}) or ${FR.GEO_DELAIS_AUDIT.complet} business days (${court(audits[1])}) of the kickoff video call. Monthly plan: one measurement every two weeks and a report every month.`,
    ],
    [
      'Prices excl. VAT',
      `Audits: ${liste(audits, (o) => o.price)}, one-time payment. Monthly plans: ${liste(plans, prixDuJour)} per month. Prices in effect since ${GEO_PRIX_DEPUIS}.`,
    ],
    ['Commitment', 'Audit: none. Monthly plan: 6 months, then no commitment, cancel by simple email with 30 days’ notice.'],
    ['Guarantee', 'Any deliverable planned but not done within the month is deducted from the next invoice. No guarantee of citation: AI tools choose their own sources.'],
    [
      'Limits',
      'AI answers change from one day to the next: a measurement is a snapshot at a given date, not a promise. The first effects usually show 4 to 6 weeks after the fixes, with no guaranteed timeline. Not included: advertising, buying links or sponsored articles, paid placements in directories, website redesign, translation, photos and videos (quoted separately).',
    ],
    [
      'Verifiable examples',
      `Two <a href="${ailleurs ? '/en/geo-agency/#resultats' : '#resultats'}">dated GEO case studies</a> ${ailleurs ? 'on our GEO agency page' : 'on this page'}: before/after measurements, questions tracked, actions taken and limits of the measurement. One of the two clients, OmegaCloud, belongs to the same group as Kameo.`,
    ],
  ];
};

/** Free GEO guides and tools: “Further reading” section of /en/geo-agency/. Blog guides are in French. */
export const GEO_RESOURCES: GeoResource[] = [
  { href: '/en/ai-visibility-test/', tag: 'Free test', title: 'Test your visibility in AI search', text: '10 questions to ask ChatGPT, Gemini, Perplexity and Claude yourself, and a grid to read the answers.' },
  { href: '/blog/referencement-chatgpt/', tag: 'Guide', title: 'ChatGPT SEO: getting cited in 8 steps (in French)', text: 'How ChatGPT chooses the businesses it cites, and what you can do about it today.' },
  { href: '/blog/chatgpt-ne-cite-pas-mon-entreprise/', tag: 'Guide', title: 'Why ChatGPT doesn’t cite my business (in French)', text: 'The causes to check one by one, and how to fix them.' },
  { href: '/blog/mesurer-visibilite-ia/', tag: 'Guide', title: 'Measuring your visibility in AI search (in French)', text: 'The method, the metrics and the free tools to track your progress.' },
  { href: '/blog/prix-geo/', tag: 'Barometer', title: 'GEO pricing in 2026: the barometer (in French)', text: 'Published prices of tracking tools, audits and agencies in France, and how to compare two offers.' },
  { href: '/blog/geo-vs-seo/', tag: 'Guide', title: 'GEO vs SEO: the differences (in French)', text: 'What changes, what stays the same, and how to do GEO without neglecting SEO.' },
  { href: '/blog/geo-wordpress/', tag: 'Guide', title: 'Making a WordPress site readable by AI (in French)', text: 'The checklist so that ChatGPT and other AI tools can read and cite your website.' },
  { href: '/blog/chatgpt-entreprise-locale/', tag: 'Guide', title: 'Getting recommended by ChatGPT as a local business (in French)', text: 'Google listing, directories, reviews, location pages: the actions that matter locally.' },
  { href: '/en/geo-glossary/', tag: 'Glossary', title: 'GEO glossary', text: 'The vocabulary of AI search visibility, explained simply and sourced.' },
];

/* ---------- Offre limitée (mécanisme du module français, textes en anglais) ---------- */

/** Landing-page Black Friday (French landing only); same mechanism, English dates. */
export const PROMO_LANDING = {
  ...FR.PROMO_LANDING,
  finTexte: 'Monday night (November 30)',
  finCourte: 'Monday night (11/30)',
  repriseCourte: 'December 1',
  repriseTexte: 'December 1, 2026',
} as const;

/** “€600, €900 and €1,450”: regular plan prices, for sentences. */
const prixNormauxPlans = () => {
  const prix = plansGeo().map((p) => p.price);
  return `${prix.slice(0, -1).map(euros).join(', ')} and ${euros(prix[prix.length - 1])}`;
};

/** Offer terms in one sentence, with the prices from December 1; empty outside the offer. */
export const phrasePromoGeo = () =>
  promoGeoActive()
    ? `${GEO_PROMO.nom} offer for any contract signed by ${GEO_PROMO.finTexte}: the price is locked in for the whole commitment${grilleDecembreActive() ? ', 6 months minimum' : ''}. From ${GEO_PROMO.repriseTexte}: ${prixNormauxPlans()} excl. VAT per month.`
    : '';

const prixAudits = () => {
  const [express, complet] = auditsGeo();
  return `the <strong>${express.name} at ${euros(express.price)} excl. VAT</strong> and the <strong>${complet.name} at ${euros(complet.price)} excl. VAT</strong>`;
};
const prixPlans = () => {
  const [essentiel, croissance, autorite] = plansGeo();
  const un = (p: GeoOffer, unite = '') => `<strong>${p.name} at ${euros(prixDuJour(p))} excl. VAT${unite}</strong>`;
  return `${un(essentiel)}, ${un(croissance)} and ${un(autorite, ' per month')}`;
};
const suitePromo = () => (promoGeoActive() ? ` ${phrasePromoGeo()}` : '');

/** Current offer paragraph (HTML); empty outside the offer. */
export const offreGeoHtml = () => {
  if (!promoGeoActive()) return '';
  const [essentiel, croissance, autorite] = plansGeo();
  const un = (p: GeoOffer) => `${p.name} at ${euros(prixDuJour(p))} excl. VAT`;
  return `<p><strong>${GEO_PROMO.nom} offer</strong>: for any contract signed by ${GEO_PROMO.finTexte}, ${un(essentiel)} per month, ${un(croissance)} and ${un(autorite)}, price locked in for the whole commitment${grilleDecembreActive() ? ', 6 months minimum' : ''}. The prices in the table apply to contracts signed from ${GEO_PROMO.repriseTexte}. <a href="/en/geo-support/#formules">See the plans</a></p>`;
};

/* ---------- FAQ ---------- */

/** FAQ of /en/geo-agency/. */
export const faqAgence = (): FaqItem[] => {
  const [express] = auditsGeo();
  const [essentiel] = plansGeo();
  const f = fourchetteQuestions();
  return [
    {
      q: 'What is a GEO agency?',
      a: `A GEO agency helps a business appear in the answers of generative AI tools: ChatGPT, Gemini, Perplexity, Claude or Google’s AI Overviews. It measures what these AI tools say about the business, fixes what keeps them from citing it (a website their crawlers can’t read, pages that don’t answer questions, contradictory information) and strengthens its presence on the websites they use as sources. Kameo offers a <a href="/en/geo-audit/">GEO audit</a> from ${euros(express.price)} excl. VAT and a monthly <a href="/en/geo-support/">GEO support plan</a> from ${euros(prixDuJour(essentiel))} excl. VAT${promoGeoActive() ? ` (${GEO_PROMO.nom} offer until ${GEO_PROMO.finTexte})` : ''}.`,
    },
    {
      q: 'What is SEO for AI called?',
      a: 'The most common name is <strong>GEO</strong>, for Generative Engine Optimization. You will also hear AI SEO, AI search optimization, AEO (Answer Engine Optimization) or LLMO (Large Language Model Optimization). All these terms share the same goal: being cited and recommended in AI answers.',
    },
    {
      q: 'What is the difference between GEO and SEO?',
      a: 'SEO aims for a good position in Google’s list of links. GEO aims for a place in the answer written by an AI, which only cites a few sources. The foundations are the same (a fast, clear, well-structured website), but GEO puts more work into clear answers, consistent information about you across the web, and what other websites say about you: reviews, directories, comparison sites and media.',
    },
    {
      q: 'Does GEO replace SEO?',
      a: 'No, it complements it. AI tools that search the web rely partly on search engines, and a page that ranks well is more likely to be read by them. Google says so in its May 2026 guide: for its AI Overviews, SEO best practices still apply. Good GEO therefore starts with a healthy website, then adds work on answers, consistency of your information and your reputation beyond your own website.',
    },
    {
      q: 'What is the difference between GEO and AEO?',
      a: 'AEO (Answer Engine Optimization) emerged with Google’s featured snippets and voice assistants: it aims to provide the direct answer to a question. GEO, more recent, targets answers written by generative AI, which combine several sources. In practice, the work largely overlaps: clear answers, reliable information and recognized sources.',
    },
    {
      q: 'How much does a GEO agency cost?',
      a: `At Kameo, prices are public. One-off audits: ${prixAudits()}, one-time payment. Monthly plans: ${prixPlans()}, with a 6-month commitment, then no commitment, and the audit included at kickoff. Prices in effect since ${GEO_PRIX_DEPUIS}.${suitePromo()}`,
    },
    {
      q: 'What are the best GEO agencies in Paris?',
      a: 'There is no official ranking: each list applies its own criteria, and some are published by agencies themselves. To compare, look at published prices, the measurement method and dated results. For reference, Kameo ranks 8th in La Fabrique du Net’s <a href="https://www.lafabriquedunet.fr/agences/pages/agences-geo-ile-de-france-paris" target="_blank" rel="noopener">“best GEO agencies in Paris” selection (in French)</a> (as of November 18, 2026). We don’t call ourselves “the best”: our prices, our method and our client results are on this page so you can judge for yourself.',
    },
    {
      q: 'How do I choose a GEO agency in Paris?',
      a: 'Check four things: public prices, measurement done AI by AI with the same questions every month, fixes actually applied to your website rather than just recommended, and no promise of a “top spot in ChatGPT”. There is no need to travel, though: at Kameo, a GEO agency registered at 6 rue des Pâtures, 75016 Paris, audits, report walkthroughs and monthly check-ins are all done by video call, in Paris and anywhere in France.',
    },
    {
      q: 'How long does it take to get cited by ChatGPT or other AI tools?',
      a: 'The first effects usually show 4 to 6 weeks after the fixes. This timeline is not guaranteed: each AI refreshes its sources at its own pace, and clear progress is measured over several months. That is why our monthly plans track the same questions every two weeks and include a first review at 3 months.',
    },
    {
      q: 'Can anyone guarantee that I will appear in ChatGPT?',
      a: 'No. AI tools choose the sources they cite, and their answers vary from one time to the next. Be wary of any promise of a “top spot in ChatGPT”. Kameo commits to the work done and to transparent measurement of your results, AI by AI, every month.',
    },
    {
      q: 'How do you measure visibility in AI search?',
      a: `You draw up the list of questions your customers actually ask, ask them to each AI under comparable conditions from one measurement to the next, then record whether your business is absent, mentioned, cited with a link or recommended, who appears instead of you and which sources are cited. Your rank within the answer matters little: it changes almost every time. In our monthly plans, Kameo tracks ${f.min} to ${f.max} questions depending on the plan, each asked 3 times to ChatGPT, Gemini, Perplexity and Claude every two weeks: ${nombre(f.reponsesMin)} to ${nombre(f.reponsesMax)} answers analyzed per month.`,
    },
    {
      q: 'Do I need an llms.txt file or structured data to get cited?',
      a: 'Neither is enough on its own. The llms.txt file, proposed in 2024, summarizes a website for language models, but Google says it does not use it, and an SE Ranking study of about 300,000 domains found no link with citations. Structured data (schema.org) remains useful for search engines, but an Ahrefs test published in May 2026 measured no gain in citations after adding it. The reliable levers lie elsewhere: AI crawlers’ access to your website, pages that answer clearly, consistent information everywhere and mentions on recognized websites.',
    },
    {
      q: 'Can I pay to appear in ChatGPT?',
      a: 'Not in the answer itself. Since August 24, 2026, ChatGPT has been showing ads in France to users of its Free and Go plans, below the answer and labeled as sponsored; OpenAI states that advertisers do not influence the answers. Advertising buys a slot next to the answer; GEO works on the answer itself.',
    },
    {
      q: 'Is GEO useful for a small business or a local business?',
      a: 'Yes, often more than for a large brand. When a customer asks an AI which tradesperson, firm or agency to choose in their city, it only names a few. A small business with a clear website, listed in the right directories and well reviewed can be one of them. Our offers are designed for small and mid-sized businesses, startups and freelancers, anywhere in France.',
    },
    {
      q: 'Do you have GEO results with clients?',
      a: 'Yes, measured with our tracking tool and dated. <a href="/en/geo-agency/#cas-cdp69">CDP69</a>, a coach company in Lyon: 6 AI answers out of 48 named it or cited its website at the first measurement, on November 16, 2026, and 16 out of 48 on November 30. OmegaCloud, a hosting provider in Rennes in the same group as Kameo: from 4 to 14 answers out of 36 between November 14 and 30, 2026, on the same questions. And with no GEO support, <a href="/en/geo-agency/#cas-defikart">Défikart</a>, a karting center in Toulouse whose website we built, is cited first by ChatGPT for “karting toulouse” (November 2026 measurement). These are observations at a given date, not guarantees: the questions tracked, our actions and the limits of the measurement are detailed in our case studies.',
    },
    {
      q: 'Why choose Kameo as your GEO agency?',
      a: `Because we build websites: technical fixes are applied by the team that has been building WordPress and custom websites since 2023, with no subcontracting. Our prices are public, the method was applied to our own website first, and you deal directly with the founders, Benjamin Dayan and Louison Boutet, by video call, anywhere in France. Kameo is rated ${avisNoteSchema()}/5 on Trustpilot (${PROOF.avisNombre} reviews).`,
    },
  ];
};

/** FAQ of /en/geo-audit/. */
export const faqAudit = (): FaqItem[] => {
  const [express, complet] = auditsGeo();
  return [
    {
      q: 'What is a GEO audit?',
      a: 'A GEO audit, or AI visibility audit, measures where your business stands in the answers of AI tools and identifies what keeps it from being cited. Kameo asks ChatGPT, Gemini, Perplexity and Claude your customers’ questions, analyzes your website (crawler access, content, structured data, consistency of information) and gives you a prioritized action plan.',
    },
    {
      q: 'How much does a GEO audit cost?',
      a: `At Kameo, ${prixAudits()}, one-time payment, no subscription. If you move on to a <a href="/en/geo-support/">GEO support plan</a> within a month of your audit, its price is deducted.`,
    },
    {
      q: 'How long does it take to receive your GEO audit?',
      a: `The Express GEO Audit report is delivered within ${FR.GEO_DELAIS_AUDIT.express} business days of the kickoff video call, and the Complete GEO Audit report within ${FR.GEO_DELAIS_AUDIT.complet} business days, followed by a one-hour video call to walk you through it. The clock starts as soon as we have what we need: your services, your customers’ questions and, for the Complete audit, your 3 direct competitors.`,
    },
    {
      q: 'Express or Complete GEO Audit: which one should I choose?',
      a: `The Express audit measures ${express.questions} of your customers’ questions, each asked 3 times to every AI (${nombre(reponsesAudit(express.questions ?? 20))} answers), diagnoses your website and gives you an action plan. The Complete audit covers ${complet.questions} questions (${nombre(reponsesAudit(complet.questions ?? 40))} answers) and adds a comparison with 3 direct competitors, the list of websites and media that AI tools cite in your industry, and a one-hour video call to walk you through the report. If your competitors already appear in AI answers, choose the Complete audit.`,
    },
    {
      q: 'Which AI tools are analyzed during the audit?',
      a: 'ChatGPT, Gemini, Perplexity and Claude, four of the main assistants your customers ask when choosing a provider. The recommended fixes also help with Google’s AI Overviews and Copilot, which rely on search engines.',
    },
    {
      q: 'Is there a free GEO audit?',
      a: 'Online tools give a free AI visibility score, useful for a first idea. They rarely test the questions specific to your line of business and don’t tell you what to fix on your website, or in what order. The Kameo audit starts from your customers’ questions, diagnoses your website and gives you a prioritized plan. For a first idea, take our <a href="/en/ai-visibility-test/">free 10-question test</a>; the 30-minute express diagnostic by video call is free too.',
    },
    {
      q: 'Can I carry out the action plan myself?',
      a: 'Yes. The action plan is prioritized and written to be carried out by you or your web provider. If you’d rather hand it over to us, the GEO support plan includes it, and the audit fee is deducted if you start within the month.',
    },
    {
      q: 'Does a GEO audit replace an SEO audit?',
      a: 'No, the two complement each other. An SEO audit looks at your position in Google’s results; a GEO audit looks at your place in AI answers, what AI tools say about you and the sources they use. Shared technical points, such as crawler access or site structure, are checked in the GEO audit.',
    },
    {
      q: 'Does the audit guarantee that AI tools will cite me?',
      a: 'No: no one can guarantee that, AI tools choose their own sources. The audit tells you exactly where you stand, why, and what to do first. It is the foundation for making progress.',
    },
  ];
};

/** FAQ of /en/geo-support/. */
export const faqAccompagnement = (): FaqItem[] => {
  const f = fourchetteQuestions();
  return [
    {
      q: 'What is a GEO support plan?',
      a: `It is ongoing tracking of your visibility in AI answers, together with the work that improves it. Kameo tracks ${f.min} to ${f.max} key questions depending on the plan, each asked 3 times to ChatGPT, Gemini, Perplexity and Claude every two weeks, fixes your website, makes sure your pages are indexed, gets AI errors corrected at the source, improves your pages and, depending on the plan, keeps your ChatGPT listing up to date, writes new content, lists you in directories, reaches out to the comparison sites and media AI tools cite, and creates your Google and Bing listings.`,
    },
    {
      q: 'How much does a GEO support plan cost?',
      a: `Three plans with public prices: ${prixPlans()}, with a 6-month commitment, then no commitment.${suitePromo()} The audit is included at kickoff, and 12 months cost the price of 11.`,
    },
    {
      q: 'Why a 6-month commitment?',
      a: 'Because AI tools take time to reflect changes: the first effects usually show 4 to 6 weeks after the fixes, with no guarantee, and a listing, reviews or citations in their sources take several months. Six months means twelve measurements: enough to tell real progress from a passing fluctuation, AI by AI. After that, the plan has no commitment: you stay if you’re happy with the work, and you can cancel by simple email, with 30 days’ notice.',
    },
    {
      q: 'Which plan should I choose?',
      a: 'It depends on the scope of your business. <strong>Essential</strong> for one main line of business, in one area or across France: your website is fixed and indexed, AI errors about your business are corrected at the source, your questions are measured, and every month you get 3 actions to carry out yourself. <strong>Growth</strong> for up to 3 services or 3 cities: we create and maintain your ChatGPT listing, write 2 pieces of content per month, list you in a directory or review site every month and reach out to the comparison sites and media AI tools cite. <strong>Authority</strong> for up to 6 services or cities, or a highly competitive industry: we create and maintain your Google and Bing listings, produce 4 pieces of content per month and track 5 competitors.',
    },
    {
      q: 'Can I change plans?',
      a: 'Yes. Upgrade at any time, with no new commitment; downgrade at the end of any month, after the first 6 months.',
    },
    {
      q: 'Do you create my ChatGPT business listing?',
      a: 'Yes, with Growth and Authority, if your business is eligible. Since November 10, 2026, ChatGPT has allowed businesses to claim their listing for free through its Business Hub. We claim it with you (verification is done by text message, phone call or DNS record), complete it and keep it up to date. Its dashboard (mentions, listing views and clicks to your website) goes into your monthly report. The listing does not guarantee being recommended: ChatGPT still chooses its sources.',
    },
    {
      q: 'What do you do if an AI says something wrong about my business?',
      a: 'In all three plans, we spot errors about your business (address, prices, services, opening hours) in the answers we track, find the website that published them and get them corrected at the source: we fix your website ourselves, and ask directories or third-party websites for corrections. AI tools pick up the changes at their own pace, with no guaranteed timeline.',
    },
    {
      q: 'Do you take care of indexing my pages?',
      a: 'Yes, in all three plans. An AI that searches the web can only cite a page its search engine knows about: Gemini and AI Overviews rely on Google, Copilot on Bing, whose top results ChatGPT often cites, and Claude’s web search on Brave Search, which Anthropic lists among its subprocessors. We register your website in Search Console and Bing Webmaster Tools, set up IndexNow to report every new page, submit your pages to Brave, then check every month that they are indexed. Search engines remain the sole judges of what they index.',
    },
    {
      q: 'How do you measure my visibility?',
      a: 'We draw up your list of questions with you (20, 40 or 60 depending on the plan): the ones your customers actually ask. Every two weeks, each one is asked 3 times to ChatGPT, Gemini, Perplexity and Claude, under comparable conditions. You see, AI by AI, the share of answers that name you, whether you are absent, mentioned, cited with a link or recommended, who appears instead of you and which sources are cited. We only comment on a change if it exceeds the margin of error of the measurement.',
    },
    {
      q: 'How do you collect customer reviews?',
      a: 'In all three plans, review requests are part of the actions we prepare for you to carry out each month, with ready-to-use copy: you send them to your real customers. We never buy reviews or filter which customers are asked: fake reviews are prohibited by the French Consumer Code (Article L121-4), and both platforms and AI tools are wary of them.',
    },
    {
      q: 'How is this different from an AI visibility tracking tool?',
      a: 'A tool measures, but it doesn’t fix your website, create your listings or write your content. Our monthly plans include both the measurement and the work, done by our team, with no subcontracting.',
    },
    {
      q: 'What do you need from me to get started?',
      a: 'Access to your website to apply the fixes, the list of your services and the areas you serve, and the names of your main competitors. We handle the rest, with a clear report every month.',
    },
    {
      q: 'Can you guarantee results?',
      a: 'No one can guarantee that an AI will cite you: they choose their own sources. What we do guarantee is our deliverables: any deliverable included in your plan and not done within the month is deducted from your next invoice.',
    },
  ];
};
