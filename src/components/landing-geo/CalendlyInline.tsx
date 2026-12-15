'use client';

import { useEffect, useRef, useState } from 'react';
import { onConsent, readConsent, type Consent } from '@/lib/consent';
import { UTM_KEYS, utmRendezVous, type Utm } from '@/lib/origine-visite';
import { CONTACT } from '@/lib/site';

/*
 * Calendly intégré à la page, dans la dernière section de la landing /visibilite-ia/ (demande de Benjamin du 28/11/2026 :
 * « un formulaire Calendly intégré directement à la page »). Même intégration que CalendlyModal (sans widget.js :
 * embed_domain, embed_type, paramètres utm_* : page du rendez-vous et origine de la visite,
 * src/lib/origine-visite.ts, complétés par ceux reçus en props).
 * Calendly pèse environ 4 Mo et dépose ses propres traceurs : il ne se charge de lui-même qu'avec l'accord « Mesure
 * d'audience » ET « Publicité » de notre bandeau (affiché alors sans attente, comme demandé par Benjamin le 28/11/2026 :
 * « qu'on voie directement le calendrier »). Sans cet accord, la section montre la silhouette du calendrier et le bouton
 * « Voir les créneaux » : Calendly se charge quand le visiteur le demande, comme la fenêtre CalendlyModal du
 * bouton fixe (politique de confidentialité, § 9.2).
 * Dans tous les cas, le bandeau cookies de Calendly est masqué (hide_gdpr_banner), comme dans CalendlyModal. Avant le
 * 03/12/2026, il restait affiché sans notre accord et recouvrait tout le calendrier sur téléphone, juste après le refus de
 * notre bandeau : environ 9 visiteurs sur 10 des annonces ChatGPT ne voyaient pas les créneaux (bilan du 03/12/2026,
 * correction validée par Benjamin : « go pour 1 2 3 »).
 * Préchargement, pour être déjà affiché quand le visiteur arrive à la section (« instantané ») : sur ordinateur dès que la
 * page est prête ; sur téléphone 2 s après l'arrivée sur preloadAfter (la 2e section de la page, les avis, depuis le 28/11/2026 ; avant :
 * les formules ; quand leur haut monte dans les 40 % du haut de l'écran) : le calendrier a le temps de se dessiner avant
 * que le visiteur n'arrive à la réservation, et le téléphone n'est pas occupé pendant le haut de page (blocages signalés le
 * 04/11/2026) ; dans tous les cas dès que la section est à 2 écrans.
 * Hauteur : message calendly.page_height. Réservation confirmée (calendly.event_scheduled) : la page part vers
 * /rdv-confirme/, qui déclenche les conversions (Schedule pour Meta, appointment_scheduled pour ChatGPT Ads).
 *
 * Rendu à l'avance (28/11/2026, « l'encart Calendly met trop de temps à charger ») : le navigateur met en pause le rendu
 * d'un cadre d'un autre site tant qu'il est hors de l'écran. Préchargé loin de la section, Calendly avait donc téléchargé sa
 * page mais ne dessinait le calendrier qu'à l'arrivée du visiteur (mesuré dans Edge : 1,8 s sur ordinateur, jusqu'à 4,6 s
 * sur téléphone). Désormais, dès le préchargement et jusqu'à ce que la section approche de l'écran, l'iframe est posée
 * dans l'écran mais invisible (position fixe, opacité nulle, derrière la page, sans clic ni clavier : inert) : Calendly
 * dessine le calendrier pendant que le visiteur lit le reste. À l'approche de la section, l'iframe reprend sa place (sans
 * rechargement : seul son style change) et le calendrier est déjà prêt.
 */
const CALENDLY_ORIGIN = 'https://calendly.com';
const CONFIRM_PATH = '/rdv-confirme/';
const START_HEIGHT = 700;
/** Téléphone : décalage après la fenêtre CalendlyModal, préchargée au même moment. */
const PHONE_DELAY_MS = 2000;


const consented = (c: Consent | null) => !!c?.audience && !!c.marketing;

/** Adresse du calendrier, bandeau cookies de Calendly toujours masqué (voir en tête de fichier). */
function embedUrl(utm: Utm) {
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

export default function CalendlyInline({ utm = {}, preloadAfter }: { utm?: Utm; preloadAfter?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [height, setHeight] = useState(START_HEIGHT);
  /** Rendu à l'avance : iframe dans l'écran mais invisible, tant que la section n'approche pas (voir en tête). */
  const [warming, setWarming] = useState(true);
  const [warmWidth, setWarmWidth] = useState<number | null>(null);
  /** Accord « Mesure d'audience » et « Publicité » de notre bandeau (null avant la lecture, côté navigateur). */
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const utmRef = useRef(utm);

  // Accord du visiteur : lu à l'arrivée, puis suivi (accepter le bandeau plus tard lance le préchargement)
  useEffect(() => {
    setAllowed(consented(readConsent()));
    return onConsent((c) => setAllowed(consented(c)));
  }, []);

  /** Sans notre accord : Calendly ne se charge qu'à la demande du visiteur (bouton de la silhouette). */
  const showNow = () => {
    setWarming(false);
    setSrc((s) => s ?? embedUrl(utmRef.current));
  };

  // Fin du rendu à l'avance : la section approche de l'écran (moins d'un demi-écran), l'iframe reprend sa place
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setWarmWidth(el.clientWidth);
    measure();
    window.addEventListener('resize', measure);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setWarming(false);
      },
      { rootMargin: '0px 0px 50% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Préchargement, seulement avec notre accord (voir en tête de fichier)
  useEffect(() => {
    const el = box.current;
    if (!el || !allowed) return;
    const stops: (() => void)[] = [];
    const stopAll = () => stops.splice(0).forEach((stop) => stop());
    const start = () => {
      stopAll();
      setSrc((s) => s ?? embedUrl(utmRef.current));
    };
    const later = (ms: number) => {
      const id = window.setTimeout(start, ms);
      stops.push(() => window.clearTimeout(id));
    };
    /** then() la première fois que target entre dans la zone (rootMargin), puis plus d'observation. */
    const when = (target: Element, rootMargin: string, then: () => void) => {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          then();
        },
        { rootMargin },
      );
      io.observe(target);
      stops.push(() => io.disconnect());
    };
    when(el, '0px 0px 200% 0px', start); // dans tous les cas : section à 2 écrans
    if (window.matchMedia('(max-width: 767px)').matches) {
      const target = preloadAfter ? document.querySelector(preloadAfter) : null;
      if (target) when(target, '0px 0px -60% 0px', () => later(PHONE_DELAY_MS));
    } else {
      // Ordinateur : dès que la page est prête
      const idle = () => {
        if (typeof window.requestIdleCallback === 'function') {
          const id = window.requestIdleCallback(start, { timeout: 3000 });
          stops.push(() => window.cancelIdleCallback(id));
        } else later(1500);
      };
      if (document.readyState === 'complete') idle();
      else {
        window.addEventListener('load', idle, { once: true });
        stops.push(() => window.removeEventListener('load', idle));
      }
    }
    return stopAll;
  }, [preloadAfter, allowed]);

  // Messages de l'iframe Calendly : hauteur, affichage, réservation confirmée
  useEffect(() => {
    let leaving = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== CALENDLY_ORIGIN || e.source !== frame.current?.contentWindow) return;
      const event = e.data?.event;
      if (event === 'calendly.page_height') {
        const h = parseInt(e.data.payload?.height, 10);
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

  return (
    <div ref={box} className="vi-cal">
      {src && (
        <iframe
          ref={frame}
          src={src}
          title="Calendly : choisissez la date de votre diagnostic"
          className={'vi-cal__frame' + (ready ? ' is-ready' : '') + (warming ? ' is-warming' : '')}
          style={warming && warmWidth ? { height, width: warmWidth } : { height }}
          inert={warming}
          aria-hidden={warming || undefined}
        />
      )}
      {/* Silhouette aussi pendant le rendu à l'avance, même calendrier prêt : la section garde sa hauteur */}
      {(!ready || warming) && (
        <div className="vi-cal__wait">
          {/* Silhouette du calendrier, le temps du chargement */}
          <div className="vi-cal__skel" aria-hidden="true">
            <p className="vi-cal__skel-t">Sélectionnez la date et l’heure</p>
            <div className="vi-cal__skel-grid">
              {Array.from({ length: 35 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <div className="vi-cal__gate">
            {allowed === false && !src ? (
              <button type="button" className="vi-btn vi-cal__show" onClick={showNow} data-cta="calendrier_creneaux">
                <span className="vi-btn__txt">
                  <span className="vi-btn__main">Voir les créneaux</span>
                </span>
                <span className="vi-btn__arrow" aria-hidden="true">
                  <svg className="vi-ico" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                    <path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" />
                  </svg>
                </span>
              </button>
            ) : (
              <p>Chargement du calendrier…</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
