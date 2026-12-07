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
} from '@/content/geo';
import { pageInfo } from '@/content/pages';
import { CONTACT, abs } from '@/lib/site';

/* Blocs communs aux pages GEO (/agence-geo/, /audit-geo/, /accompagnement-geo/). */

/** Typographie française : espace insécable avant ? ! : ; » et après «, pour qu'ils ne passent jamais seuls à la ligne. */
export const fr = (s: string) => s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

const Arrow = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
    <path d="M4 12 L12 4 M6 4 H12 V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Boutons du héros : appel gratuit (Calendly) et ancre vers les offres. */
export function GeoHeroActions({ anchor, anchorLabel, cta = 'Diagnostic express gratuit' }: { anchor: string; anchorLabel: string; cta?: string }) {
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

const FR_DATE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });

/** « Mis à jour le … » sous le héros : date de la page dans src/content/pages.ts, la même que dans les données structurées. */
export function GeoMaj({ path }: { path: string }) {
  const info = pageInfo(path);
  if (!info) return null;
  return (
    <p className="geo-maj">
      Mis à jour le <time dateTime={info.modified.slice(0, 10)}>{FR_DATE.format(new Date(info.modified))}</time>
      <br />
      Rédigé par <Link href="/benjamin-dayan/">Benjamin Dayan</Link>, fondateur de Kameo
    </p>
  );
}

/** Les IA interrogées, sous le héros. */
export function GeoEngines({ items }: { items: readonly string[] }) {
  return (
    <ul className="geo-engines" aria-label="IA analysées">
      {items.map((e) => (
        <li key={e}>{e}</li>
      ))}
    </ul>
  );
}

/**
 * Carte d'une offre (audit ou accompagnement), prix HT ; pendant l'offre en cours, étiquette de l'offre et prix des
 * signatures à partir du 1er décembre, jamais barré (voir prixApresOffre).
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
        <p className="geo-plan__for">{fr(offer.tagline)}</p>
        {offer.pourQui && (
          <p className="geo-plan__who">
            <strong>Pour qui&nbsp;:</strong> {fr(offer.pourQui.charAt(0).toLowerCase() + offer.pourQui.slice(1))}
          </p>
        )}
      </div>
      <div className="geo-plan__pricing">
        {apres !== null && (
          <p className="geo-plan__promo">
            <span className="geo-plan__promo-tag">{GEO_PROMO.nom}</span>
            <span className="geo-plan__after">
              {euros(apres)} à partir du {GEO_PROMO.repriseCourte.replace(' ', '\u00a0')}
            </span>
          </p>
        )}
        <p className="geo-plan__price">
          {euros(prixDuJour(offer))}
          <small>{offer.monthly ? 'HT / mois' : 'HT'}</small>
        </p>
        <p className="geo-plan__note">{offer.monthly ? noteEngagementGeo() : 'Paiement unique, sans abonnement'}</p>
      </div>
      <ul className="geo-plan__list">
        {offer.items.map((it) => (
          <li key={it}>{fr(it)}</li>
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

/** Bandeau de l'offre en cours (Black Friday…) au-dessus des formules ; rien hors offre. */
export function GeoPromoBanner() {
  if (!promoGeoActive()) return null;
  return (
    <p className="geo-promo-banner">
      <span className="geo-promo-banner__tag">{GEO_PROMO.nom}</span>
      <span>
        Accompagnement GEO dès <strong>{euros(prixDuJour(plansGeo()[0]))}&nbsp;HT/mois</strong> pour toute signature jusqu’au{' '}
        <strong>{GEO_PROMO.finTexte}</strong>.{' '}
        {grilleDecembreActive() ? (
          <>
            Le prix est garanti pendant tout votre engagement, <strong>6&nbsp;mois</strong> au minimum.
          </>
        ) : (
          <>Le prix est conservé pendant tout votre engagement.</>
        )}
      </span>
    </p>
  );
}

/** Conditions des accompagnements de la grille en vigueur (engagement, remise à l'année, garantie, audit déduit). */
export function GeoTerms() {
  return (
    <ul className="geo-terms">
      {termsGeo().map((t, i) => (
        <li key={i}>
          <span className="geo-terms__icon" aria-hidden="true">
            <Icon name={t.icon} />
          </span>
          <span dangerouslySetInnerHTML={{ __html: fr(t.html) }} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Plan d'action GEO (02/12/2026, étendu le 07/12/2026) : l'offre de Kameo selon les critères avec lesquels on compare
 * deux agences GEO (ficheGeo). Sur /agence-geo/, puis sur /audit-geo/ et /accompagnement-geo/ (ailleurs).
 * Grille en vigueur seulement.
 */
export function GeoFiche({ ailleurs = false }: { ailleurs?: boolean }) {
  if (!grilleDecembreActive()) return null;
  return (
    <div className="geo-fiche" id="criteres">
      <h3 className="geo-fiche__title">L’offre GEO de Kameo, critère par critère</h3>
      <p className="geo-fiche__intro">Les critères qui permettent de comparer deux agences GEO à l’identique, avec nos réponses.</p>
      <div className="geo-table-wrap">
        <table className="geo-table geo-table--fiche">
          <caption className="sr-only">
            Offre GEO de Kameo&nbsp;: plateformes suivies, fréquence des mesures, livrables, prix, engagement, garantie,
            limites et exemples vérifiables
          </caption>
          <tbody>
            {ficheGeo(ailleurs).map(([critere, html]) => (
              <tr key={critere}>
                <th scope="row">{critere}</th>
                <td dangerouslySetInnerHTML={{ __html: fr(html) }} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Bandeau d'appel au milieu de la page. */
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
            <h2 className="geo-midcta__title">{fr(title)}</h2>
            <p className="geo-midcta__text">{fr(text)}</p>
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

/** Appel final : rendez-vous gratuit et lien secondaire. */
export function GeoCta({ title, text, secondary }: { title: string; text: string; secondary: { href: string; label: string } }) {
  return (
    <section className="geo-cta">
      <div className="container">
        <div className="geo-cta__box">
          <div className="geo-cta__wrap">
            <h2 className="geo-cta__title">{fr(title)}</h2>
            <p className="geo-cta__text">{fr(text)}</p>
            <div className="geo-cta__actions">
              <a href={CONTACT.calendly} target="_blank" rel="noopener" className="geo-cta__btn geo-cta__btn--primary">
                <Icon name="calendar-check" />
                Réserver mon diagnostic express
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

/** FAQ visible ; faqSchema() en tire un FAQPage au mot près. */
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
                {fr(f.q)} <Chevron />
              </summary>
              <div className="expertise-faq__a">
                <p dangerouslySetInnerHTML={{ __html: fr(f.a) }} />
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
    inLanguage: 'fr-FR',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
  };
}
