/* Page-specific structured data, English version of /refonte-wordpress/schema.ts (December 2026). */
import { identityGraphNodes } from '@/lib/schema';
import { pageInfo } from '@/content/pages';

/* Last-modified date of the data: the page's own date (src/content/pages.ts), never hard-coded. */
const MODIFIE = pageInfo('/en/wordpress-redesign/')?.modified ?? '2026-12-03T14:00:00+00:00';
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@graph': [
      ...identityGraphNodes(),
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://agence-kameo.fr/en/wordpress-redesign/#breadcrumb',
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
            name: 'WordPress Redesign',
            item: 'https://agence-kameo.fr/en/wordpress-redesign/',
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': 'https://agence-kameo.fr/en/wordpress-redesign/#service',
        name: 'WordPress website redesign in Paris',
        serviceType: 'WordPress redesign without losing SEO',
        description:
          'WordPress website redesign in Paris without losing your existing SEO. Free audit within 48 hours, a carefully managed 301 redirect plan, 90 days of monitoring after the switchover.',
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
        url: 'https://agence-kameo.fr/en/wordpress-redesign/',
        isRelatedTo: {
          '@id': 'https://agence-kameo.fr/en/wordpress-agency-paris/',
        },
        dateModified: MODIFIE,
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://agence-kameo.fr/en/wordpress-redesign/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is there really a risk of losing SEO during a redesign?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Without a method: yes, and it is the number one cause of traffic drops after a redesign (URLs changed without 301s, content deleted without redirects, broken title tags, an outdated sitemap). With our method: no. Across all the WordPress redesigns we have delivered since 2023, none has lost organic traffic. The key: a thorough audit BEFORE, a 301 redirect plan approved with you, and 90 days of monitoring after the switchover.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much does a WordPress website redesign cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A WordPress redesign is always custom-quoted based on the exact scope: number of pages to migrate, level of complexity (e-commerce vs showcase site), volume of content, specific integrations (CRM, member area, multilingual). Our free 48-hour audit gives you a realistic budget before you commit to anything. As a general rule, expect 4 to 14 weeks of project time depending on the scale.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens if some URLs can’t be kept?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It is common (a new site structure, merged pages, old content unpublished). For every URL that changes, we set up a permanent 301 redirect to the most relevant new URL. Google treats a 301 as a permanent move and passes 99% of the SEO equity to the new URL. Google rankings and external backlinks follow automatically.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can you migrate a site from Wix, Webflow, Drupal or another CMS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, about 30% of our redesigns are migrations from another CMS to WordPress (Wix, Webflow, Squarespace, Drupal, Joomla, Shopify). The method is the same: an audit of the existing site, URL mapping, systematic 301 redirects, content moved into WordPress. The complexity depends on the number of pages and the format of the content to import.',
            },
          },
          {
            '@type': 'Question',
            name: 'What happens to the old site while the redesign is underway?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The old site stays online and 100% functional until the switchover. The redesign is built in parallel on a private staging environment (a URL Google cannot index), where you can test and approve every page. The production switchover happens all at once, usually on a Sunday evening to minimize business impact, with redirects activated immediately.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long until I recover my Google rankings after the switchover?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'With a properly managed 301 redirect plan, you should not lose your rankings at the switchover. Google processes 301s within a few days to a few weeks and transfers the ranking. On our redesigns, Search Console traffic stays stable in the first week and then usually rises by +10 to +30% within 3 months (the effect of the new performance and the rethought SEO). If our monitoring detects any drift, we fix it within 24 hours.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do we need to rewrite all the site’s content?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No, and it would be a bad idea. Evergreen content that ranks (blog posts that drive traffic, well-ranked product pages) must be kept as is: it is your SEO capital. Our job is to: (1) identify that content in the audit, (2) bring it over unchanged into the new architecture, (3) improve what can be improved (title tags, meta descriptions, internal linking), (4) rework outdated or underperforming content.',
            },
          },
          {
            '@type': 'Question',
            name: 'Redesign or refresh: how do you decide?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The simple rule: if at least 3 of the 6 symptoms listed above are in the red (slowness + dated design + falling rankings + bugs + broken UX + outdated plugins), go for a full redesign. If a single symptom dominates and the rest works, a targeted refresh (2 to 4 times cheaper). Our free 48-hour audit honestly points you to the most cost-effective solution for you.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you provide follow-up after launch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, it is central to our commitment. 90 days of Search Console monitoring included in all our redesign contracts (daily tracking of rankings, traffic and crawl errors), 30 days of free technical support, and weekly reporting. After that, our WordPress maintenance plan from €79 excl. VAT/month takes over.',
            },
          },
        ],
        dateModified: MODIFIE,
      },
    ],
  },
];
