/* Page-specific structured data (English version of /creation-site-wordpress/schema.ts). */
import { identityGraphNodes } from '@/lib/schema';
import { pageInfo } from '@/content/pages';

/* Last update of the data: the page's own date (src/content/pages.ts), never a hard-coded date. */
const MODIFIE = pageInfo('/en/wordpress-website-design/')?.modified ?? '2026-12-03T14:00:00+00:00';
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@graph': [
      ...identityGraphNodes(),
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://agence-kameo.fr/en/wordpress-website-design/#breadcrumb',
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
            name: 'WordPress Website Design',
            item: 'https://agence-kameo.fr/en/wordpress-website-design/',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://agence-kameo.fr/en/wordpress-website-design/#service',
        name: 'Custom WordPress website design',
        serviceType: 'WordPress website design',
        description:
          'WordPress website design in Paris: landing page, business website, custom WooCommerce e-commerce. Custom design, Elementor Pro or custom-coded theme, SEO included, delivered in 14 days to 1 month.',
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
        ],
        url: 'https://agence-kameo.fr/en/wordpress-website-design/',
        isRelatedTo: {
          '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'WordPress landing page',
            price: '1299',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: '1299',
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            name: 'WordPress business website',
            price: '1999',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: '1999',
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
          },
          {
            '@type': 'Offer',
            name: 'WordPress e-commerce (WooCommerce)',
            price: '2999.99',
            priceCurrency: 'EUR',
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: '2999.99',
              priceCurrency: 'EUR',
              valueAddedTaxIncluded: false,
            },
          },
        ],
        dateModified: MODIFIE,
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://agence-kameo.fr/en/wordpress-website-design/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What exactly does the €1,299 price for a WordPress landing page include?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The price includes: a custom WordPress page (not a template), conversion-focused copywriting by our team, desktop and mobile Figma design, the WordPress build, a connected contact form, GA4 and Meta Pixel tracking, GDPR compliance, technical SEO and launch. Not included: photo/video content, hosting (€50 to €500/year, your choice), the domain name.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does the €1,999 excl. VAT business website price include? How many pages exactly?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The business website package covers up to 5 pages agreed in the quote: home, about, services, blog and contact. Beyond 5 pages or for specific features (member area, multilingual, CRM integration), we switch to a custom quote. The 1-hour training on editing the site is included. Not included: hosting, the domain name and photo or video content.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does the €2,999.99 excl. VAT WooCommerce e-commerce price include?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The e-commerce package covers a custom WooCommerce store with up to 50 product pages (manual catalog entry or CSV import), an optimized checkout, Stripe or Mollie payments, inventory management, SEO-friendly product pages, Meta pixel + GA4 e-commerce tracking, and training on managing your catalog. Beyond 50 SKUs or for specific integrations (ERP, marketplace, dropshipping), custom quote. Not included: hosting, the domain name and photo or video content.',
            },
          },
          {
            '@type': 'Question',
            name: 'Elementor Pro or custom-coded theme: how do you choose?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It depends on the project. Most of our websites are built with Elementor Pro, like Défikart or Axistone Capital: you edit text, images and pages yourself, visually, and any WordPress provider can take over the site. Some projects, such as DroneSpec or Medical Market, have a custom-coded theme. Either way, the design starts from a Figma mockup created for you, never from an off-the-shelf theme. Our WordPress portfolio shows how each site was built.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens if I want to add pages or features during the project?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No problem, but we keep things clear: together we assess the impact on scope, timeline and price. If the addition fits within the planned package, we include it at no extra cost. If it goes beyond, we sign a written amendment that prices the extra work precisely. No surprises on the final invoice.',
            },
          },
          {
            '@type': 'Question',
            name: 'Will my WordPress website be easy to edit myself after delivery?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, your content, pages, blog and images can all be edited from the WordPress admin, visually with Elementor Pro on most of our sites. The 1-hour video training gives you all the right habits. For more technical changes (new feature, CRM integration), our maintenance plan takes over.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens after the website is delivered?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Included in every package: 30 days of free technical support (bug, admin issue, small tweak), a 1-hour training session by video call, and a recovery backup. After the 30 days, our WordPress maintenance plan from €79 excl. VAT/month takes over (updates, backups, security, support). No commitment.',
            },
          },
        ],
        dateModified: MODIFIE,
      },
    ],
  },
];
