/* Page-specific structured data, English version of /maintenance-wordpress/schema.ts (December 2026). */
import { identityGraphNodes } from '@/lib/schema';
import { pageInfo } from '@/content/pages';

/* Last-modified date of the data: the page's own date (src/content/pages.ts), never hard-coded. */
const MODIFIE = pageInfo('/en/wordpress-maintenance/')?.modified ?? '2026-12-03T14:00:00+00:00';
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@graph': [
      ...identityGraphNodes(),
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://agence-kameo.fr/en/wordpress-maintenance/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://agence-kameo.fr/en/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'WordPress Agency Paris',
            item: 'https://agence-kameo.fr/en/wordpress-agency-paris/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'WordPress Maintenance',
            item: 'https://agence-kameo.fr/en/wordpress-maintenance/',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://agence-kameo.fr/en/wordpress-maintenance/#service',
        name: 'Monthly WordPress maintenance in Paris',
        serviceType: 'WordPress website maintenance and support',
        description:
          'WordPress maintenance in Paris: updates, backups, security monitoring (24/7 from the Pro plan), technical support within 24 business hours. Plans from €79 excl. VAT/month with no commitment, cancelable at the end of any month with 15 days’ notice.',
        provider: {
          '@id': 'https://agence-kameo.fr/#organization',
        },
        areaServed: [
          {
            '@type': 'City',
            name: 'Paris',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Île-de-France',
          },
          {
            '@type': 'Country',
            name: 'France',
          },
        ],
        url: 'https://agence-kameo.fr/en/wordpress-maintenance/',
        isRelatedTo: {
          '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'Essentiel Maintenance',
            price: '79',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '79',
              priceCurrency: 'EUR',
              billingDuration: 'P1M',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            name: 'Pro Maintenance',
            price: '149',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '149',
              priceCurrency: 'EUR',
              billingDuration: 'P1M',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            name: 'Premium Maintenance',
            price: '299',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '299',
              priceCurrency: 'EUR',
              billingDuration: 'P1M',
              valueAddedTaxIncluded: false,
            },
          },
        ],
        dateModified: MODIFIE,
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://agence-kameo.fr/en/wordpress-maintenance/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much does WordPress website maintenance cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We offer three monthly plans with no commitment: Essentiel at €79 excl. VAT per month (updates, backups, security and support), Pro at €149 excl. VAT per month (plus 1 hour of development per month) and Premium at €299 excl. VAT per month (plus monthly SEO monitoring). You can cancel at the end of any month, with 15 days’ notice.',
            },
          },
          {
            '@type': 'Question',
            name: 'My WordPress site works fine. Why pay for maintenance?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '“Works fine” is a temporary state. Without regular maintenance, your WordPress site builds up invisible technical debt: outdated plugins, a bloated database, unpatched security holes, Core Web Vitals slowly slipping. The risk only becomes visible when the incident happens (a hack, an update that breaks everything, performance that collapses), and by then it costs 5 to 10 times more to fix in an emergency than to prevent. Maintenance is your website’s life insurance.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you take over WordPress sites you didn’t build?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, they actually make up a large share of our maintenance contracts. Whether your site was built by another agency, a freelancer or yourself, on any theme (Avada, Divi, Elementor, custom…) with any host: we adapt to what’s already there. First step: a free audit within 48 hours to understand the state of the site and identify any fixes needed before it enters maintenance.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens if my site goes down outside business hours?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our uptime monitoring (Pingdom) detects the outage immediately and alerts us. Our contractual SLA is 24 business hours on every plan. In practice, we often step in faster on critical outages, but that is the maximum contractual commitment. For business-critical sites that need 24/7 responsiveness outside business hours, the Premium plan offers a priority channel with an emergency procedure.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do unused development hours roll over?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The included hours (1 hour per month on the Pro and Premium plans) roll over to the following month only (no further). This lets you spread them over 2 months if you need to save up for a larger change. Beyond the included quota, extra hours are billed at an hourly rate that decreases with the plan (€85 excl. VAT/hour on Essentiel, €75 excl. VAT/hour on Pro, €65 excl. VAT/hour on Premium).',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens if I cancel the contract?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can cancel at the end of any month with 15 days’ notice. No penalty. When you leave, we hand over a complete, fresh backup of your site, a transfer procedure to your new provider (or to you), and full access to every tool we set up (monitoring, off-site backups). We believe you should stay because you’re satisfied, not because you’re stuck.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do I need to host my site with you to sign up?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'There are two options. Recommended option, Kameo hosting through our PlanetHoster partnership: you get every feature of the plan (dedicated staging, controlled off-site backups, fine-grained monitoring, priority infrastructure support if a server incident occurs). Alternative option, you stay with your current host (o2switch, OVH, WP Engine, Hostinger…): maintenance is still possible, but some server-related features (automated staging, in-depth performance checks, infrastructure intervention during an outage) will be limited or unavailable, since the environment isn’t under our control. We agree on the right scenario for your needs together during the brief.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long do you keep backups?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Daily off-site backups (outside your host, stored with PlanetHoster). 30 days on Essentiel, 60 days on Pro, 90 days on Premium. An automatic integrity check runs every week to make sure backups can be restored. When the contract ends, we hand over the latest complete backup.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you handle WooCommerce and e-commerce sites?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, about 30% of the sites under contract with us are WooCommerce stores. Our approach is the same, with a few specifics: updates tested in a staging environment with a full purchase scenario (to make sure checkout still works), dedicated monitoring of the cart and payment, and more frequent backups during peak sales periods (Black Friday, seasonal sales). The Pro or Premium plan is usually recommended for a serious online store.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do your plans include developing new features?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Within the included development hours (1 hour/month on the Pro and Premium plans): yes, we build small features (a new form, a new section on a page, a third-party widget integration, a UX tweak). For larger features (redesigning a section, CRM integration, member area, multilingual): we quote the development separately, outside the plan.',
            },
          },
        ],
        dateModified: MODIFIE,
      },
    ],
  },
];
