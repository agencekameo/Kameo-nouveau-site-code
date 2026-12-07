import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { themeSchemas, websiteGraph } from '@/lib/schema';
import { pageSchemas } from './schema';
import css from '@/styles/pages/dev-silo';

const PATH = '/en/ai-saas-development/';
const TITLE = 'SaaS Agency in Paris: AI SaaS Development, MVP in 2 Months | Kameo';
const DESCRIPTION =
  'SaaS agency in Paris: AI-powered SaaS development with generative AI, Claude and GPT integration, RAG, multi-tenancy, Stripe billing. MVP delivered in 2 months.';
const CRUMBS = [
  { name: 'Home', path: '/en/' },
  { name: 'Custom development', path: '/en/custom-development/' },
  { name: 'AI SaaS development', path: '/en/ai-saas-development/' },
];

export const metadata: Metadata = pageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function AiSaasDevelopmentPage() {
  return (
    <>
      <Breadcrumb items={CRUMBS} lang="en" />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <main id="main">
        <section className="page-hero">
          <div className="container page-hero__inner">
            <span className="page-hero__eyebrow">
              <span className="page-hero__bracket page-hero__bracket--tr" aria-hidden="true" />
              AI SaaS development <span className="page-hero__bracket page-hero__bracket--bl" aria-hidden="true" />
            </span>
            <h1 className="page-hero__title">
              AI-powered SaaS development in Paris: <br />
              <span className="page-hero__title-muted">from idea to MVP delivered in 2 months</span>
            </h1>
            <p className="page-hero__text">
              As a SaaS agency in Paris, Kameo designs and builds your SaaS with generative AI (Claude, GPT): a
              business chatbot, a specialized copilot, an agent that automates a workflow. We design the architecture,
              build the MVP, handle prompt engineering, set up billing and take you to production. Priced quote within
              24 hours.
            </p>
            <div className="expertise-trust" role="group" aria-label="Trust indicators">
              <span className="expertise-trust__item">
                MVP delivered in <strong>2 months</strong>
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                <strong>Claude, GPT, RAG</strong> integration
              </span>
              <span className="expertise-trust__sep" aria-hidden="true">
                ·
              </span>
              <span className="expertise-trust__item">
                Multi-tenant &amp; <strong>Stripe billing</strong>
              </span>
            </div>
            <div className="page-hero__actions">
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="page-hero__btn"
              >
                Book my free brief{' '}
                <span className="page-hero__btn-arrow" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                    <path
                      d="M4 12 L12 4 M6 4 H12 V10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
              <a href="#stack" className="page-hero__btn page-hero__btn--secondary">
                See the AI stack
              </a>
            </div>
          </div>
        </section>
        <section className="ccrea-why">
          <div className="container">
            <header className="ccrea-why__head">
              <span className="ccrea-why__eyebrow">Why Kameo for your AI SaaS</span>
              <h2 className="ccrea-why__title">
                An AI SaaS that holds up under load in production, not just a demo that works in dev
              </h2>
            </header>
            <div className="ccrea-why__grid">
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-brain" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">LLM &amp; prompt engineering expertise</h3>
                <p className="ccrea-why__text">
                  We code with Claude and GPT every day, so we know their strengths and their limits. Rigorous prompt
                  engineering, chain-of-thought, few-shot, guardrails against prompt injection, output validation. No
                  improvisation.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-database" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">RAG on your data</h3>
                <p className="ccrea-why__text">
                  Retrieval-Augmented Generation: your document base (PDFs, Notion, Confluence, SQL database) indexed in
                  a vector store (Pinecone, Weaviate, pgvector), so the AI answers from YOUR data rather than its
                  generic memory.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-tower-broadcast" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Streaming &amp; responsive UX</h3>
                <p className="ccrea-why__text">
                  AI responses are streamed (SSE or WebSocket): users see the text appear in real time, just like on
                  ChatGPT. No spinner turning for 30 seconds, but the modern UX of a real AI SaaS.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-users" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Multi-tenant from sprint 1</h3>
                <p className="ccrea-why__text">
                  Clean isolation between client companies (dedicated schema or PostgreSQL row-level security), custom
                  branding, dedicated subdomain, quotas per plan. It can’t be added after the fact, so we build it in
                  from the start.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-credit-card" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Built-in Stripe billing</h3>
                <p className="ccrea-why__text">
                  Monthly/annual subscriptions, free trials, upgrades/downgrades, automatic invoices, dunning for failed
                  payments, Stripe customer portal to manage cards. Zero manual billing maintenance.
                </p>
              </article>
              <article className="ccrea-why__card">
                <span className="ccrea-why__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-shield-halved" />
                  </svg>
                </span>
                <h3 className="ccrea-why__name">Serious AI security</h3>
                <p className="ccrea-why__text">
                  Protection against prompt injection, jailbreaks and system data exfiltration. PII filtering before
                  anything is sent to the LLMs, a complete audit trail, real-time monitoring of inference costs with
                  budget alerts.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-midcta">
          <div className="container">
            <div className="ccrea-midcta__box">
              <div className="ccrea-midcta__left">
                <h3 className="ccrea-midcta__title">Do you have an AI SaaS idea?</h3>
                <p className="ccrea-midcta__text">
                  In 30 minutes, we work out together what is achievable in an MVP and what should wait for v2.
                </p>
              </div>
              <a
                href="https://calendly.com/contact-agence-kameo/30min"
                target="_blank"
                rel="noopener"
                className="ccrea-midcta__btn"
              >
                Book a brief{' '}
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                  <path
                    d="M4 12 L12 4 M6 4 H12 V10"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="ccrea-stack" id="stack">
          <div className="container">
            <header className="ccrea-stack__head">
              <h2 className="ccrea-stack__title">Our AI &amp; development stack</h2>
              <p className="ccrea-stack__intro">
                A stack proven on several AI SaaS products in production. Each building block is chosen to scale and
                stay maintainable.
              </p>
            </header>
            <div className="ccrea-stack__grid">
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-microchip" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">LLM models</p>
                <ul className="ccrea-stack__card-list">
                  <li>Claude Sonnet 5 / Opus 5</li>
                  <li>GPT-4/5 (fallback)</li>
                  <li>Prompt caching -90%</li>
                  <li>SSE streaming</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-magnifying-glass" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">RAG &amp; Vector DB</p>
                <ul className="ccrea-stack__card-list">
                  <li>pgvector (PostgreSQL)</li>
                  <li>Pinecone, Weaviate</li>
                  <li>OpenAI/Voyage embeddings</li>
                  <li>Optimized chunking</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 640 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-code" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">App stack</p>
                <ul className="ccrea-stack__card-list">
                  <li>Next.js 15 (App Router)</li>
                  <li>tRPC or API routes</li>
                  <li>Prisma + PostgreSQL</li>
                  <li>Vercel AI SDK</li>
                </ul>
              </article>
              <article className="ccrea-stack__card">
                <span className="ccrea-stack__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                    <use href="/icons.svg#i-solid-lock" />
                  </svg>
                </span>
                <p className="ccrea-stack__card-name">Auth &amp; billing</p>
                <ul className="ccrea-stack__card-list">
                  <li>Clerk or Auth.js</li>
                  <li>Stripe Billing</li>
                  <li>Native multi-tenancy</li>
                  <li>Quotas &amp; fair use</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="ccrea-cases">
          <div className="container">
            <header className="ccrea-cases__head">
              <h2 className="ccrea-cases__title">3 types of AI SaaS we build</h2>
            </header>
            <div className="ccrea-cases__grid">
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">B2B</span>
                <h3 className="ccrea-cases__name">Business chatbot / augmented support</h3>
                <p className="ccrea-cases__text">
                  An AI assistant that answers your customers’ questions based on your internal knowledge base. Cuts
                  support ticket volume by 40%, available 24/7, with human escalation when needed. Ideal for B2B SaaS,
                  e-commerce, banking.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Productivity</span>
                <h3 className="ccrea-cases__name">Specialized business copilot</h3>
                <p className="ccrea-cases__text">
                  A copilot for a specific profession: legal (contract drafting), real estate (listing copywriting), HR
                  (résumé screening), accounting (categorization), sales (email drafting). Boosts productivity 3-5x on
                  repetitive, high-value tasks.
                </p>
              </article>
              <article className="ccrea-cases__card">
                <span className="ccrea-cases__tag">Agents</span>
                <h3 className="ccrea-cases__name">Autonomous agent (workflow automation)</h3>
                <p className="ccrea-cases__text">
                  An agent that runs a complete workflow: web research, reading PDFs, calling business APIs,
                  summarizing. Examples: automated competitive monitoring, inbound lead qualification, weekly report
                  generation. The future of business SaaS.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="expertise-faq" aria-labelledby="faq-title">
          <div className="container">
            <h2 className="expertise-faq__title" id="faq-title">
              Your questions about AI SaaS development
            </h2>
            <div className="expertise-faq__list">
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  What budget for an AI-powered SaaS MVP?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    An initial scope starts at <strong>€8,000 excl. VAT</strong>. A complete MVP (multi-tenant auth,
                    prompt engineering, streaming, Stripe billing, admin dashboard) comes to around €22,000 excl. VAT,
                    rising to €40,000-60,000 excl. VAT for a product with RAG on the client’s document base, agents,
                    advanced guardrails and business connectors. AI inference costs (Anthropic, OpenAI) are separate,
                    usually €100-500/month at launch, to be reflected in your pricing.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Which AI model should you choose: Claude, GPT, Gemini, Llama?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    It depends on your use case. <strong>Claude</strong> (Sonnet 5, Opus 5): best for reasoning, long
                    document analysis, code generation, B2B customer service. <strong>GPT-4/5</strong>: highly
                    versatile, rich tooling ecosystem. <strong>Gemini</strong>: good value for money, native Google
                    integration. <strong>Llama / Mistral</strong>: when you want to host the model yourself
                    (sovereignty). We recommend based on the use case and the inference budget.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How do you keep AI API costs under control as you grow?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Several levers: Anthropic <strong>prompt caching</strong> (up to 90% reduction on repeated tokens),{' '}
                    <strong>model choice</strong> per task (Haiku for simple tasks, Sonnet for complex ones, Opus only
                    when needed), <strong>per-user quotas</strong> based on the pricing plan, <strong>batching</strong>{' '}
                    of non-real-time requests, <strong>fallback</strong> to a cheaper model when a quota is exceeded.
                    Our real-time monitoring flags any drift.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  How do you handle the confidentiality of data sent to AI models?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    On several levels. <strong>Cloud APIs</strong> (Anthropic, OpenAI): their terms guarantee that your
                    API data is not used to train their models (DPAs available).{' '}
                    <strong>PII filtering</strong> before sending (automatic anonymization of names, emails, numbers).{' '}
                    <strong>EU hosting</strong> (Anthropic on AWS Europe, OpenAI on Azure Europe). For full
                    sovereignty, <strong>self-hosting</strong> of Llama 3, Mistral or Qwen on your own servers.
                  </p>
                </div>
              </details>
              <details className="expertise-faq__item">
                <summary className="expertise-faq__q">
                  Does the SaaS support multi-tenancy (several client companies)?{' '}
                  <span className="expertise-faq__chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </summary>
                <div className="expertise-faq__a">
                  <p>
                    Yes, it is a cornerstone of any serious SaaS, so we build it from sprint 1. Each client company has
                    its own logical isolation in the database (dedicated schema or PostgreSQL{' '}
                    <em>row-level security</em>), its own users and permissions, its custom branding (logo, colors,
                    dedicated subdomain) and its usage quota. Stripe billing is multi-tenant too: each client account
                    has its own subscription, invoices and saved card.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
        <section className="creation-cta">
          <div className="creation-cta__container">
            <div className="creation-cta__box">
              <div className="creation-cta__wrap">
                <h2 className="creation-cta__title">Let’s talk about your AI SaaS</h2>
                <p className="creation-cta__text">
                  A 30-minute discovery brief: we scope your idea, price the MVP and identify the right models. Quote
                  within 24 hours.
                </p>
                <div className="creation-cta__actions">
                  <a
                    href="https://calendly.com/contact-agence-kameo/30min"
                    target="_blank"
                    rel="noopener"
                    className="creation-cta__btn creation-cta__btn--primary"
                  >
                    <svg className="icon" viewBox="0 0 448 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-calendar-check" />
                    </svg>
                    Book my discovery brief{' '}
                  </a>
                  <Link href="/en/portfolio/" className="creation-cta__btn creation-cta__btn--secondary">
                    <svg className="icon" viewBox="0 0 576 512" aria-hidden="true" focusable="false">
                      <use href="/icons.svg#i-solid-eye" />
                    </svg>
                    See our work{' '}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <JsonLd
        data={[
          ...themeSchemas({ path: PATH, crumbs: CRUMBS, serviceSlug: 'creation-saas-ia', lang: 'en' }),
          ...pageSchemas,
          websiteGraph({ path: PATH, title: TITLE }),
        ]}
      />
    </>
  );
}
