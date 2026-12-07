/* Structured data specific to the page (English version of the French page's FAQ schema). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How much does a complete visual identity cost in Paris?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'At Kameo, branding starts at €499 excl. VAT (logo + essential guidelines), and €999 excl. VAT for complete branding (extended guidelines, variations, social media banners). For a full brand redesign or naming, we draw up a custom quote after the discovery call. Interest-free payment in 3 installments is available above €3,000 excl. VAT.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does it take to create a brand identity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '14 to 28 days depending on complexity: 14 days for an essential identity (logo + guidelines), 21 to 28 days for complete branding with variations and a graphic system. Timelines are committed in writing in the quote, with step-by-step approvals (moodboards, logo concepts, finalization).',
        },
      },
      {
        '@type': 'Question',
        name: 'What exactly do the delivered brand guidelines include?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You receive: native files (Illustrator, Figma) + final exports (PNG, SVG, PDF, EPS), usage guidelines (typography, palette, spacing, variations) as a PDF, plus the key variations (business card, email signature, LinkedIn / Instagram / Facebook banners in the right format). Everything is transferred to you with no hidden license.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are you a Paris-based branding agency? Do you work remotely?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kameo’s address is in Paris, at 6 rue des Pâtures (Paris 16th), and we work with all our clients by video call: immersion workshops and presentations, for clients in Paris and the Île-de-France region as well as elsewhere in France and abroad.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many logo concepts will you present?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Depending on the package: 2 logo concepts for Essential Branding, 3 concepts for Complete Branding. Each concept comes with a strategic rationale (intent, references, positioning). You choose a direction, then we refine it until final approval, with unlimited revisions on the selected version.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I order just a logo, without the brand guidelines?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Technically yes, but we strongly advise against it. A logo on its own, without a consistent graphic system (typography, palette, variations), loses 80% of its impact as soon as it is used out of context. Our essential package at €499 excl. VAT includes a logo + minimal guidelines to ensure visual consistency from day one.',
        },
      },
    ],
  },
];
