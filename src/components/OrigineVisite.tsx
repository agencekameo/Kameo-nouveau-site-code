'use client';

import { useEffect } from 'react';
import { avecOrigine, noterArrivee } from '@/lib/origine-visite';

/*
 * Origine de la visite (src/lib/origine-visite.ts), sur toutes les pages (layout racine) :
 *  - note l'origine à la première page chargée de l'onglet ;
 *  - au clic sur un lien vers Calendly (menu, pied de page, boutons des pages de service, version anglaise),
 *    ajoute à son adresse la page du rendez-vous et l'origine de la visite, juste avant l'ouverture. Sur les
 *    pages qui ouvrent le calendrier dans une fenêtre (CalendlyModal), celle-ci prend la main ensuite, avec
 *    les mêmes informations.
 */
const CALENDLY_LINK = 'a[href^="https://calendly.com/"]';

export default function OrigineVisite() {
  useEffect(() => {
    noterArrivee();
    const avantOuverture = (e: MouseEvent) => {
      const lien = (e.target as Element | null)?.closest?.(CALENDLY_LINK) as HTMLAnchorElement | null;
      if (lien) lien.href = avecOrigine(lien.href);
    };
    // phase de capture : l'adresse est à jour avant tout autre gestionnaire et avant l'ouverture de l'onglet
    document.addEventListener('click', avantOuverture, true);
    document.addEventListener('auxclick', avantOuverture, true);
    return () => {
      document.removeEventListener('click', avantOuverture, true);
      document.removeEventListener('auxclick', avantOuverture, true);
    };
  }, []);
  return null;
}
