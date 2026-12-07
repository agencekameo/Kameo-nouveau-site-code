/**
 * Version anglaise de src/content/geo-glossaire.ts (/en/geo-glossary/), mêmes exports. Mêmes ancres (#id) que la
 * page française. Définitions en HTML simple (<a>) ; liens internes vers les pages anglaises, liens vers le blog
 * (en français) signalés « (in French) ».
 */
import { GLOSSAIRE_MAJ as GLOSSAIRE_MAJ_FR } from '@/content/geo-glossaire';
import type { GlossaryGroup } from '@/content/geo-glossaire';

export type { GlossaryGroup, GlossaryTerm } from '@/content/geo-glossaire';

export const GLOSSAIRE_MAJ = GLOSSAIRE_MAJ_FR;

export const GLOSSAIRE: GlossaryGroup[] = [
  {
    id: 'bases',
    title: 'The basics',
    terms: [
      {
        id: 'geo',
        name: 'GEO (Generative Engine Optimization)',
        def: 'The set of techniques that make a business visible in the answers of generative AI tools: ChatGPT, Gemini, Perplexity, Claude or Google’s AI Overviews. The term comes from a <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener">study published in November 2023</a> by researchers at Princeton and IIT Delhi. See our <a href="/en/geo-agency/">GEO agency</a>.',
      },
      {
        id: 'referencement-ia',
        name: 'AI SEO (référencement IA)',
        def: 'The everyday name for GEO in French (<em>référencement IA</em>): getting a business to appear in the answers of artificial intelligence tools, the way search engine optimization does in Google’s results.',
      },
      {
        id: 'seo',
        name: 'SEO (search engine optimization)',
        def: 'Optimizing a website to appear in the results of search engines such as Google or Bing. GEO builds on it: a page that ranks well is more likely to be read, then cited, by AI tools.',
      },
      {
        id: 'aeo',
        name: 'AEO (Answer Engine Optimization)',
        def: 'Optimization for answer engines: providing the direct answer to a question. The term emerged with Google’s featured snippets and voice assistants; the work largely overlaps with GEO.',
      },
      {
        id: 'llmo',
        name: 'LLMO (Large Language Model Optimization)',
        def: 'Another name for GEO, focused on large language models. It is rarely searched for in France.',
      },
      {
        id: 'ia-generative',
        name: 'Generative AI',
        def: 'Artificial intelligence that can produce text, images or code from a prompt. ChatGPT, Gemini, Claude and Perplexity are examples.',
      },
      {
        id: 'llm',
        name: 'LLM (large language model)',
        def: 'An AI model trained on very large amounts of text to understand and produce language. It is the engine behind assistants such as ChatGPT or Claude.',
      },
    ],
  },
  {
    id: 'moteurs',
    title: 'AI tools and search engines',
    terms: [
      {
        id: 'moteur-de-reponse',
        name: 'Answer engine',
        def: 'A tool that answers a question with written text instead of a list of links. Perplexity is the typical example.',
      },
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        def: 'OpenAI’s assistant. For questions about current events or choices, it searches the web and cites its sources. See our guide to <a href="/blog/referencement-chatgpt/">ChatGPT SEO (in French)</a>.',
      },
      {
        id: 'gemini',
        name: 'Gemini',
        def: 'Google’s AI, which relies on Google Search to answer. A well-indexed website and a consistent Google Business Profile matter for it.',
      },
      {
        id: 'perplexity',
        name: 'Perplexity',
        def: 'An answer engine that cites its sources with links in every answer.',
      },
      {
        id: 'claude',
        name: 'Claude',
        def: 'Anthropic’s assistant, which can search the web and then cites its sources.',
      },
      {
        id: 'copilot',
        name: 'Copilot',
        def: 'Microsoft’s assistant, which relies on Bing’s index: being well indexed on Bing matters too.',
      },
      {
        id: 'apercus-ia',
        name: 'AI Overviews',
        def: 'AI-written summaries at the top of Google’s results, available in France since July 22, 2026. They cite nearly 7 sources on average, 6 out of 10 of which are already in the top 10 results (<a href="https://seranking.com/fr/blog/etude-apercus-ia-france/" target="_blank" rel="noopener">SE Ranking, August 2026</a>).',
      },
      {
        id: 'mode-ia',
        name: 'AI Mode',
        def: 'Google’s conversational search mode, launched in France at the same time as AI Overviews. It breaks the question down into several searches run in parallel.',
      },
    ],
  },
  {
    id: 'mesure',
    title: 'Measurement',
    terms: [
      {
        id: 'mention',
        name: 'Mention',
        def: 'Your business name appears in an AI’s answer, without a link to your website.',
      },
      {
        id: 'citation',
        name: 'Citation',
        def: 'The answer links to your website or to a page that talks about you.',
      },
      {
        id: 'recommandation',
        name: 'Recommendation',
        def: 'The AI presents your business as a good choice for the question asked. This is the most valuable outcome.',
      },
      {
        id: 'taux-de-citation',
        name: 'Citation rate (appearance rate)',
        def: 'The share of tracked questions for which your business appears in an AI’s answer. It is tracked over time, AI by AI.',
      },
      {
        id: 'part-de-voix-ia',
        name: 'AI share of voice',
        def: 'Your presence in AI answers compared with that of your competitors, on the same questions.',
      },
      {
        id: 'panel-de-questions',
        name: 'Question panel (prompts)',
        def: 'A fixed list of questions your customers actually ask, put to AI tools regularly to measure your visibility. Kameo tracks 20, 40 or 60, depending on the plan, in its <a href="/en/geo-support/">GEO support plans</a>.',
      },
      {
        id: 'variabilite',
        name: 'Answer variability',
        def: 'An AI almost never gives the same answer twice: according to <a href="https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/" target="_blank" rel="noopener">SparkToro (January 2026)</a>, the same list of brands comes back less than once in 100 times. Hence the value of tracking a trend rather than a rank.',
      },
      {
        id: 'recherche-sans-clic',
        name: 'Zero-click search',
        def: 'A search where the user gets their answer without clicking through to a website, for example thanks to an AI Overview.',
      },
    ],
  },
  {
    id: 'technique',
    title: 'Technical terms',
    terms: [
      {
        id: 'robot-ia',
        name: 'AI crawler',
        def: 'A program that browses websites on behalf of an AI: to train it, or to find sources when a question is asked.',
      },
      {
        id: 'oai-searchbot',
        name: 'OAI-SearchBot',
        def: 'OpenAI’s search crawler: it is what allows a website to appear in ChatGPT’s search answers (<a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">OpenAI documentation</a>).',
      },
      {
        id: 'gptbot',
        name: 'GPTBot',
        def: 'OpenAI’s crawler that collects content to train its models. Blocking it does not remove a website from ChatGPT’s search.',
      },
      {
        id: 'robots-txt',
        name: 'robots.txt',
        def: 'A file at the root of a website that tells crawlers what they may explore. An overly strict robots.txt, or a firewall that blocks AI crawlers, can make a website invisible to them.',
      },
      {
        id: 'llms-txt',
        name: 'llms.txt',
        def: 'A file proposed in 2024 to summarize a website for language models. Google says it does not use it, and an SE Ranking study of about 300,000 domains found no link with citations.',
      },
      {
        id: 'donnees-structurees',
        name: 'Structured data (schema.org)',
        def: 'Invisible markup that describes a page’s content to search engines: business, prices, frequently asked questions. Useful for search engines, it showed no gain in AI citations in an Ahrefs test published in May 2026.',
      },
      {
        id: 'rendu-javascript',
        name: 'JavaScript rendering',
        def: 'Content that only appears after a script runs in the browser. Most AI crawlers don’t run JavaScript: this content stays invisible to them.',
      },
      {
        id: 'fan-out',
        name: 'Fan-out (sub-queries)',
        def: 'An AI breaking a question down into several searches run in parallel. According to <a href="https://www.airops.com/report/influence-of-retrieval-fanout-and-google-serps-in-chatgpt" target="_blank" rel="noopener">AirOps (March 2026)</a>, ChatGPT does this in 89.6% of its searches.',
      },
      {
        id: 'rag',
        name: 'RAG (retrieval-augmented generation)',
        def: 'A technique in which an AI retrieves documents, web pages or internal databases before writing its answer, instead of answering from memory.',
      },
      {
        id: 'date-de-coupure',
        name: 'Knowledge cutoff',
        def: 'The date at which a model’s training data stops. What it “knows” about you without searching the web predates it.',
      },
      {
        id: 'hallucination',
        name: 'Hallucination',
        def: 'False information presented as true by an AI. It is corrected at the source: your website, your listings and the pages that talk about you.',
      },
    ],
  },
  {
    id: 'leviers',
    title: 'The levers',
    terms: [
      {
        id: 'source-tierce',
        name: 'Third-party source',
        def: 'A website that isn’t yours and talks about you: directory, comparison site, media outlet, review platform. AI tools rely heavily on them to recommend a business.',
      },
      {
        id: 'mentions-de-marque',
        name: 'Brand mentions',
        def: 'Appearances of your business name on the web, with or without a link. <a href="https://ahrefs.com/blog/ai-overview-brand-correlation/" target="_blank" rel="noopener">Ahrefs (May 2025)</a> found they are more closely linked to visibility in AI Overviews (0.66 correlation) than links to the website (0.22).',
      },
      {
        id: 'listes-meilleurs',
        name: '“Best of” lists',
        def: 'Comparison pages that rank products or agencies. According to <a href="https://ahrefs.com/blog/best-lists-research/" target="_blank" rel="noopener">Ahrefs (December 2025)</a>, they make up 43.8% of the pages ChatGPT cites when recommending software, products and agencies.',
      },
      {
        id: 'avis-clients',
        name: 'Customer reviews',
        def: 'Review platforms are among the sources AI tools consult to assess a business. Only genuine reviews count: fake reviews are prohibited by the French Consumer Code (Article L121-4).',
      },
      {
        id: 'e-e-a-t',
        name: 'E-E-A-T',
        def: 'Google’s quality criteria: experience, expertise, authoritativeness and trustworthiness. An identified author, cited sources and verifiable information all contribute.',
      },
      {
        id: 'audit-geo',
        name: 'GEO audit',
        def: 'A one-off diagnostic of a business’s visibility in AI tools and of what is holding back its website, with a prioritized action plan. See our <a href="/en/geo-audit/">GEO audit</a>.',
      },
      {
        id: 'accompagnement-geo',
        name: 'GEO support',
        def: 'Monthly tracking of visibility in AI tools, with website fixes and reputation-building actions. See our <a href="/en/geo-support/">GEO support plans</a>.',
      },
    ],
  },
];

export const GLOSSAIRE_TERMS = GLOSSAIRE.flatMap((g) => g.terms);
