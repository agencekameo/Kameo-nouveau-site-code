/* Page-specific structured data (English version of /developpement-sur-mesure/). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/custom-development/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Why choose custom development over off-the-shelf SaaS?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Off-the-shelf SaaS (Shopify, HubSpot, Salesforce) is fast and cheap to start with, but you are a tenant. You pay for as long as you use it, you have no access to the code, and you are limited to the features the vendor provides. Custom development makes you the owner of the code, supports business rules no SaaS covers (complex multi-tenancy, unusual workflows, French ERP integrations), and removes usage-based recurring fees. It pays off as soon as you exceed ~€15,000 excl. VAT/year in licenses or the SaaS blocks a key feature.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the average budget for a custom development project?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'It depends heavily on scope. Ballpark figures: custom e-commerce website from €12,000 excl. VAT, multi-vendor marketplace from €8,000 excl. VAT, custom CRM from €7,999 excl. VAT, AI-powered SaaS from €8,000 excl. VAT. After a free discovery brief, we send you a detailed quote within 24 hours, with the scope priced line by line.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does a custom development project take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A custom e-commerce website: from 1 month. A marketplace (MVP): 2 months. A custom CRM: 8 to 12 weeks. An AI-powered SaaS MVP: 2 months. These timelines include discovery, UX design, development, acceptance testing and delivery. We meet 97% of our deadlines, with an integrated team, no subcontracting and no middlemen.',
        },
      },
      {
        '@type': 'Question',
        name: 'Who owns the source code on delivery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You do, 100%. The source code, the database, the infrastructure credentials and the technical documentation are delivered to you in a private Git repository that belongs to you. No intellectual property clause, no hidden subscription to keep using your own application. You can extend it, migrate it or hand the project over to another team at any time.',
        },
      },
      {
        '@type': 'Question',
        name: 'What happens after delivery in terms of maintenance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Included in every package: 30 days of free technical support (bugs, adjustments, admin training), complete Notion documentation, a 1-hour training session by video call. After that, a maintenance plan from €149 excl. VAT/month depending on criticality (security updates, monitoring, backups, priority support). No commitment. You can also take things over in-house: everything is documented and the code is clean.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you work with freelancers or in-house?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Exclusively in-house, with our own team: design, front-end and back-end development, AI and project management. No subcontracting, no offshore team, no freelance platforms. This lets us take end-to-end responsibility, communicate directly with you and meet our deadlines.',
        },
      },
    ],
  },
];
