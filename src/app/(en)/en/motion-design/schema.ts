/* Structured data specific to the page (English version of the French page's FAQ schema). */
export const pageSchemas: object[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How much does a motion design video cost in 2026?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The price depends on the format and level of animation. As a guide: teaser/reel of 30s from ~€1,200 excl. VAT, brand film of 60-90s between €3,000 and €6,000 excl. VAT, complete motion branding (intro + outro + social assets) on quote. Every project is precisely scoped during the discovery call to avoid any surprise quotes.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does it take to create a motion video?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '14 to 21 days for a short teaser or reel, 28 to 42 days for a complete brand film (script + storyboard + animation + voice-over + editing). Timelines are committed in the quote, with approval milestones at every stage (storyboard, animatic, V1, final delivery).',
        },
      },
      {
        '@type': 'Question',
        name: 'Which video formats are delivered?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We deliver your video in every format you need for your distribution channels: 16:9 horizontal (YouTube, website, presentations), 9:16 vertical (Instagram Reels, TikTok, Shorts, Stories), 1:1 square (LinkedIn, Facebook feed). Versions with and without subtitles are included for social distribution.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are voice-over and music included?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'For brand films and trailers, yes: professional voice-over casting (French / English / other languages on request), commercially licensed music and custom sound design are included in the quote. For a purely visual teaser, music is optional. All rights are transferred to your brand, with no long-term royalties.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are you a Paris-based motion design agency?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kameo’s address is in Paris, at 6 rue des Pâtures (Paris 16th). Motion design is produced in-house by our designers, with no subcontracting, and we support clients in Paris, across France and internationally, by video call.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can you adapt existing brand guidelines into motion design?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Of course, it’s actually a very common request. If you already have brand guidelines (logo, palette, typeface), our team extends them into motion: a consistent logo animation system, signature transitions, typographic behaviors, motion guidelines. You get motion branding that extends your static identity without betraying it.',
        },
      },
    ],
  },
];
