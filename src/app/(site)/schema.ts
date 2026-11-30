import { GEO_PRIX_DEPUIS, auditsGeo, euros, plansGeo, prixDuJour } from '@/content/geo';
import { HEAD_OFFICE_LINE, PROOF } from '@/lib/site';

/* Données structurées propres à la page (émises dans le corps par le gabarit WordPress).
   Fonction et non constante : le prix GEO suit l'offre en cours (GEO_PROMO), calculé à l'affichage. */
export const pageSchemas = (): object[] => [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/#faq',
    inLanguage: 'fr-FR',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Qui est Kameo ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Kameo est une agence GEO et web à Paris, fondée en 2023 par Benjamin Dayan. C'est une équipe intégrée de 6 personnes, spécialisée dans trois métiers : le GEO (la visibilité dans les réponses des IA), la création de sites WordPress sur-mesure et le développement d'applications métier, c'est-à-dire des CRM, des marketplaces et des SaaS intégrant l'IA. Plus de 50 projets livrés, note Trustpilot ${PROOF.avisNote}/5 sur ${PROOF.avisNombre} avis.`,
        },
      },
      {
        '@type': 'Question',
        name: "Où est basée l'agence Kameo ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Kameo a son adresse au 9 rue des Colonnes, Paris 2e. Son siège social est au ${HEAD_OFFICE_LINE}. Les rendez-vous se font en visio, sans déplacement, avec des clients à Paris et dans toute la France.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Kameo travaille-t-elle avec des PME ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Oui : Kameo s'adresse surtout aux PME, aux startups et aux indépendants, à Paris et dans toute la France. Pour eux, nos prix sont publics et fixés à l'avance, le devis arrive sous 24 h, et les deux dirigeants, Benjamin Dayan et Louison Boutet, pilotent eux-mêmes les projets, en visio, sans déplacement.",
        },
      },
      {
        '@type': 'Question',
        name: 'Quels services propose Kameo ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Deux piliers. D'abord les sites internet : création WordPress sur-mesure dès 1 299 € HT, refonte, maintenance dès 79 € HT par mois et e-commerce. Ensuite les applications métier : CRM sur-mesure dès 7 999 € HT, marketplace dès 8 000 € HT et SaaS avec IA dès 8 000 € HT. S'y ajoute la visibilité dans les IA (GEO) : audit GEO dès ${euros(auditsGeo()[0].price)} HT et accompagnement GEO dès ${euros(prixDuJour(plansGeo()[0]))} HT par mois.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Kameo peut-elle rendre mon entreprise visible dans ChatGPT et les IA ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Oui, c'est désormais notre priorité : le GEO (Generative Engine Optimization), aussi appelé référencement IA. Nous mesurons ce que ChatGPT, Gemini, Perplexity et Claude disent de votre entreprise, nous corrigeons votre site et nous renforçons votre présence sur les sites qu'ils utilisent comme sources. Audit GEO dès ${euros(auditsGeo()[0].price)} HT, accompagnement dès ${euros(prixDuJour(plansGeo()[0]))} HT par mois, avec 6 mois d'engagement, puis sans engagement (prix en vigueur depuis le ${GEO_PRIX_DEPUIS}). Aucune agence ne peut garantir une citation : nous nous engageons sur le travail et sur une mesure transparente, chaque mois.`,
        },
      },
      {
        '@type': 'Question',
        name: 'Combien coûte un site chez Kameo ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Une landing WordPress démarre à 1 299 € HT, un site vitrine à 1 999 € HT, une boutique WooCommerce à 2 999,99 € HT. Pour une application métier sur-mesure (CRM, marketplace, SaaS), comptez à partir de 7 999 € HT ; pour un e-commerce sur-mesure, à partir de 12 000 € HT. Le devis chiffré arrive sous 24 h après un échange découverte de 30 minutes, sans frais.',
        },
      },
      {
        '@type': 'Question',
        name: 'Kameo travaille-t-elle avec des freelances ou en offshore ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Non. Design, développement, SEO, rédaction et motion design sont faits en interne, par la même équipe. Aucune sous-traitance, aucun offshore, aucune plateforme de freelances. Vous avez un seul interlocuteur du début à la fin.',
        },
      },
      {
        '@type': 'Question',
        name: 'Comment contacter Kameo ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Par email à contact@agence-kameo.fr, ou en réservant un rendez-vous visio de 30 minutes sans frais depuis la page contact. Nous sommes joignables du lundi au vendredi, de 9 h à 17 h, avec une réponse sous 24 h. Adresse : 9 rue des Colonnes, 75002 Paris ; les rendez-vous se font en visio, sans déplacement.',
        },
      },
    ],
  },
];
