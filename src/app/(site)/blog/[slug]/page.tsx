import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/Breadcrumb';
import CalendlyModal from '@/components/CalendlyModal';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import ArticleToc from '@/components/blog/ArticleToc';
import BlogCard from '@/components/blog/BlogCard';
import BookingFab from '@/components/blog/BookingFab';
import { barometreGeo, barometreSchema } from '@/content/barometre-geo';
import { dateArticleGeo, reperesGeo } from '@/content/geo';
import { frDate, getAllPosts, getPost, type Post } from '@/lib/blog';
import { BENJAMIN_ID, blogPosting, faqFromHtml, themeSchemas, websiteGraph, type Crumb } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import { CONTACT, SOCIAL, abs } from '@/lib/site';
import { buildToc } from '@/lib/toc';
import { slashFinal } from '@/lib/internal-links';
import '@/styles/blog-api.css';
import '@/styles/blog-outil.css';
import '@/styles/blog-rdv.css';

/* Article de blog (single.php) : articles de l'outil de rédaction, du dépôt et publiés par n8n. */

/* Les articles publiés après le build sont générés à leur première visite, puis à chaque
   publication (revalidatePath / revalidateTag) ; 60 s : filet si une source manquait au build. */
export const revalidate = 60;
export async function generateStaticParams() {
  const posts = await getAllPosts();
  // Next exige au moins un paramètre
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: '__aucun-article' }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    path: post.path,
    title: post.seoTitle,
    description: post.description,
    ogType: 'article',
    image: post.image ? abs(post.image.src) : undefined,
    imageAlt: post.image?.alt,
    imageWidth: post.image?.width,
    imageHeight: post.image?.height,
    publishedTime: post.date,
    modifiedTime: dateArticleGeo(post.path, post.modified),
    readingMinutes: post.rankMathMinutes,
    author: post.remote?.author?.name,
    languages: post.remote?.languages,
  });
}

const DAY = 86_400_000;
const FOUNDER = 'Benjamin Dayan';

/* Encadré auteur (signal E-E-A-T, lien vers la page du fondateur), placé en fin d'article. */
const AUTHOR_BOX = `<aside class="article-author"><img src="/images/benjamin.webp" alt="Benjamin Dayan, fondateur de Kameo" width="72" height="72" loading="lazy" class="article-author__img"/><div class="article-author__body"><p class="article-author__name"><a href="/benjamin-dayan/" rel="author">Benjamin Dayan</a></p><p class="article-author__role">Fondateur de Kameo, agence GEO et web au 6 rue des Pâtures à Paris 16e. Il conçoit des sites WordPress sur-mesure et des applications métier depuis 2023.</p><p class="article-author__links"><a href="/benjamin-dayan/">Son parcours</a> <span aria-hidden="true">·</span> <a href="${SOCIAL.founderLinkedin}" target="_blank" rel="noopener me">LinkedIn</a></p></div></aside>`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isFounder = (name?: string | null) => !name || name.trim().toLowerCase() === FOUNDER.toLowerCase();
const plain = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').toLowerCase();

/* Article de l'outil : encadré auteur à partir de son auteur (celui du fondateur s'il s'agit de lui). */
function remoteAuthorBox(post: Post): string {
  const a = post.remote?.author;
  if (!a || isFounder(a.name)) return AUTHOR_BOX;
  const initials = a.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return `<aside class="article-author"><span class="article-author__initials" aria-hidden="true">${esc(initials)}</span><div class="article-author__body"><p class="article-author__name">${esc(a.name)}</p>${a.bio ? `<p class="article-author__role">${esc(a.bio)}</p>` : ''}</div></aside>`;
}

/* Points clés de l'outil, en tête d'article, sauf s'ils figurent déjà dans le corps. */
function takeawaysBox(post: Post): string {
  const items = post.remote?.keyTakeaways ?? [];
  if (!items.length) return '';
  const body = plain(post.html);
  if (items.some((t) => body.includes(plain(t).trim().slice(0, 60)))) return '';
  return `<aside class="article-takeaways"><p class="article-takeaways__title">À retenir</p><ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>`;
}

/* Types schema.org présents dans les données structurées de l'outil (@graph compris). */
function ldTypes(objs: Record<string, unknown>[]): Set<string> {
  const out = new Set<string>();
  const visit = (o: unknown) => {
    if (!o || typeof o !== 'object') return;
    const t = (o as Record<string, unknown>)['@type'];
    for (const v of Array.isArray(t) ? t : [t]) if (typeof v === 'string') out.add(v);
    const g = (o as Record<string, unknown>)['@graph'];
    if (Array.isArray(g)) g.forEach(visit);
  };
  objs.forEach(visit);
  return out;
}

/** Sans les fils d'Ariane de l'outil (BreadcrumbList, au premier niveau ou dans un @graph). */
function withoutBreadcrumbs(o: Record<string, unknown>): Record<string, unknown>[] {
  const isCrumbs = (n: unknown) => {
    const t = n && typeof n === 'object' ? (n as Record<string, unknown>)['@type'] : undefined;
    return (Array.isArray(t) ? t : [t]).includes('BreadcrumbList');
  };
  if (isCrumbs(o)) return [];
  const g = o['@graph'];
  return [Array.isArray(g) ? { ...o, '@graph': g.filter((n) => !isCrumbs(n)) } : o];
}

const ARTICLE_TYPES = ['BlogPosting', 'Article', 'NewsArticle', 'TechArticle'];

/**
 * Auteur des articles de l'outil signés du fondateur : l'outil déclare l'organisation « Kameo », alors que la
 * page affiche « Benjamin Dayan ». Les données structurées le nomment donc lui aussi, par le même @id que les
 * articles du dépôt (nœud Person #benjamin, déjà présent dans la page). Audit SEO du 08/12/2026 : 24 articles
 * de l'outil sur 49 déclaraient Kameo comme auteur.
 */
function withFounderAuthor(o: Record<string, unknown>): Record<string, unknown> {
  const fix = (n: unknown): unknown => {
    if (!n || typeof n !== 'object' || Array.isArray(n)) return n;
    const node = n as Record<string, unknown>;
    const t = node['@type'];
    const isArticle = (Array.isArray(t) ? t : [t]).some((v) => typeof v === 'string' && ARTICLE_TYPES.includes(v));
    const g = node['@graph'];
    return {
      ...node,
      ...(isArticle ? { author: { '@id': BENJAMIN_ID } } : {}),
      ...(Array.isArray(g) ? { '@graph': g.map(fix) } : {}),
    };
  };
  return fix(o) as Record<string, unknown>;
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const remote = post.source === 'outil' ? post.remote : undefined;

  // Repères GEO (<!-- offre-geo -->, grille de Kameo) : remplacés à l'affichage, pas dans le cache
  // des articles, pour suivre seuls l'offre en cours et la grille du 01/12/2026 (voir reperesGeo).
  // Baromètre des prix du GEO (guide des prix) : tableaux remplacés à l'affichage, comme les repères GEO.
  const corps = slashFinal(barometreGeo(reperesGeo(post.html)));
  const modifie = dateArticleGeo(post.path, post.modified);
  const { html, items } = buildToc(corps);
  const updated = new Date(modifie).getTime() - new Date(post.date).getTime() > DAY;
  const crumbs: Crumb[] = [
    { name: 'Accueil', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path: post.path },
  ];
  // Articles recommandés : l'article publié juste après et celui publié juste avant (en boucle), puis ceux de la
  // même catégorie, puis les plus récents. Avant le 03/12/2026, c'étaient toujours les 3 plus récents : les articles
  // plus anciens ne recevaient presque aucun lien interne (audit SEO et GEO du 03/12/2026).
  const all = await getAllPosts();
  const others = all.filter((p) => p.slug !== post.slug);
  const sameCategory = (p: (typeof others)[number]) => !!post.category && p.category === post.category;
  const i = all.findIndex((p) => p.slug === post.slug);
  const voisins = all.length > 2 ? [all[(i + 1) % all.length], all[(i - 1 + all.length) % all.length]] : [];
  const related = [...voisins, ...others.filter(sameCategory), ...others]
    .filter((p, k, liste) => p.slug !== post.slug && liste.findIndex((q) => q.slug === p.slug) === k)
    .slice(0, 3);

  const author = remote?.author;
  const byFounder = isFounder(author?.name);
  const content = remote ? takeawaysBox(post) + html + remoteAuthorBox(post) : html + AUTHOR_BOX;
  const bodyClass = remote
    ? 'article-body article-body--outil'
    : post.source === 'api'
      ? 'article-body article-body--api'
      : 'article-body article-body--repo';

  // Données structurées : celles de l'outil telles quelles (article, FAQ…), complétées par les
  // entités du site (fondateur, organisation, page) et, s'il en manque, par celles du site. Fil d'Ariane :
  // toujours celui du site, identique à celui affiché (« Accueil », adresses avec barre finale) et lié à la
  // page par son @id ; celui de l'outil est écarté (deux fils dont un vide pour Google, 03/11/2026).
  const remoteLd = (remote?.jsonLd ?? []).flatMap(withoutBreadcrumbs).map((o) => (byFounder ? withFounderAuthor(o) : o));
  const types = ldTypes(remoteLd);
  const hasArticle = ['BlogPosting', 'Article', 'NewsArticle', 'TechArticle'].some((t) => types.has(t));
  const faq = remote && types.has('FAQPage') ? null : faqFromHtml(corps, post.path);
  const article = blogPosting({
    path: post.path,
    title: post.title,
    description: post.excerpt,
    image: post.image?.src,
    datePublished: post.date,
    dateModified: modifie,
    wordCount: post.wordCount,
  });

  return (
    <>
      <Breadcrumb items={crumbs} />
      <main id="main">
        <div className="container">
          <Link href="/blog/" className="article-back">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
            Retour au blog{' '}
          </Link>
          {/* Pas d'image à la une en tête d'article (choix de Benjamin, 09/11/2026) : le titre et le texte
              d'abord. L'image reste sur les cartes du blog, en og:image et dans les données structurées. */}
          <header className="article-header">
            <div className="article-header__meta">
              {byFounder ? (
                <Link href="/benjamin-dayan/" className="article-byline" rel="author">
                  <img src="/images/benjamin.webp" alt="" width="28" height="28" loading="lazy" className="article-byline__img" aria-hidden="true" />
                  <span className="article-byline__name">{FOUNDER}</span>
                </Link>
              ) : (
                <span className="article-byline">
                  <span className="article-byline__name">{author!.name}</span>
                </span>
              )}
              <span className="article-header__meta-dot" />
              <span>
                {updated ? (
                  <>
                    Mis à jour le <time dateTime={modifie}>{frDate(modifie)}</time>
                  </>
                ) : (
                  <time dateTime={post.date}>{frDate(post.date)}</time>
                )}
              </span>
              <span className="article-header__meta-dot" />
              <span>{post.readingMinutes} min de lecture</span>
            </div>
            <h1 className="article-header__title">{post.title}</h1>
          </header>
        </div>
        <div className="container">
          <div className="article-layout">
            {/* Le contenu est rendu directement dans .article-body : main.css le cible par
                sélecteurs enfants (.article-body > p, > * + *), un conteneur intermédiaire les casserait. */}
            <article className={bodyClass} id="article-content" dangerouslySetInnerHTML={{ __html: content }} />
            <ArticleToc items={items} />
          </div>
          <div className="article-cta">
            <span className="article-cta__eyebrow">Prendre un rendez-vous</span>
            <h2 className="article-cta__title">
              Vous cherchez l’agence <br />
              qu’il vous faut&nbsp;?
            </h2>
            <p className="article-cta__text">
              Discutons de votre projet lors d’un appel découverte gratuit de 30 minutes. Pas de jargon, pas de pression, juste des
              conseils honnêtes.
            </p>
            <a href={CONTACT.calendly} target="_blank" rel="noopener" className="btn btn--primary">
              Réserver un appel gratuit&nbsp;
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>
        {related.length > 0 && (
          <section className="article-recommended">
            <div className="container">
              <div className="article-recommended__head">
                <h2 className="article-recommended__title">Articles recommandés</h2>
                <Link href="/blog/" className="article-recommended__link">
                  Voir tous les articles <Icon name="arrow-right" />
                </Link>
              </div>
              <div className="article-recommended__grid">
                {related.map((p) => (
                  <BlogCard post={p} key={p.slug} />
                ))}
              </div>
            </div>
          </section>
        )}
        <BookingFab />
      </main>
      {/* Prise de rendez-vous sans quitter l'article : bouton flottant, encadré de fin, encart, en-tête */}
      <CalendlyModal
        label="Prendre rendez-vous avec un expert"
        preload="intent"
        utm={{ utm_source: 'blog', utm_medium: 'article', utm_campaign: post.slug }}
      />
      <JsonLd
        data={[
          ...themeSchemas({
            path: post.path,
            crumbs,
            extra: remote && hasArticle ? [] : [article],
          }),
          ...remoteLd,
          ...(faq ? [faq] : []),
          ...barometreSchema(post.path, modifie),
          websiteGraph({
            path: post.path,
            title: post.seoTitle,
            published: post.date,
            modified: modifie,
            image: post.image
              ? { url: post.image.src, width: post.image.width, height: post.image.height, caption: post.image.alt }
              : undefined,
          }),
        ]}
      />
    </>
  );
}
