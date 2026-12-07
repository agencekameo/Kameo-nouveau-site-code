/* Page-specific structured data (English version of /creation-marketplace/). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/marketplace-development/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What budget should you plan for a custom marketplace?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An initial scope starts at €8,000 excl. VAT. A complete marketplace (vendor onboarding, catalog, multi-vendor cart, Stripe Connect, admin dashboard) comes to around €25,000 excl. VAT, rising to €40,000-60,000 excl. VAT for a full production version with built-in KYC, escrow, vendor ratings and internal messaging. The complexity of multi-tenancy calls for a solid architecture from the start, not a cheap patchwork.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do split payments between vendors work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We integrate Stripe Connect (or Mangopay for the French market): each vendor creates a connected account (through an onboarding flow built into your marketplace), buyer payments land in your platform account, then Stripe automatically pays each vendor what they are owed minus your commission. Zero manual handling, with PSD2 and anti-money laundering compliance handled by Stripe.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do you handle vendor identity verification (KYC)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Three options: native Stripe Connect KYC (the simplest, ID upload + selfie through their SDK, approval within 24 hours), dedicated KYC with a specialized partner (Ubble, Onfido, Yousign) for a customized experience, or manual KYC for MVPs, with a dedicated admin dashboard. We recommend based on your expected volume and risk level.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can commission models vary from one vendor to another?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is actually one of the advantages of going custom. Fixed commission (%), tiered commission (10% up to €1k, 8% above), commission by product category, sliding commission based on seniority, monthly vendor subscription + reduced commission, temporary promotional offers. The logic is coded to your exact needs, which an off-the-shelf SaaS like Sharetribe does not allow.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can the marketplace be B2B (businesses) or only B2C?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Both are possible. For B2B, we add: manual approval of vendors and buyers, contract-negotiated pricing, online quotes, business invoicing with 30-day payment terms, multi-user accounts per client company. B2B marketplaces account for 60% of our marketplace projects, often with a subscription business model rather than commissions.',
        },
      },
    ],
  },
];
