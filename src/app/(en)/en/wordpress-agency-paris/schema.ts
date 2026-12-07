/* Page-specific structured data (English version of /agence-wordpress-paris/schema.ts). */
import { identityGraphNodes } from '@/lib/schema';
import { pageInfo } from '@/content/pages';
import { CHIFFRES_AU, PROOF } from '@/lib/site';
import { NB_WOOCOMMERCE, REALISATIONS_WORDPRESS } from '@/content/en/realisations';

/* Last update of the data: the page's own date (src/content/pages.ts), never a hard-coded date. */
const MODIFIE = pageInfo('/en/wordpress-agency-paris/')?.modified ?? '2026-12-03T14:00:00+00:00';

/* Dates in @/lib/site are French strings ("30 novembre 2026"): rendered as "November 30, 2026". */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function enDate(fr: string): string {
  const [d, m, y] = fr.trim().split(/\s+/);
  const i = MOIS.indexOf((m ?? '').toLowerCase());
  if (i < 0) return fr;
  return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(Number(y), i, parseInt(d, 10))),
  );
}
const CHIFFRES_DATE = enDate(CHIFFRES_AU);
const AVIS_NOTE = PROOF.avisNote.replace(',', '.');

export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@graph': [
      ...identityGraphNodes(),
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/#breadcrumb',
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
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/#service',
        name: 'WordPress agency in Paris',
        serviceType: 'WordPress website design, redesign and maintenance',
        description:
          'WordPress agency in Paris: custom WordPress website design, redesign and maintenance for SMEs, startups and demanding brands, at published prices from €1,299 excl. VAT.',
        offers: [
          { '@type': 'Offer', name: 'WordPress landing page', price: '1299', priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', price: '1299', priceCurrency: 'EUR', valueAddedTaxIncluded: false } },
          { '@type': 'Offer', name: 'WordPress business website', price: '1999', priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', price: '1999', priceCurrency: 'EUR', valueAddedTaxIncluded: false } },
          { '@type': 'Offer', name: 'WordPress e-commerce (WooCommerce)', price: '2999.99', priceCurrency: 'EUR', priceSpecification: { '@type': 'PriceSpecification', price: '2999.99', priceCurrency: 'EUR', valueAddedTaxIncluded: false } },
        ],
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
        url: 'https://agence-kameo.fr/en/wordpress-agency-paris/',
        dateModified: MODIFIE,
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How long does it take a WordPress agency to deliver my website?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Allow 14 days for a WordPress landing page or business website, and 1 month for a WooCommerce e-commerce store. These timelines include SEO strategy, design, development, acceptance testing and training. We meet these deadlines because the same team runs the entire project, with no middlemen.',
            },
          },
          {
            '@type': 'Question',
            name: 'Why choose a WordPress agency rather than a freelancer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A WordPress freelancer is usually excellent at one skill (design OR development OR SEO) but has to subcontract the rest, which lengthens timelines and fragments accountability. A WordPress agency in Paris like Kameo brings design, development, SEO and copywriting together in one team: a single point of contact, a consistent project, guaranteed continuity if someone is on vacation or sick. And a more solid contractual framework.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is WordPress a good fit for an SME website?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, in most cases: about three quarters of the websites we deliver run on WordPress. An SME gets a website it can edit itself and that it owns, with a budget known in advance: €1,999 excl. VAT for a business website delivered in 14 days, €2,999.99 excl. VAT for a WooCommerce e-commerce store delivered in 1 month. For a complex business application, we recommend custom development instead.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is WordPress really suitable for a serious e-commerce website?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, WooCommerce, the e-commerce plugin for WordPress, powers more than 23% of online stores worldwide. It handles Stripe, Mollie and PayPal payments, multi-warehouse inventory, subscriptions, multilingual stores and ERP export. For catalogs of up to several thousand products, WooCommerce is a mature, high-performing and cost-effective solution compared with Shopify or Magento. Beyond 10,000 SKUs with heavy constraints, we assess together whether another technology would be a better fit.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you handle WordPress maintenance after launch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes, it's actually central to our approach. A WordPress website needs regular updates (core, theme, plugins), off-site backups and security monitoring. We offer monthly WordPress maintenance plans with a dedicated point of contact, responsive support, and a budget of enhancements included each month. See our WordPress maintenance page for details.",
            },
          },
          {
            '@type': 'Question',
            name: 'Is SEO really included in the WordPress website build?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes, and it's our main differentiator. Technical SEO (speed, Schema.org, sitemap, robots.txt, semantic markup) and content SEO (keyword research, silo architecture, writing optimized tags and content) are included in all our WordPress websites. Our clients see their Google rankings move within 3 to 6 months of launch, with proof to back it up: see the Nexus Games and Medical Market cases above.",
            },
          },
          {
            '@type': 'Question',
            name: "Do you have examples of WordPress websites you've built?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Our WordPress portfolio features ${REALISATIONS_WORDPRESS.length} delivered websites, including ${NB_WOOCOMMERCE} WooCommerce stores, each with the client's industry, how it was built (Elementor Pro or custom-coded theme), a link to the live site and a case study.`,
            },
          },
          {
            '@type': 'Question',
            name: 'What do clients say about the Kameo agency?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `As of ${CHIFFRES_DATE}, Kameo is rated ${AVIS_NOTE}/5 on Trustpilot, from ${PROOF.avisNombre} reviews. You can read them all on our Trustpilot page; a few of them are shown above on this page.`,
            },
          },
          {
            '@type': 'Question',
            name: 'How do you start a WordPress project with Kameo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Step one: a 30-minute discovery call by video to understand your business, your goals, your audience, your constraints and your budget. Step two: within 24 hours, we send you a detailed quote with a schedule, deliverables and a fixed price. If it works for you, we kick off the project the following week. Book your discovery call here.',
            },
          },
        ],
        dateModified: MODIFIE,
      },
    ],
  },
];
