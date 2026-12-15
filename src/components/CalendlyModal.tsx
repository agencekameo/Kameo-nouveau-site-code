'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { langOf } from '@/lib/i18n';
import { onConsent, readConsent, type Consent } from '@/lib/consent';
import { UTM_KEYS, utmRendezVous, type Utm } from '@/lib/origine-visite';
import { CONTACT } from '@/lib/site';
import css from './CalendlyModal.styles';

/*
 * Prise de rendez-vous Calendly dans une fenêtre sur la page, sans quitter le site : landing page Ads
 * (/appel-strategique/) et articles du blog.
 * - Les liens calendly.com de la page (en-tête, boutons, encarts, menu mobile) l'ouvrent au clic.
 *   Ils restent des liens calendly.com : sans JavaScript ils s'ouvrent comme avant, et sur la landing
 *   le déclencheur GTM « Clic - Lien Calendly » (ClicCalendly, sans « Vérifier la validation ») les
 *   compte toujours.
 * - Calendly pèse environ 4 Mo et dépose ses propres traceurs (Segment, Stripe, script Meta…). Avant
 *   le clic, il n'est chargé que pour les visiteurs ayant accepté la mesure d'audience ET la publicité
 *   (politique de confidentialité, § 9.2) : dès que la page est prête sur la landing (preload
 *   « idle »), au survol ou au focus d'un lien de prise de rendez-vous sur les articles (preload
 *   « intent » : la plupart des lecteurs ne réservent pas). Sinon, il est chargé au premier clic, et
 *   la fenêtre s'ouvre aussitôt avec la silhouette du calendrier le temps qu'il s'affiche (2 à 3 s).
 *   Il reste ensuite en place : rouvrir est instantané.
 * - Intégration sans widget.js, avec la même adresse que l'intégration officielle (embed_domain,
 *   embed_type, paramètres utm_* : page du rendez-vous et origine de la visite, src/lib/origine-visite.ts,
 *   complétés par ceux reçus en props ; ils figurent dans le détail de la réservation). À 480 px de
 *   large au plus, Calendly affiche sa mise en page compacte,
 *   sans cadre ni marge, sur fond transparent : la fenêtre a exactement la taille du module, et sa
 *   hauteur suit le message calendly.page_height.
 * - Après la réservation (message calendly.event_scheduled), la page part vers /rdv-confirme/, qui
 *   déclenche la conversion Schedule.
 * - Landing (props autoOpenAfter et notice) : la fenêtre s'ouvre seule, une fois par visite, quand le
 *   visiteur a dépassé les tarifs (bas de la section remonté dans le premier cinquième de l'écran, et
 *   resté là un instant : un défilement rapide qui traverse les offres ne compte pas), sauf s'il l'a
 *   déjà ouverte. Ce n'est pas un clic : GTM (ClicCalendly) ne la compte pas. Microsoft Clarity, chargé
 *   avec l'accord « Mesure d'audience », reçoit l'événement calendly_auto ou calendly_clic : on voit
 *   dans les enregistrements si la fenêtre s'est ouverte seule ou au clic. Sans l'accord cookies
 *   ci-dessus, Calendly n'est pas chargé d'office : la fenêtre montre la silhouette du calendrier et un
 *   bouton « Voir les créneaux disponibles » (politique de confidentialité, § 9.2), comme la popup de
 *   l'accueil. Un message (rendez-vous gratuit) s'affiche en haut de la fenêtre.
 */
const CALENDLY_ORIGIN = 'https://calendly.com';
const CALENDLY_LINK = 'a[href^="https://calendly.com/"]';
const CONFIRM_PATH = '/rdv-confirme/';
const INTENT_EVENTS = ['pointerover', 'focusin', 'touchstart'] as const;
const CALENDAR_HEIGHT = 602; // hauteur du calendrier compact (calendly.page_height)
const SLOW_MS = 9000;
const SEEN_KEY = 'kameo_cal_seen'; // sessionStorage : fenêtre déjà ouverte pendant la visite
/** Ouverture automatique : bas des tarifs au-dessus de cette part de la hauteur de l'écran… */
const AUTO_LINE = 0.2;
/** …pendant ce temps au moins (un défilement rapide qui traverse les offres ne déclenche rien). */
const AUTO_HOLD_MS = 450;

/** Événement dans Microsoft Clarity, s'il est chargé (accord « Mesure d'audience ») ; sinon rien. */
const clarityEvent = (name: string) => window.clarity?.('event', name);


type Props = {
  /** Nom de la fenêtre pour les lecteurs d'écran. */
  label?: string;
  /** Préchargement, avec l'accord cookies : dès que la page est prête, ou au survol d'un lien. */
  preload?: 'idle' | 'intent';
  /** Landing sur téléphone : préchargement quand le haut de cet élément (sélecteur CSS) monte dans les 40 % du haut de
   *  l'écran, plutôt que dès que la page est prête. À défaut : autoOpenAfter. */
  preloadAfter?: string;
  /** Paramètres utm_* par défaut de la page ; l'origine de la visite prime (src/lib/origine-visite.ts). */
  utm?: Utm;
  /** Message affiché en haut de la fenêtre. */
  notice?: ReactNode;
  /** Ouverture automatique, une fois par visite, quand cet élément (sélecteur CSS) est dépassé. */
  autoOpenAfter?: string;
};

const consented = (c: Consent | null) => !!c?.audience && !!c.marketing;

const seenThisVisit = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false; // stockage indisponible : l'ouverture automatique reste possible une fois par page
  }
};
const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* stockage indisponible (navigation privée stricte) */
  }
};

function embedUrl(utm: Utm = {}) {
  const url = new URL(CONTACT.calendly);
  const q = url.searchParams;
  q.set('embed_domain', location.host);
  q.set('embed_type', 'Inline');
  // page du rendez-vous et origine de la visite (src/lib/origine-visite.ts) ; `utm` : valeurs par défaut de la page
  const suivi = utmRendezVous(utm);
  for (const k of UTM_KEYS) if (suivi[k]) q.set(k, suivi[k]!);
  q.set('hide_event_type_details', '1');
  q.set('hide_gdpr_banner', '1');
  q.set('primary_color', 'ED6E63');
  return url.toString();
}

const WEEKDAYS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
/* Pages anglaises (/en/) : mêmes comportements, textes en anglais (le libellé passé en props prime). */
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendlyModal({
  label: labelProp,
  preload = 'idle',
  utm,
  notice,
  autoOpenAfter,
  preloadAfter,
}: Props) {
  const en = langOf(usePathname() || '/') === 'en';
  const label = labelProp ?? (en ? 'Book your strategy call' : 'Réserver votre appel stratégique');
  const [src, setSrc] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  const [height, setHeight] = useState(CALENDAR_HEIGHT);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const utmRef = useRef(utm);

  // Accord « Mesure d'audience » et « Publicité » (à l'arrivée ou pendant la visite) : préchargement
  useEffect(() => {
    const load = () => setSrc((s) => s ?? embedUrl(utmRef.current));

    // Articles : au survol (ou au focus, au toucher) d'un lien de prise de rendez-vous
    if (preload === 'intent') {
      const onIntent = (e: Event) => {
        const link = (e.target as Element | null)?.closest?.(CALENDLY_LINK);
        if (link && !link.closest('.lpcal') && consented(readConsent())) load();
      };
      const opts = { capture: true, passive: true };
      for (const t of INTENT_EVENTS) document.addEventListener(t, onIntent, opts);
      return () => {
        for (const t of INTENT_EVENTS) document.removeEventListener(t, onIntent, opts);
      };
    }

    // Landing sur téléphone : pas dès l'arrivée. Calendly pèse 4 Mo et occupe le téléphone pendant qu'on
    // fait défiler les réalisations (blocages signalés le 04/11/2026) ; il se charge quand le haut de
    // l'élément preloadAfter, à défaut autoOpenAfter (les tarifs, 2 000 px sur téléphone), monte dans les 40 % du
    // haut de l'écran : les réalisations, juste au-dessus, sont alors passées, et l'ouverture automatique encore loin.
    const after = preloadAfter ?? autoOpenAfter;
    const target = after && window.matchMedia('(max-width: 767px)').matches ? document.querySelector(after) : null;
    if (target) {
      let io: IntersectionObserver | null = null;
      const watch = (c: Consent | null) => {
        if (!consented(c) || io) return;
        io = new IntersectionObserver(
          (es) => {
            if (!es[es.length - 1].isIntersecting) return;
            io?.disconnect();
            load();
          },
          { rootMargin: '0px 0px -60% 0px' },
        );
        io.observe(target);
      };
      watch(readConsent());
      const offWatch = onConsent(watch);
      return () => {
        offWatch();
        io?.disconnect();
      };
    }

    // Landing sur ordinateur : dès que la page est prête
    let cancel = () => {};
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(load, { timeout: 3000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(load, 1500);
        cancel = () => window.clearTimeout(id);
      }
    };
    const apply = (c: Consent | null) => {
      if (!consented(c)) return;
      if (document.readyState === 'complete') whenIdle();
      else {
        window.addEventListener('load', whenIdle, { once: true });
        cancel = () => window.removeEventListener('load', whenIdle);
      }
    };
    apply(readConsent());
    const off = onConsent(apply);
    return () => {
      off();
      cancel();
    };
  }, [preload, autoOpenAfter, preloadAfter]);

  // Clic sur un lien calendly.com de la page (hors fenêtre) : ouverture
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.(CALENDLY_LINK) as HTMLAnchorElement | null;
      if (!link || link.closest('.lpcal')) return;
      // preventDefault seulement : le clic doit encore atteindre GTM (ClicCalendly)
      e.preventDefault();
      trigger.current = link;
      setSrc((s) => s ?? embedUrl(utmRef.current));
      setOpen(true);
      clarityEvent('calendly_clic');
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Landing : ouverture automatique, une fois par visite, quand l'élément autoOpenAfter (les tarifs) est
  // dépassé : son bas remonte dans le premier cinquième de l'écran et y reste AUTO_HOLD_MS. La position
  // est remesurée au moment d'ouvrir, pas reprise de l'observateur. Calendly n'est chargé d'office
  // qu'avec l'accord cookies ; sinon le bouton « Voir les créneaux disponibles » le charge.
  useEffect(() => {
    const target = autoOpenAfter ? document.querySelector(autoOpenAfter) : null;
    if (!target || seenThisVisit()) return;
    let timer = 0;
    const passed = () => target.getBoundingClientRect().bottom <= window.innerHeight * AUTO_LINE;
    const io = new IntersectionObserver(
      (entries) => {
        window.clearTimeout(timer);
        // dernier état seulement : un défilement rapide peut en livrer plusieurs d'un coup
        if (entries[entries.length - 1].isIntersecting || !passed()) return;
        timer = window.setTimeout(() => {
          if (!passed() || seenThisVisit()) return;
          io.disconnect();
          trigger.current = null;
          if (consented(readConsent())) setSrc((s) => s ?? embedUrl(utmRef.current));
          setOpen(true);
          clarityEvent('calendly_auto');
        }, AUTO_HOLD_MS);
      },
      { rootMargin: `-${AUTO_LINE * 100}% 0px 0px 0px` },
    );
    io.observe(target);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [autoOpenAfter]);

  // Messages de l'iframe Calendly : affichage, hauteur, réservation confirmée
  useEffect(() => {
    let leaving = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== CALENDLY_ORIGIN || e.source !== frameRef.current?.contentWindow) return;
      const event = e.data?.event;
      if (event === 'calendly.page_height') {
        const h = parseInt(e.data.payload?.height, 10);
        // 2 px, 26 px… pendant le chargement : seule la hauteur du contenu affiché compte
        if (h > 200) {
          setHeight(h);
          setReady(true);
        }
      } else if (event === 'calendly.event_type_viewed') {
        setReady(true);
      } else if (event === 'calendly.event_scheduled' && !leaving) {
        leaving = true;
        window.location.assign(CONFIRM_PATH);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Fenêtre ouverte : page figée, Échap, focus sur « Fermer » puis rendu au bouton cliqué
  useEffect(() => {
    if (!open) return;
    markSeen();
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const before = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    return () => {
      html.style.overflow = before.overflow;
      html.style.paddingRight = before.paddingRight;
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  // Calendly ne s'affiche pas (réseau, bloqueur) : lien de secours dans la fenêtre
  useEffect(() => {
    if (!open || ready || !src) return;
    const t = window.setTimeout(() => setSlow(true), SLOW_MS);
    return () => window.clearTimeout(t);
  }, [open, ready, src]);

  const close = () => setOpen(false);
  // Bouton « Voir les créneaux disponibles » (fenêtre ouverte seule, sans accord cookies)
  const showCalendar = () => {
    setSrc((s) => s ?? embedUrl(utmRef.current));
    closeRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className={'lpcal' + (open ? ' is-open' : '')} aria-hidden={open ? undefined : 'true'} inert={!open}>
        <div className="lpcal__backdrop" onClick={close} />
        <div
          className="lpcal__dialog"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          aria-describedby={notice ? 'lpcal-notice' : undefined}
        >
          <button ref={closeRef} type="button" className="lpcal__close" aria-label={en ? 'Close' : 'Fermer'} onClick={close}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
          <div className="lpcal__panel">
            {notice && (
              <div className="lpcal__notice">
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                  <circle cx="10" cy="10" r="10" fill="#ED6E63" />
                  <path
                    d="M5.8 10.3l2.7 2.7 5.7-5.8"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p id="lpcal-notice">{notice}</p>
              </div>
            )}
            <div className="lpcal__body" style={{ height }}>
              {src && (
                <iframe
                  ref={frameRef}
                  src={src}
                  title={en ? 'Calendly: choose a date for your call' : 'Calendly : choisissez la date de votre appel'}
                  className={'lpcal__frame' + (ready ? ' is-ready' : '')}
                  style={{ height }}
                />
              )}
              <div
                className={'lpcal__skel' + (ready ? ' is-hidden' : src ? ' is-loading' : '')}
                aria-hidden={ready || !src ? 'true' : undefined}
              >
                <p className="lpcal__skel-title">{en ? 'Choose a day' : 'Choisissez un jour'}</p>
                <span className="lpcal__shimmer lpcal__skel-month" />
                <div className="lpcal__skel-week">
                  {(en ? WEEKDAYS_EN : WEEKDAYS).map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <div className="lpcal__skel-grid">
                  {Array.from({ length: 31 }, (_, i) => (
                    <span key={i} className="lpcal__shimmer lpcal__skel-day" />
                  ))}
                </div>
                <span className="lpcal__shimmer lpcal__skel-tz" />
                {slow && (
                  <p className="lpcal__slow">
                    {en ? 'The calendar is taking a while to load. ' : 'Le calendrier tarde à s’afficher. '}
                    <a href={CONTACT.calendly} target="_blank" rel="noopener">
                      {en ? 'Open Calendly in a new tab' : 'Ouvrir Calendly dans un nouvel onglet'}
                    </a>
                  </p>
                )}
              </div>
              {!src && (
                <div className="lpcal__gate">
                  <button type="button" className="lpcal__gate-btn" onClick={showCalendar}>
                    {en ? 'See available time slots' : 'Voir les créneaux disponibles'}
                  </button>
                  <p className="lpcal__gate-note">
                    {en ? 'Calendar provided by Calendly, which sets its own cookies.' : 'Calendrier fourni par Calendly, qui dépose ses propres cookies.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style id="lpcal-styles" dangerouslySetInnerHTML={{ __html: css }} />
    </>
  );
}
