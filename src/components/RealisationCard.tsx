import Link from 'next/link';
import { prestations, type Realisation } from '@/content/realisations';
import {
  getRealisation as getRealisationEn,
  prestations as prestationsEn,
  technologyLabel,
} from '@/content/en/realisations';
import type { Lang } from '@/lib/i18n';
import { trimWords } from '@/lib/text';

const Arrow = () => (
  <span className="rcard__btn" aria-hidden="true">
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9L9 2M9 2H4M9 2V7" />
    </svg>
  </span>
);

/** Carte projet. `detailed` : version de la grille /realisations/ (prestation, technologies + résumé).
    `lang="en"` : textes anglais (src/content/en/realisations.ts) et lien vers /en/portfolio/<slug>/. */
export default function RealisationCard({ r: data, detailed = false, lang = 'fr' }: { r: Realisation; detailed?: boolean; lang?: Lang }) {
  const en = lang === 'en';
  const r = en ? getRealisationEn(data.slug) ?? data : data;
  return (
    <article className="rcard">
      <Link href={en ? `/en/portfolio/${r.slug}/` : `/realisations/${r.slug}/`} className="rcard__link">
        <div className="rcard__media">
          {r.hero && <img src={r.hero.src} alt={r.title} loading="lazy" width={r.hero.width} height={r.hero.height} />}
        </div>
        <div className="rcard__foot">
          {detailed ? (
            <div className="rcard__head">
              <p className="rcard__title">{r.title}</p>
              {r.service && <p className="rcard__service">{(en ? prestationsEn(r) : prestations(r)).join(', ')}</p>}
              {r.technologies && r.technologies.length > 0 && (
                <p className="rcard__tech">{(en ? r.technologies.map(technologyLabel) : r.technologies).join(' · ')}</p>
              )}
            </div>
          ) : (
            <p className="rcard__title">{r.title}</p>
          )}
          <Arrow />
        </div>
        {detailed && r.description && <p className="rcard__desc">{trimWords(r.description, 18, '…')}</p>}
      </Link>
    </article>
  );
}
