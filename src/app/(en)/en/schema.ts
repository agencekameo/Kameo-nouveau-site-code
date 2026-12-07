import { GEO_PRIX_DEPUIS, auditsGeo, euros, plansGeo, prixDuJour } from '@/content/en/geo';
import { PROOF, avisNoteSchema } from '@/lib/site';

/* Données structurées propres à l'accueil anglais : FAQ visible de la page, au mot près (version anglaise de
   src/app/(site)/schema.ts). Fonction et non constante : le prix GEO suit l'offre en cours, calculé à l'affichage. */
export const pageSchemas = (): object[] => [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is Kameo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Kameo is a GEO and web agency in Paris, founded in 2023 by Benjamin Dayan. It is an in-house team of 6 people specializing in three areas: GEO (visibility in AI answers), custom WordPress website design, and business application development, meaning CRMs, marketplaces and SaaS products that integrate AI. More than 50 projects delivered, rated ${avisNoteSchema()}/5 on Trustpilot from ${PROOF.avisNombre} reviews.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Where is Kameo based?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kameo’s registered office is at 6 rue des Pâtures, 75016 Paris. Meetings take place by video call, with no travel needed, with clients in Paris and throughout France.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does Kameo work with SMEs?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Kameo mainly works with SMEs, startups and independent professionals, in Paris and throughout France. For them, our prices are public and set in advance, the quote arrives within 24 hours, and the agency’s two directors, Benjamin Dayan and Louison Boutet, run the projects themselves, by video call, with no travel needed.',
        },
      },
      {
        '@type': 'Question',
        name: 'What services does Kameo offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Two pillars. First, websites: custom WordPress website design from €1,299 excl. VAT, redesign, maintenance from €79 excl. VAT per month and e-commerce. Second, business applications: custom CRM from €7,999 excl. VAT, marketplace from €8,000 excl. VAT and AI-powered SaaS from €8,000 excl. VAT. On top of that comes AI visibility (GEO): GEO audit from ${euros(auditsGeo()[0].price)} excl. VAT and GEO support from ${euros(prixDuJour(plansGeo()[0]))} excl. VAT per month.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Can Kameo make my business visible in ChatGPT and other AI tools?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, it is now our priority: GEO (Generative Engine Optimization), also known as AI SEO. We measure what ChatGPT, Gemini, Perplexity and Claude say about your business, fix your website and strengthen your presence on the sites they use as sources. GEO audit from ${euros(auditsGeo()[0].price)} excl. VAT, monthly support from ${euros(prixDuJour(plansGeo()[0]))} excl. VAT per month, with a 6-month commitment, then no commitment (prices in effect since ${GEO_PRIX_DEPUIS}). No agency can guarantee a citation: we commit to the work and to transparent measurement, every month.`,
        },
      },
      {
        '@type': 'Question',
        name: 'How much does a website cost at Kameo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A WordPress landing page starts at €1,299 excl. VAT, a showcase website at €1,999 excl. VAT, and a WooCommerce store at €2,999.99 excl. VAT. For a custom business application (CRM, marketplace, SaaS), expect from €7,999 excl. VAT; for custom e-commerce, from €12,000 excl. VAT. The detailed quote arrives within 24 hours after a free 30-minute discovery call.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does Kameo work with freelancers or offshore teams?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Design, development, SEO, copywriting and motion design are done in-house, by the same team. No subcontracting, no offshoring, no freelance platforms. You have a single point of contact from start to finish.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I contact Kameo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'By email at contact@agence-kameo.fr, or by booking a free 30-minute video call from our contact page. We are available Monday to Friday, 9 a.m. to 5 p.m., and reply within 24 hours. Address: 6 rue des Pâtures, 75016 Paris; meetings take place by video call, with no travel needed.',
        },
      },
    ],
  },
];
