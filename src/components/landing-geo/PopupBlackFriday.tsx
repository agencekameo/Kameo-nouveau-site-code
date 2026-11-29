'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { onConsent, readConsent } from '@/lib/consent';

/*
 * Landing /visibilite-ia/ : fenêtre Black Friday à l'arrivée (29/11/2026, demande de Benjamin) : « −30 % » sur les
 * accompagnements, le prix de départ et un compte à rebours jusqu'à la fin de l'offre (PROMO_LANDING.fin de geo.ts).
 * - Seulement pendant l'offre : rien après l'échéance, même pour une page servie depuis le cache.
 * - Jamais en même temps que le bandeau cookies : elle s'ouvre 1,2 s après l'arrivée si le choix est déjà fait, sinon
 *   1,2 s après le choix. Le bandeau resterait de toute façon au-dessus (z-index 10000, consent.css).
 * - Une fois par onglet (sessionStorage, protégé : sans stockage, elle s'ouvre quand même) : fermée par la croix,
 *   « Non merci », Échap, un clic à côté, ou le bouton qui mène aux formules (data-cta : événement Clarity).
 * - Accessible : rôle dialog, focus gardé dedans puis rendu à la fermeture, page figée dessous (html.vi-noscroll).
 * - Compte à rebours à la minute, comme le bandeau du haut (secondes retirées le 28/11/2026), vers une cible fixe.
 * À retirer avec le reste du Black Friday après le 30/11/2026.
 */
const KEY = 'vi-bf-popup';
const DELAY_MS = 1200;
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const nb = ' ';
const d2 = (n: number) => String(n).padStart(2, '0');
const pl = (n: number, mot: string) => `${n}${nb}${mot}${n > 1 ? 's' : ''}`;

type Props = {
  /** Fin de l'offre (PROMO_LANDING.fin). */
  fin: string;
  /** Remise en pourcentage (30). */
  remise: number;
  /** Prix de la première formule pendant l'offre, et après (déjà mis en forme). */
  prix: string;
  prixNormal: string;
  /** « lundi soir (30 novembre) » (PROMO_LANDING.finTexte). */
  finTexte: string;
};

export default function PopupBlackFriday({ fin, remise, prix, prixNormal, finTexte }: Props) {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const end = Date.parse(fin);

  // Ouverture : pendant l'offre, une fois par onglet, après le choix des cookies
  useEffect(() => {
    if (!(Date.now() < end)) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* stockage indisponible : la fenêtre s'ouvre quand même */
    }
    let timer = 0;
    let off: (() => void) | undefined;
    const show = () => {
      timer = window.setTimeout(() => {
        if (Date.now() < end) {
          setNow(Date.now());
          setOpen(true);
        }
      }, DELAY_MS);
    };
    if (readConsent()) show();
    else
      off = onConsent(() => {
        off?.();
        off = undefined;
        show();
      });
    return () => {
      window.clearTimeout(timer);
      off?.();
    };
  }, [end]);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* rien à garder */
    }
  }, []);

  // Pendant l'ouverture : focus, Échap, Tab gardé dans la fenêtre, page figée, compte à rebours à chaque minute pleine
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.classList.add('vi-noscroll');
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !box.current) return;
      const items = [...box.current.querySelectorAll<HTMLElement>('a[href], button')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === box.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    let timer = 0;
    const tick = () => {
      const t = Date.now();
      if (t >= end) {
        close();
        return;
      }
      setNow(t);
      timer = window.setTimeout(tick, MIN - (t % MIN) + 50);
    };
    timer = window.setTimeout(tick, MIN - (Date.now() % MIN) + 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
      root.classList.remove('vi-noscroll');
      before?.focus?.({ preventScroll: true });
    };
  }, [open, end, close]);

  // Bouton vers les formules : fermer d'abord (la page n'est plus figée), puis descendre aux formules
  const toPlans = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    close();
    window.setTimeout(() => {
      const target = document.getElementById('formules');
      if (!target) return;
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      history.replaceState(history.state, '', '#formules');
    }, 0);
  };

  if (!open) return null;
  const left = Math.max(0, end - now);
  const j = Math.floor(left / DAY);
  const h = Math.floor((left % DAY) / HOUR);
  const m = Math.floor((left % HOUR) / MIN);
  // Dernière heure : jamais « 0 minute » annoncé
  const mn = j || h ? m : Math.max(m, 1);
  const label = `Fin de l’offre dans ${j ? `${pl(j, 'jour')}, ` : ''}${pl(h, 'heure')} et ${pl(mn, 'minute')}`;

  return (
    <div
      className="vi-pop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div ref={box} className="vi-pop__box" role="dialog" aria-modal="true" aria-labelledby="vi-pop-t" aria-describedby="vi-pop-d" tabIndex={-1}>
        <button type="button" className="vi-pop__close" onClick={close} aria-label="Fermer">
          <svg className="vi-ico" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
          </svg>
        </button>
        <span className="vi-chip-promo">Black Friday</span>
        <h2 className="vi-pop__t" id="vi-pop-t">
          <span className="vi-pop__pct vi-gt">{`−${remise}${nb}%`}</span>
          <span className="vi-pop__sur">sur nos accompagnements GEO</span>
        </h2>
        <p className="vi-pop__d" id="vi-pop-d">
          Dès <strong>{`${prix}${nb}HT/mois`}</strong> au lieu de {prixNormal}, pour tout diagnostic réservé d’ici{' '}
          {finTexte.replace(/(\d) /g, `$1${nb}`)}. Ce prix
          reste le vôtre pendant tout l’engagement.
        </p>
        <div className="vi-pop__count" role="timer" aria-label={label}>
          <span className="vi-pop__lbl" aria-hidden="true">
            Fin de l’offre dans
          </span>
          <span className="vi-pop__cells" aria-hidden="true">
            {j > 0 && (
              <span>
                <b>{j}</b>
                <i>{j > 1 ? 'jours' : 'jour'}</i>
              </span>
            )}
            <span>
              <b>{d2(h)}</b>
              <i>h</i>
            </span>
            <span>
              <b>{d2(m)}</b>
              <i>min</i>
            </span>
          </span>
        </div>
        <a className="vi-btn vi-btn--lg vi-btn--white vi-pop__cta" href="#formules" data-cta="popup-black-friday" onClick={toPlans}>
          <span className="vi-btn__txt">
            <span className="vi-btn__main">Voir les prix Black Friday</span>
          </span>
          <span className="vi-btn__arrow" aria-hidden="true">
            <svg className="vi-ico" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" />
            </svg>
          </span>
        </a>
        <button type="button" className="vi-pop__no" onClick={close}>
          Non merci
        </button>
      </div>
    </div>
  );
}
