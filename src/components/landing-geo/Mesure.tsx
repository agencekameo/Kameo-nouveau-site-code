'use client';

import { useEffect } from 'react';
import { GEO_API, landingContext } from './mesure-shared';

/*
 * Landing /visibilite-ia/ : mesure du parcours, sans cookie ni stockage, ni identifiant (04/12/2026, demande de
 * Benjamin : « mesurer tout le parcours »). Chaque étape part en un petit envoi anonyme vers l'outil GEO de l'agence
 * (GEO → Leads landing) : arrivée sur la page, clic sur un bouton (data-cta), prix vus, et dans Calendly le calendrier
 * affiché, le créneau choisi et le rendez-vous pris. Rien de ce que le visiteur saisit n'est envoyé, ni son adresse IP
 * (non enregistrée), ni l'adresse de la page au-delà de son chemin et de ses paramètres utm_*. Les tests et les
 * e-mails laissés sont comptés par l'outil lui-même.
 */

type Etape = 'vue' | 'clic' | 'prix_vus' | 'calendly_vu' | 'calendly_creneau' | 'calendly_rdv';

const CALENDLY: Record<string, Etape> = {
  'calendly.event_type_viewed': 'calendly_vu',
  'calendly.date_and_time_selected': 'calendly_creneau',
  'calendly.event_scheduled': 'calendly_rdv',
};

export default function Mesure() {
  useEffect(() => {
    const context = landingContext();
    const device = window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop';
    const sent = new Set<string>();
    const send = (event: Etape, label?: string) => {
      const body = JSON.stringify({ event, ...(label ? { label: label.slice(0, 40) } : {}), ...context, device });
      try {
        // Texte brut : envoi « simple », sans requête préalable ; sendBeacon part même si le visiteur quitte la page.
        if (navigator.sendBeacon?.(`${GEO_API}/parcours`, new Blob([body], { type: 'text/plain' }))) return;
        void fetch(`${GEO_API}/parcours`, { method: 'POST', body, keepalive: true, mode: 'no-cors', credentials: 'omit', headers: { 'Content-Type': 'text/plain' } }).catch(() => undefined);
      } catch {
        // Mesure perdue : rien ne doit gêner la page.
      }
    };
    /** Une seule fois par page vue (le calendrier se recharge, la section des prix repasse à l'écran). */
    const once = (event: Etape) => {
      if (sent.has(event)) return;
      sent.add(event);
      send(event);
    };

    once('vue');

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('.vi [data-cta], .vi-sticky [data-cta]');
      const where = el?.dataset.cta;
      if (where) send('clic', where);
    };
    document.addEventListener('click', onClick, true);

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com') return;
      const name = (e.data as { event?: unknown } | null)?.event;
      const etape = typeof name === 'string' ? CALENDLY[name] : undefined;
      if (etape) once(etape);
    };
    window.addEventListener('message', onMessage);

    const prix = document.getElementById('formules');
    let io: IntersectionObserver | null = null;
    if (prix && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          once('prix_vus');
          io?.disconnect();
        },
        // Section plus haute que l'écran sur téléphone : comptée dès que son haut atteint les 60 % supérieurs de l'écran.
        { threshold: 0, rootMargin: '0px 0px -40% 0px' },
      );
      io.observe(prix);
    }

    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('message', onMessage);
      io?.disconnect();
    };
  }, []);

  return null;
}
