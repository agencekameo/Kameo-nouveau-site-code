/* Structured data specific to the page (English version of the French page's FAQ schema). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/ecommerce-website-design/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What budget do I need for a custom e-commerce site?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A custom e-commerce site starts at €12,000 excl. VAT for a catalog of up to 100 products (Shopify Plus or custom WooCommerce), rises to €25,000–40,000 excl. VAT for a large multi-category catalog with a connected ERP, and €50,000+ for a headless Next.js/Medusa build with a premium experience. Detailed quote within 24 hours of the discovery brief.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which e-commerce platform should I choose: Shopify, WooCommerce or headless?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'It depends on your volume and ambitions. Shopify: fast to launch, very clean for B2C up to €500k/year, but with per-transaction fees and rigid business rules. WooCommerce: more flexible, better SEO control, ideal up to €1M/year when you want to own your stack. Headless (Next.js + Medusa/Sanity): maximum performance and a premium experience, when you are aiming for €1M+ and a site with strong UX/branding. We recommend the stack after the brief.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are you a specialist WooCommerce agency?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. WooCommerce, the e-commerce extension for WordPress, is part of our core business: roughly three quarters of the sites we deliver run on WordPress, and our portfolio includes three WooCommerce stores: Medical Market, CasaJaia and SED Manutention. Our WooCommerce package costs €2,999.99 excl. VAT for a store with up to 50 products, delivered in 1 month. Beyond 50 products or for specific integrations, we provide a custom quote; a fully custom e-commerce site starts at €12,000 excl. VAT. And if Shopify is a better fit for your project, we’ll tell you from the brief.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does it take to deliver an e-commerce site?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A simple catalog (up to 100 SKUs): 1 month. A large multi-category catalog: 8 to 10 weeks. A premium headless Next.js build: 10 to 14 weeks. These timelines include strategy, checkout UX design, technical integration, payment method setup, testing and admin training.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will the conversion funnel be optimized?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it’s at the heart of the project. We design a checkout of 3 clicks maximum, with a persistent cart, one-page checkout, progress indicators, smart upsells and abandoned cart reminders by email/SMS. We measure the conversion rate before/after and iterate during the first 30 days to maximize revenue per visitor.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does integration with my accounting software and ERP work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We connect the e-commerce back office to your accounting tool (Pennylane, Sage, EBP, QuickBooks) via API or webhook to automatically sync orders, invoices and discounts. Same for your ERP (Odoo, SAP, Cegid): stock, catalog and order statuses stay aligned in real time. Zero double entry.',
        },
      },
    ],
  },
];
