'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { langOf } from '@/lib/i18n';
import { onConsentOpen, readConsent, saveConsent } from '@/lib/consent';

/*
 * Bandeau de consentement aux cookies, présent sur toutes les pages. Affiché tant qu'aucun
 * choix n'a été fait (ou après 6 mois), rouvert par le lien « Gestion des cookies ».
 * « Accepter » et « Refuser » ont le même poids visuel, comme l'exige la CNIL : le bandeau
 * incite seulement par son ton (demande signée du fondateur, utilité des mesures expliquée).
 * Ordre des boutons (choix de Benjamin du 05/11/2026) : « Refuser » à gauche, « Accepter » à
 * droite. Texte court (05/11/2026) : finalités et possibilité de changer d'avis, le détail est
 * derrière « En savoir plus ».
 * Reciblage (accord de Benjamin du 27/11/2026) : la case « Publicité » annonce aussi l'affichage de
 * nos annonces sur Facebook et Instagram aux visiteurs du site ; un accord donné pour « mesurer »
 * ne vaut pas pour « cibler ». La question a été reposée à tous (version 2, src/lib/consent.ts).
 * ChatGPT Ads (demande de Benjamin du 27/11/2026) : la case « Publicité » nomme aussi la mesure de
 * nos campagnes ChatGPT (pixel OpenAI, mesure seulement) ; question reposée à tous (version 3).
 */
export default function CookieBanner() {
  // Pages anglaises (/en/) : même bandeau, mêmes choix, textes en anglais
  const en = langOf(usePathname() || '/') === 'en';
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [audience, setAudience] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (!c) setOpen(true);
    return onConsentOpen(() => {
      const cur = readConsent();
      setAudience(!!cur?.audience);
      setMarketing(!!cur?.marketing);
      setDetails(true);
      setOpen(true);
    });
  }, []);

  if (!open) return null;
  const choose = (a: boolean, m: boolean) => {
    setOpen(false);
    saveConsent({ audience: a, marketing: m });
  };

  return (
    <div className="ckb" role="dialog" aria-modal="false" aria-labelledby="ckb-title" aria-describedby="ckb-text">
      <p className="ckb__title" id="ckb-title">
        {en ? 'Help us improve the site' : 'Aidez-nous à améliorer le site'}
      </p>
      <p className="ckb__sign">{en ? 'Benjamin, founder of Kameo' : 'Benjamin, fondateur de Kameo'}</p>
      <p className="ckb__text" id="ckb-text">
        {en
          ? 'With your consent, we measure site traffic and the effectiveness of our ads, and we may show you our ads on Facebook and Instagram. You can change your mind at any time.'
          : 'Avec votre accord, nous mesurons l’audience du site et l’efficacité de nos publicités, et nous pouvons vous montrer nos annonces sur Facebook et Instagram. Vous pouvez changer d’avis à tout moment.'}{' '}
        <a href={en ? '/en/privacy-policy/#section-9' : '/politique-de-confidentialite/#section-9'}>{en ? 'Learn more' : 'En savoir plus'}</a>
      </p>
      {details && (
        <div className="ckb__details">
          <label className="ckb__opt">
            <span>
              <strong>{en ? 'Audience measurement' : 'Mesure d’audience'}</strong>
              <span>
                {en
                  ? 'Page views, clicks and journeys on the site (Google Analytics, taap.it); heatmaps and session replays on landing pages (Microsoft Clarity).'
                  : 'Pages vues, clics et parcours sur le site (Google Analytics, taap.it) ; cartes de chaleur et relecture des visites des landing pages (Microsoft Clarity).'}
              </span>
            </span>
            <input type="checkbox" role="switch" checked={audience} onChange={(e) => setAudience(e.target.checked)} />
          </label>
          <label className="ckb__opt">
            <span>
              <strong>{en ? 'Advertising' : 'Publicité'}</strong>
              <span>
                {en
                  ? 'Measurement of our Meta and ChatGPT campaigns, and display of our ads on Facebook and Instagram to people who have visited the site.'
                  : 'Mesure de nos campagnes Meta et ChatGPT, et affichage de nos annonces sur Facebook et Instagram aux personnes qui ont visité le site.'}
              </span>
            </span>
            <input type="checkbox" role="switch" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
          </label>
        </div>
      )}
      <div className="ckb__actions">
        <button type="button" className="ckb__btn" onClick={() => choose(false, false)}>
          {en ? (details ? 'Decline all' : 'Decline') : details ? 'Tout refuser' : 'Refuser'}
        </button>
        {details ? (
          <button type="button" className="ckb__btn" onClick={() => choose(audience, marketing)}>
            {en ? 'Save' : 'Enregistrer'}
          </button>
        ) : (
          <button type="button" className="ckb__link" onClick={() => setDetails(true)}>
            {en ? 'Customize' : 'Personnaliser'}
          </button>
        )}
        <button type="button" className="ckb__btn" onClick={() => choose(true, true)}>
          {en ? (details ? 'Accept all' : 'Accept') : details ? 'Tout accepter' : 'Accepter'}
        </button>
      </div>
    </div>
  );
}
