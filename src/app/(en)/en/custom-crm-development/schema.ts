/* Page-specific structured data (English version of /creation-crm-sur-mesure/). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://agence-kameo.fr/en/custom-crm-development/#faq',
    inLanguage: 'en',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is a custom CRM cost-effective compared with Salesforce or HubSpot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'It becomes cost-effective as soon as you pay €15,000 excl. VAT/year in Salesforce or HubSpot licenses, or the SaaS blocks an essential workflow. A custom CRM starts at €7,999 excl. VAT in development (one-off), then costs €100-300 excl. VAT/month in hosting. Salesforce Enterprise at €150 excl. VAT/user/month × 15 users = €27,000 excl. VAT/year, for life. Break-even in 4 months, then lasting savings.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can data be migrated from an existing CRM?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we always plan a migration phase at the end of development: export from Salesforce / HubSpot / Pipedrive / Zoho via their API or a CSV file, field mapping to your new data model, controlled import with an error report, manual validation on a sample, then full migration. No data lost.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where will the CRM be hosted, and under what compliance framework?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Hosting of your choice: OVH (Roubaix/Gravelines data centers), Scaleway (Paris), Clever Cloud, or AWS EU (Paris) / Azure EU. Encryption at rest (AES-256) and in transit (TLS 1.3), timestamped audit logs, GDPR baked in (record of processing activities, DPA, automated right to be forgotten, data export). We provide the complete compliance documentation.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can we integrate our business tools (accounting, marketing, telephony)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, it is actually the main advantage. Native integration or via webhook / API with: accounting (Pennylane, Sage, EBP, Cegid), marketing (Brevo, Mailchimp, Sarbacane), telephony (Aircall, Ringover, RingCentral), calendar (Google, Outlook), e-signature (DocuSign, Yousign), documents (Google Drive, SharePoint), data (Metabase, Looker, Power BI).',
        },
      },
      {
        '@type': 'Question',
        name: 'How many users can be connected to the custom CRM?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'There is no technical limit and, above all, no per-user fee. With Salesforce or HubSpot you pay for every user you add; on your custom CRM, 5, 50 or 500 users cost the same. Permissions are managed by role (admin, manager, sales, marketing, read-only) and by team. New users are added from the admin back office in 30 seconds.',
        },
      },
    ],
  },
];
