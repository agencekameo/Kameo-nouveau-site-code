import Link from 'next/link';
import { auditsGeo, euros } from '@/content/en/geo';

/*
 * Version anglaise de src/components/geo/GeoPromo.tsx : encart « Is your website readable by AI? » sur les pages web
 * anglaises (WordPress, refonte, e-commerce, sur-mesure), vers l'agence GEO, l'audit et le guide ChatGPT (en français).
 * Styles : main.css (.geo-promo).
 */
type Variant = 'wordpress' | 'refonte' | 'ecommerce' | 'sur-mesure';

const INTRO: Record<Variant, string> = {
  wordpress:
    'A well-built WordPress website is easy to read, for your visitors and for AI crawlers alike. But those crawlers still need access to it, and your pages need to answer your customers’ questions clearly.',
  refonte:
    'A redesign is the best time to make your website readable by AI: pages that answer clearly, consistent information, and access for the crawlers of ChatGPT, Gemini or Perplexity.',
  ecommerce:
    'Your customers also ask AI tools which store to choose. To get cited, your catalog must be readable by their crawlers and your brand present on the websites they consult.',
  'sur-mesure':
    'An app or website rendered in JavaScript can stay invisible to AI crawlers, most of which don’t run JavaScript. Better to check before your competitors take your place.',
};

export default function GeoPromo({ variant }: { variant: Variant }) {
  return (
    <section className="geo-promo" aria-labelledby="geo-promo-title">
      <div className="container">
        <div className="geo-promo__box">
          <div className="geo-promo__body">
            <p className="geo-promo__label">GEO · AI search visibility</p>
            <h2 className="geo-promo__title" id="geo-promo-title">
              Is your website readable by AI?
            </h2>
            <p className="geo-promo__text">
              {INTRO[variant]} Our <Link href="/en/geo-agency/">GEO agency</Link> measures what ChatGPT, Gemini,
              Perplexity and Claude say about you, and fixes what keeps them from citing you.
            </p>
          </div>
          <div className="geo-promo__actions">
            <Link href="/en/geo-audit/" className="geo-promo__btn">
              GEO audit from {euros(auditsGeo()[0].price)} excl. VAT
            </Link>
            <Link href="/blog/referencement-chatgpt/" className="geo-promo__link">
              Read the guide: ChatGPT SEO (in French) →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
