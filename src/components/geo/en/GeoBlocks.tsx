import Link from 'next/link';
import Icon from '@/components/Icon';
import {
  GEO_PROMO,
  grilleDecembreActive,
  euros,
  ficheGeo,
  noteEngagementGeo,
  plansGeo,
  prixApresOffre,
  prixDuJour,
  promoGeoActive,
  termsGeo,
  type FaqItem,
  type GeoOffer,
} from '@/content/en/geo';
import { pageInfo } from '@/content/pages';
import { CONTACT, abs } from '@/lib/site';

/* Version anglaise de src/components/geo/GeoBlocks.tsx : mêmes exports, même balisage, textes en anglais. */

/** English typography needs no non-breaking spaces before punctuation: kept for the same exports as the French module. */
export const fr = (s: string) => s;

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
    <path d="M4 12 L12 4 M6 4 H12 V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Hero buttons: free call (Calendly) and anchor to the offers. */
export function GeoHeroActions({ anchor, anchorLabel, cta = 'Free express diagnostic' }: { anchor: string; anchorLabel: string; cta?: string }) {
  return (
    <div className="page-hero__actions">
      <a href={CONTACT.calendly} target="_blank" rel="noopener" className="page-hero__btn">
        {cta}{' '}
        <span className="page-hero__btn-arrow" aria-hidden="true">
          <Arrow />
        </span>
      </a>
      <a href={anchor} className="page-hero__btn page-hero__btn--secondary">
        {anchorLabel}
      </a>
    </div>
  );
}

const EN_DATE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });

/** “Updated on …” under the hero: date of the page (pageInfo), the same as in the structured data. */
export function GeoMaj({ path }: { path: string }) {
  const info = pageInfo(path);
  if (!info) return null;
  return (
    <p className="geo-maj">
      Updated on <time dateTime={info.modified.slice(0, 10)}>{EN_DATE.format(new Date(info.modified))}</time>
      <br />
      Written by <Link href="/en/benjamin-dayan/">Benjamin Dayan</Link>, founder of Kameo
    </p>
  );
}

/** The AI tools tested, under the hero. */
export function GeoEngines({ items }: { items: readonly string[] }) {
  return (
    <ul className="geo-engines" aria-label="AI tools analyzed">
      {items.map((e) => (
        <li key={e}>{e}</li>
      ))}
    </ul>
  );
}

/**
 * Offer card (audit or monthly plan), price excl. VAT; during a limited offer, the offer label and the price for
 * contracts signed from December 1, never struck through (see prixApresOffre).
 */
export function GeoOfferCard({ offer, badge, more }: { offer: GeoOffer; badge?: string; more?: { href: string; label: string } }) {
  const apres = prixApresOffre(offer);
  return (
    <article className={'geo-plan' + (badge ? ' geo-plan--featured' : '')}>
      {badge && (
        <span className="geo-plan__badge">
          <Icon name="star" />
          {badge}
        </span>
      )}
      <div className="geo-plan__head">
        <h3 className="geo-plan__name">{offer.name}</h3>
        <p className="geo-plan__for">{offer.tagline}</p>
        {offer.pourQui && (
          <p className="geo-plan__who">
            <strong>Who it’s for:</strong> {offer.pourQui.charAt(0).toLowerCase() + offer.pourQui.slice(1)}
          </p>
        )}
      </div>
      <div className="geo-plan__pricing">
        {apres !== null && (
          <p className="geo-plan__promo">
            <span className="geo-plan__promo-tag">{GEO_PROMO.nom}</span>
            <span className="geo-plan__after">
              {euros(apres)} from {GEO_PROMO.repriseCourte.replace(' ', ' ')}
            </span>
          </p>
        )}
        <p className="geo-plan__price">
          {euros(prixDuJour(offer))}
          <small>{offer.monthly ? 'excl. VAT / month' : 'excl. VAT'}</small>
        </p>
        <p className="geo-plan__note">{offer.monthly ? noteEngagementGeo() : 'One-time payment, no subscription'}</p>
      </div>
      <ul className="geo-plan__list">
        {offer.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
      <div className="geo-plan__foot">
        <a href={CONTACT.calendly} target="_blank" rel="noopener" className="geo-plan__cta">
          <Icon name="calendar-check" />
          {offer.cta}
        </a>
        {more && (
          <Link href={more.href} className="geo-plan__more">
            {more.label} →
          </Link>
        )}
      </div>
    </article>
  );
}

/** Banner for the current limited offer (Black Friday…) above the plans; nothing outside the offer. */
export function GeoPromoBanner() {
  if (!promoGeoActive()) return null;
  return (
    <p className="geo-promo-banner">
      <span className="geo-promo-banner__tag">{GEO_PROMO.nom}</span>
      <span>
        GEO support from <strong>{euros(prixDuJour(plansGeo()[0]))}&nbsp;excl. VAT/month</strong> for any contract signed by{' '}
        <strong>{GEO_PROMO.finTexte}</strong>.{' '}
        {grilleDecembreActive() ? (
          <>
            The price is guaranteed for your whole commitment, <strong>6&nbsp;months</strong> minimum.
          </>
        ) : (
          <>The price is locked in for your whole commitment.</>
        )}
      </span>
    </p>
  );
}

/** Terms of the monthly plans (commitment, annual discount, guarantee, audit fee deducted). */
export function GeoTerms() {
  return (
    <ul className="geo-terms">
      {termsGeo().map((t, i) => (
        <li key={i}>
          <span className="geo-terms__icon" aria-hidden="true">
            <Icon name={t.icon} />
          </span>
          <span dangerouslySetInnerHTML={{ __html: t.html }} />
        </li>
      ))}
    </ul>
  );
}


/** Kameo’s GEO offer, criterion by criterion (ficheGeo): on /en/geo-agency/, /en/geo-audit/ and /en/geo-support/. */
export function GeoFiche({ ailleurs = false }: { ailleurs?: boolean }) {
  if (!grilleDecembreActive()) return null;
  return (
    <div className="geo-fiche" id="criteres">
      <h3 className="geo-fiche__title">Kameo’s GEO offer, criterion by criterion</h3>
      <p className="geo-fiche__intro">The criteria that let you compare two GEO agencies like for like, with our answers.</p>
      <div className="geo-table-wrap">
        <table className="geo-table geo-table--fiche">
          <caption className="sr-only">
            Kameo’s GEO offer: platforms tracked, measurement frequency, deliverables, prices, commitment, guarantee,
            limits and verifiable examples
          </caption>
          <tbody>
            {ficheGeo(ailleurs).map(([critere, html]) => (
              <tr key={critere}>
                <th scope="row">{critere}</th>
                <td dangerouslySetInnerHTML={{ __html: html }} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
/** Call-to-action banner in the middle of the page. */
export function GeoMidCta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  const external = /^https?:/.test(href);
  const inner = (
    <>
      {label} <Arrow />
    </>
  );
  return (
    <section className="geo-midcta">
      <div className="container">
        <div className="geo-midcta__box">
          <div>
            <h2 className="geo-midcta__title">{title}</h2>
            <p className="geo-midcta__text">{text}</p>
          </div>
          {external ? (
            <a href={href} target="_blank" rel="noopener" className="geo-midcta__btn">
              {inner}
            </a>
          ) : (
            <Link href={href} className="geo-midcta__btn">
              {inner}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/** Final call to action: free call and secondary link. */
export function GeoCta({ title, text, secondary }: { title: string; text: string; secondary: { href: string; label: string } }) {
  return (
    <section className="geo-cta">
      <div className="container">
        <div className="geo-cta__box">
          <div className="geo-cta__wrap">
            <h2 className="geo-cta__title">{title}</h2>
            <p className="geo-cta__text">{text}</p>
            <div className="geo-cta__actions">
              <a href={CONTACT.calendly} target="_blank" rel="noopener" className="geo-cta__btn geo-cta__btn--primary">
                <Icon name="calendar-check" />
                Book my express diagnostic
              </a>
              <Link href={secondary.href} className="geo-cta__btn geo-cta__btn--secondary">
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const Chevron = () => (
  <span className="expertise-faq__chevron" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

/** Visible FAQ; faqSchema() builds a matching FAQPage from the same items. */
export function GeoFaq({ items, title }: { items: FaqItem[]; title: string }) {
  return (
    <section className="expertise-faq" aria-labelledby="faq-title">
      <div className="container">
        <h2 className="expertise-faq__title" id="faq-title">
          {title}
        </h2>
        <div className="expertise-faq__list">
          {items.map((f) => (
            <details className="expertise-faq__item" key={f.q}>
              <summary className="expertise-faq__q">
                {f.q} <Chevron />
              </summary>
              <div className="expertise-faq__a">
                <p dangerouslySetInnerHTML={{ __html: f.a }} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function faqSchema(items: FaqItem[], path: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': abs(path) + '#faq',
    inLanguage: 'en',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
  };
}
