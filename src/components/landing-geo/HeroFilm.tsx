'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '@/lib/site';

/*
 * Landing /visibilite-ia/ : le film (demande de Louison du 28/11/2026), juste au-dessus de la réservation depuis le 29/11/2026
 * (demande de Benjamin ; avant : sous les logos clients du haut de page).
 * Version 3 du 28/11/2026 (après relecture marketing) : 37 s muettes, jouées UNE fois, la douleur d'abord.
 *   1. « ChatGPT recommande vos concurrents. Pas vous. » : la question, la réponse sans vous, le téléphone d'un concurrent
 *      moins bien noté qui sonne, le vôtre reste noir.
 *   2. « Vos clients ne cherchent plus seulement sur Google » : 33 millions de Français utilisent l'IA chaque mois (Arcom).
 *   3. « Aucune des 4 IA ne vous cite » : le tableau de suivi, une croix partout (ce que montre le diagnostic gratuit).
 *   4. « Avec Kameo, l'IA vous recommande » : site corrigé, sources reliées, le tableau passe au vert, vous passez 1er.
 *   5. « Résultat : c'est vous qu'on appelle », puis la fiche de fin : « Devenez 1er sur ChatGPT », « On teste votre
 *      entreprise sur les 4 IA, gratuitement. » et, posé par cette page sur la bande laissée vide, le vrai bouton
 *      « Prendre rendez-vous » depuis le 29/11/2026 (lien Calendly comme les autres boutons, data-cta « film-fin »).
 * Un film par version de la page (plombier, auto-école, école) : mêmes images, les mots de la cible.
 * Animation codée avec le moteur Keyframes (Remotion), hors de ce dépôt : Documents/Keyframes/full-visual-v2-0.2.2/
 * engine/full-visual/src/kameo (BRIEF.md ; version 2 gardée dans full-visual-v2-0.2.2/kameo-v2-backup). Deux rendus de
 * même durée : ordinateur 2:1, téléphone et tablette 4:5 (recomposé, pas recadré). Fichiers dans
 * public/videos/visibilite-ia/v3/ : <version>-<rendu>.mp4, -debut.webp (première image), -fin.webp (dernière).
 * - Le film suit la taille de la fenêtre (et, en plein écran, son orientation) : on passe d'un rendu à l'autre au même
 *   instant du film. L'image est mise à l'échelle dans son cadre, jamais recadrée.
 * - Boutons lecture/pause et plein écran. Une pause demandée reste en place : le film ne repart pas tout seul en revenant
 *   à l'écran. À la fin, il reste sur sa fiche de fin (et son bouton) ; le bouton lecture le relance du début.
 * - Sans JavaScript et tant que la vidéo n'est pas prête : la première image (identique à la première image du film).
 * - « Réduire les animations » : pas de lecture automatique, l'image de fin et son bouton de réservation, choisie par
 *   <picture> ; le bouton lecture lance le film à la demande.
 * - La vidéo ne se télécharge qu'après le chargement de la page, quand le film approche de l'écran, et ne joue que
 *   visible à l'écran.
 * Pour les lecteurs d'écran, le film est décrit par un texte masqué.
 */
const DIR = '/videos/visibilite-ia/v3';
const PHONE = '(max-width: 1023px)';
const REDUCE = '(prefers-reduced-motion: reduce)';
/** La fiche de fin est en place (secondes) : le bouton de réservation arrive par-dessus. Image 2110 à 60 i/s du film. */
const END_AT = 35.2;

export type FilmVersion = 'general' | 'auto-ecole' | 'ecole';
type Kind = 'mobile' | 'ordinateur';
/** iPhone : pas de plein écran pour un bloc, seulement pour la vidéo (lecteur du système). */
type IosVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);
const PLAY = 'M8 5.6v12.8a1 1 0 0 0 1.5.86l10.2-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6z';
const PAUSE = 'M7 5h3.2v14H7zM13.8 5H17v14h-3.2z';
const FULL = 'M4 4h6v2.4H6.4V10H4zM14 4h6v6h-2.4V6.4H14zM4 14h2.4v3.6H10V20H4zM17.6 14H20v6h-6v-2.4h3.6z';
const EXIT = 'M7.6 4H10v6H4V7.6h3.6zM14 4h2.4v3.6H20V10h-6zM4 14h6v6H7.6v-3.6H4zM14 14h6v2.4h-3.6V20H14z';

export default function HeroFilm({ version = 'general' }: { version?: FilmVersion }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<IosVideo>(null);
  /** La pause demandée par le visiteur (ou la fin du film) : le film ne repart pas tout seul. */
  const userPaused = useRef(false);
  /** Instant du film à reprendre après un changement de rendu (secondes, 0 : rien à reprendre). */
  const resumeAt = useRef(0);
  const kindRef = useRef<Kind>('ordinateur');
  const [kind, setKind] = useState<Kind>('ordinateur');
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [full, setFull] = useState(false);
  const [canFull, setCanFull] = useState(false);
  const src = armed ? `${DIR}/${version}-${kind}.mp4` : null;
  const still = (k: Kind, at: 'debut' | 'fin') => `${DIR}/${version}-${k}-${at}.webp`;
  // le bouton de réservation : sur la fiche de fin du film, ou sur l'image de fin (« réduire les animations »)
  const endShown = atEnd || (reduced && !src);

  // Quel rendu : celui de la taille de la fenêtre ; en plein écran, celui de l'orientation de l'écran.
  useEffect(() => {
    const update = () => {
      const isFull = !!box.current && document.fullscreenElement === box.current;
      setFull(isFull);
      const k: Kind = isFull
        ? window.innerWidth >= window.innerHeight
          ? 'ordinateur'
          : 'mobile'
        : window.matchMedia(PHONE).matches
          ? 'mobile'
          : 'ordinateur';
      if (k === kindRef.current) return;
      kindRef.current = k;
      resumeAt.current = video.current?.currentTime ?? 0;
      setShown(false);
      setKind(k);
    };
    update();
    setCanFull(!!document.fullscreenEnabled || 'webkitEnterFullscreen' in HTMLVideoElement.prototype);
    window.addEventListener('resize', update);
    document.addEventListener('fullscreenchange', update);
    return () => {
      window.removeEventListener('resize', update);
      document.removeEventListener('fullscreenchange', update);
    };
  }, []);

  // Téléchargement : après le chargement de la page, quand le film est à moins d'un écran
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia(REDUCE).matches) {
      setReduced(true);
      return;
    }
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          setArmed(true);
        },
        { rootMargin: '0px 0px 100% 0px' },
      );
      io.observe(el);
    };
    if (document.readyState === 'complete') watch();
    else window.addEventListener('load', watch, { once: true });
    return () => {
      window.removeEventListener('load', watch);
      io?.disconnect();
    };
  }, []);

  // Lecture seulement à l'écran, et jamais contre une pause demandée (ni après la fin)
  useEffect(() => {
    const v = video.current;
    if (!src || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!userPaused.current) v.play().catch(() => {});
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  const play = () => {
    userPaused.current = false;
    if (video.current) video.current.play().catch(() => {}); // à la fin, play() repart du début
    else setArmed(true); // « réduire les animations » : le film se charge à la demande
  };
  const toggle = () => {
    const v = video.current;
    if (v && !v.paused) {
      userPaused.current = true;
      v.pause();
    } else play();
  };
  const fullscreen = () => {
    const el = box.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (document.fullscreenEnabled) el.requestFullscreen().catch(() => {});
    else video.current?.webkitEnterFullscreen?.();
    if (!video.current?.ended) play();
  };

  return (
    <div ref={box} className="vi-film__box" data-kind={kind}>
      <picture>
        <source media={`${REDUCE} and ${PHONE}`} srcSet={still('mobile', 'fin')} width={1080} height={1350} />
        <source media={REDUCE} srcSet={still('ordinateur', 'fin')} width={1920} height={960} />
        <source media={PHONE} srcSet={still('mobile', 'debut')} width={1080} height={1350} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={still('ordinateur', 'debut')} width={1920} height={960} alt="" loading="lazy" decoding="async" />
      </picture>
      {src && (
        <video
          ref={video}
          className={'vi-film__video' + (shown ? ' is-shown' : '')}
          src={src}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedMetadata={(e) => {
            if (resumeAt.current > 0) e.currentTarget.currentTime = resumeAt.current;
          }}
          onLoadedData={() => {
            if (resumeAt.current === 0) setShown(true);
          }}
          onSeeked={() => {
            resumeAt.current = 0;
            setShown(true);
          }}
          onPlaying={() => setShown(true)}
          onPlay={() => {
            setPlaying(true);
            setDone(false);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setAtEnd(e.currentTarget.currentTime >= END_AT)}
          onEnded={() => {
            userPaused.current = true;
            setDone(true);
            setAtEnd(true);
          }}
        />
      )}
      {/* Calque aux proportions de l'image du film (même en plein écran, où l'image est centrée) : le bouton de
          réservation y est posé sur la bande que la fiche de fin laisse vide (END_BUTTON de EndCard.tsx). */}
      <div className="vi-film__layer">
        <div className={'vi-film__end' + (endShown ? ' is-shown' : '')}>
          <a
            className="vi-btn vi-btn--white"
            href={CONTACT.calendly}
            data-cta="film-fin"
            aria-hidden={endShown ? undefined : true}
            tabIndex={endShown ? undefined : -1}
          >
            <span className="vi-btn__txt">
              <span className="vi-btn__main">Prendre rendez-vous</span>
            </span>
            <span className="vi-btn__arrow" aria-hidden="true">
              <svg className="vi-ico" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M4 10h11M11 5.5l4.5 4.5-4.5 4.5" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="vi-film__ctrl">
        <button
          type="button"
          className="vi-film__btn"
          onClick={toggle}
          aria-label={playing ? 'Mettre le film en pause' : done ? 'Revoir le film' : 'Lire le film'}
          title={playing ? 'Pause' : done ? 'Revoir' : 'Lecture'}
          data-cta="film-lecture"
        >
          <Ico d={playing ? PAUSE : PLAY} />
        </button>
        {canFull && (
          <button
            type="button"
            className="vi-film__btn"
            onClick={fullscreen}
            aria-label={full ? 'Quitter le plein écran' : 'Voir le film en plein écran'}
            title={full ? 'Quitter le plein écran' : 'Plein écran'}
            data-cta="film-plein-ecran"
          >
            <Ico d={full ? EXIT : FULL} />
          </button>
        )}
      </div>
      <p className="sr-only">
        Film sans son. Un client demande à ChatGPT qui contacter : ChatGPT recommande trois concurrents, moins bien notés
        que vous, et pas vous ; le client appelle un concurrent, votre téléphone ne sonne pas. Aujourd’hui, 33&nbsp;millions
        de Français utilisent l’IA chaque mois, et aucune des quatre IA ne vous cite. Avec Kameo, on corrige votre site et on
        vous fait citer dans les avis, les annuaires, les comparatifs et les médias : les quatre IA vous citent, vous passez
        en première recommandation de ChatGPT, et c’est vous qu’on appelle. Devenez 1er sur ChatGPT : on teste votre
        entreprise sur les quatre IA, gratuitement.
      </p>
    </div>
  );
}
