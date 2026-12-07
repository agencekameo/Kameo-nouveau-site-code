/* Page-specific structured data (English version of /creation-saas-ia/). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/ai-saas-development/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What budget for an AI-powered SaaS MVP?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An initial scope starts at €8,000 excl. VAT. A complete MVP (multi-tenant auth, prompt engineering, streaming, Stripe billing, admin dashboard) comes to around €22,000 excl. VAT, rising to €40,000-60,000 excl. VAT for a product with RAG on the client’s document base, agents, advanced guardrails and business connectors. AI inference costs (Anthropic, OpenAI) are separate, usually €100-500/month at launch, to be reflected in your pricing.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which AI model should you choose: Claude, GPT, Gemini, Llama?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'It depends on your use case. Claude (Sonnet 5, Opus 5): best for reasoning, long document analysis, code generation, B2B customer service. GPT-4/5: highly versatile, rich tooling ecosystem. Gemini: good value for money, native Google integration. Llama / Mistral: when you want to host the model yourself (sovereignty). We recommend based on the use case and the inference budget.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do you keep AI API costs under control as you grow?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Several levers: Anthropic prompt caching (up to 90% reduction on repeated tokens), model choice per task (Haiku for simple tasks, Sonnet for complex ones, Opus only when needed), per-user quotas based on the pricing plan, batching of non-real-time requests, fallback to a cheaper model when a quota is exceeded. Our real-time monitoring flags any drift.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do you handle the confidentiality of data sent to AI models?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'On several levels. Cloud APIs (Anthropic, OpenAI): their terms guarantee that your API data is not used to train their models (DPAs available). PII filtering before sending (automatic anonymization of names, emails, numbers). EU hosting (Anthropic on AWS Europe, OpenAI on Azure Europe). For full sovereignty, self-hosting of Llama 3, Mistral or Qwen on your own servers.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does the SaaS support multi-tenancy (several client companies)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is a cornerstone of any serious SaaS, so we build it from sprint 1. Each client company has its own logical isolation in the database (dedicated schema or PostgreSQL row-level security), its own users and permissions, its custom branding (logo, colors, dedicated subdomain) and its usage quota. Stripe billing is multi-tenant too: each client account has its own subscription, invoices and saved card.',
        },
      },
    ],
  },
];
