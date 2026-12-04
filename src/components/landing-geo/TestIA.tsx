'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from 'react';
import { CONTACT } from '@/lib/site';
import { GEO_API, landingContext } from './mesure-shared';

/*
 * Landing /visibilite-ia/ : test « Votre visibilité sur ChatGPT » (bouton principal du haut de page depuis le 04/12/2026,
 * demande de Benjamin ; le rendez-vous Calendly devient le bouton secondaire).
 * Le visiteur donne un mot-clé et son site ; l'outil GEO de l'agence (API publique /api/public/landing, dépôt Blog) pose
 * 3 fois la même question à ChatGPT et fait un mini-audit de l'accueil du site. La page montre sa place sur ChatGPT et
 * les entreprises recommandées à sa place ; l'audit part par e-mail (très court, le reste flouté, bouton de rendez-vous),
 * l'équipe reçoit une alerte et retrouve le lead dans l'outil GEO (GEO → Leads landing).
 * Rien n'est gardé dans le navigateur (ni cookie, ni stockage) : un rechargement de la page repart du formulaire.
 * Une fois le résultat affiché, .is-test-done sur .vi fait passer la barre mobile du test au rendez-vous.
 */

type Place = { status: 'ok' | 'error'; mentioned: boolean; rank: number | null; cited: boolean };
type Summary = {
  question: string;
  domain: string;
  brandName: string;
  answered: number;
  visible: number;
  bestRank: number | null;
  places: Place[];
  verdict: 'top' | 'visible' | 'absent' | 'error';
  competitors: { name: string; answers: number }[];
};
type Result = {
  status: 'running' | 'done' | 'failed';
  progress: number;
  summary: Summary | null;
  audit: { score: number | null; total: number; toFix: number } | null;
  emailSent: boolean;
};
type Phase =
  | { kind: 'form' }
  | { kind: 'running'; token: string; progress: number; keyword: string }
  | { kind: 'result'; token: string; result: Result }
  | { kind: 'error'; message: string };

const POLL_MS = 2000;
/** Au-delà, le test est dit trop long (le serveur abandonne de lui-même après 6 minutes). */
const GIVE_UP_MS = 4 * 60_000;
const ordinal = (rank: number) => (rank === 1 ? '1re' : `${rank}e`);

/** Étape annoncée pendant l'attente, d'après le temps écoulé (les trois réponses arrivent en 20 à 60 secondes). */
function stepLabel(elapsed: number): string {
  if (elapsed < 6000) return 'Nous lisons votre site et posons votre question à ChatGPT…';
  if (elapsed < 20000) return 'ChatGPT cherche sur le web et rédige sa réponse…';
  if (elapsed < 40000) return 'Nous reposons la question pour vérifier que la réponse tient…';
  if (elapsed < 70000) return 'Nous lisons les entreprises recommandées dans les 3 réponses…';
  return 'Encore quelques secondes : ChatGPT prend son temps aujourd’hui…';
}

function placeLabel(place: Place): string {
  if (place.status !== 'ok') return 'Sans réponse';
  if (place.rank) return ordinal(place.rank);
  if (place.mentioned) return 'Cité';
  if (place.cited) return 'Site en source';
  return 'Absent';
}

const placeTone = (place: Place) => (place.status !== 'ok' ? 'is-off' : place.rank && place.rank <= 3 ? 'is-top' : place.mentioned || place.cited ? 'is-mid' : 'is-out');

async function api<T>(path: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T & { error?: string; field?: string } }> {
  const response = await fetch(`${GEO_API}${path}`, { ...init, mode: 'cors', credentials: 'omit', cache: 'no-store' });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string; field?: string };
  return { ok: response.ok, status: response.status, data };
}

/** Envoi en texte brut : le navigateur part sans requête préalable (plus rapide sur téléphone). */
const post = (body: unknown): RequestInit => ({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body) });

export default function TestIA({ exemple = 'plombier à Nantes' }: { exemple?: string }) {
  const id = useId();
  const [phase, setPhase] = useState<Phase>({ kind: 'form' });
  const [keyword, setKeyword] = useState('');
  const [site, setSite] = useState('');
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState<{ field: string; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const keywordRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Suivi du test en cours : un appel toutes les 2 secondes jusqu'au résultat.
  const token = phase.kind === 'running' ? phase.token : null;
  useEffect(() => {
    if (!token) return;
    const started = Date.now();
    let stopped = false;
    let timer: number | undefined;
    const tick = window.setInterval(() => setElapsed(Date.now() - started), 1000);
    const poll = async () => {
      if (stopped) return;
      if (Date.now() - started > GIVE_UP_MS) {
        setPhase({ kind: 'error', message: 'Le test prend plus de temps que prévu. Réessayez dans un instant, ou prenez rendez-vous : nous ferons le test avec vous.' });
        return;
      }
      try {
        const { ok, data } = await api<Result>(`/test/${encodeURIComponent(token)}`);
        if (stopped) return;
        if (ok && data.status !== 'running') {
          if (data.status === 'failed' && !data.audit) {
            setPhase({ kind: 'error', message: 'ChatGPT n’a pas pu répondre pendant le test. Réessayez dans un instant, ou prenez rendez-vous : nous ferons le test avec vous.' });
          } else setPhase({ kind: 'result', token, result: data });
          return;
        }
        if (ok) setPhase((current) => (current.kind === 'running' && current.token === token ? { ...current, progress: Math.max(current.progress, data.progress) } : current));
      } catch {
        // Réseau coupé un instant : on réessaie au prochain tour.
      }
      timer = window.setTimeout(poll, POLL_MS);
    };
    timer = window.setTimeout(poll, 1500);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      window.clearInterval(tick);
    };
  }, [token]);

  // Résultat affiché : la barre mobile passe au rendez-vous, et le titre du résultat prend la main (lecteurs d'écran).
  const shown = phase.kind === 'result';
  useEffect(() => {
    document.querySelector('.vi')?.classList.toggle('is-test-done', shown);
    if (shown) {
      resultRef.current?.focus({ preventScroll: true });
      boxRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }, [shown]);

  // Saisie à corriger : le curseur va dans le champ concerné, sous lequel s'affiche le message.
  useEffect(() => {
    if (fieldError) document.getElementById(`${id}-${fieldError.field}`)?.focus();
  }, [fieldError, id]);

  // Lien « #test-ia » (barre mobile) : le formulaire revient à l'écran, curseur dans le premier champ.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#test-ia"]');
      if (!link) return;
      e.preventDefault();
      boxRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      window.setTimeout(() => keywordRef.current?.focus({ preventScroll: true }), 450);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  async function start(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = new FormData(e.currentTarget);
    setFieldError(null);
    if (keyword.trim().length < 2) return setFieldError({ field: 'keyword', message: `Écrivez le service que vos clients recherchent, par exemple « ${exemple} ».` });
    if (!/\.[a-z]{2,}/i.test(site)) return setFieldError({ field: 'site', message: 'Écrivez l’adresse de votre site, par exemple « votre-site.fr ».' });
    setBusy(true);
    try {
      const { ok, data } = await api<{ token: string }>('/test', post({ keyword, site, hp: form.get('hp') ?? '', ...landingContext() }));
      if (ok && data.token) {
        setElapsed(0);
        setPhase({ kind: 'running', token: data.token, progress: 3, keyword: keyword.trim() });
      } else if (data.field === 'keyword' || data.field === 'site') setFieldError({ field: data.field, message: data.error ?? 'Saisie à vérifier.' });
      else setPhase({ kind: 'error', message: data.error ?? 'Le test n’a pas pu démarrer. Réessayez dans un instant.' });
    } catch {
      setPhase({ kind: 'error', message: 'Le test n’a pas pu démarrer (connexion interrompue). Réessayez dans un instant.' });
    } finally {
      setBusy(false);
    }
  }

  async function sendEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || phase.kind !== 'result') return;
    setFieldError(null);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim())) return setFieldError({ field: 'email', message: 'Adresse e-mail à vérifier.' });
    setBusy(true);
    try {
      const { ok, data } = await api<{ ok: boolean }>('/lead', post({ token: phase.token, email: email.trim() }));
      if (ok) setSentTo(email.trim());
      else setFieldError({ field: 'email', message: data.error ?? 'L’envoi n’a pas abouti. Réessayez dans un instant.' });
    } catch {
      setFieldError({ field: 'email', message: 'L’envoi n’a pas abouti (connexion interrompue). Réessayez dans un instant.' });
    } finally {
      setBusy(false);
    }
  }

  const reset = () => {
    setPhase({ kind: 'form' });
    setSentTo(null);
    setFieldError(null);
    window.setTimeout(() => keywordRef.current?.focus(), 0);
  };

  const error = (field: string) =>
    fieldError?.field === field ? (
      <p className="vi-test__err" id={`${id}-${field}-err`} role="alert">
        {fieldError.message}
      </p>
    ) : null;
  const rdv = (cta: string, label = 'Prendre rendez-vous avec un expert', primary = false) => (
    <a className={primary ? 'vi-btn vi-btn--white vi-test__rdv-main' : 'vi-test__rdv'} href={CONTACT.calendly} data-cta={cta}>
      {primary ? (
        <>
          <span className="vi-btn__txt">
            <span className="vi-btn__main">{label}</span>
            <span className="vi-btn__sub">Gratuit · 30&nbsp;min en visio</span>
          </span>
          <span className="vi-btn__arrow" aria-hidden="true">
            <svg className="vi-ico" viewBox="0 0 20 20" focusable="false">
              <path d="M4 10h11M11 5l5 5-5 5" />
            </svg>
          </span>
        </>
      ) : (
        <>
          {label}
          <svg className="vi-ico" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M8 5l5 5-5 5" />
          </svg>
        </>
      )}
    </a>
  );

  return (
    <div className="vi-test" id="test-ia" ref={boxRef}>
      <div className="vi-test__card" aria-live="polite">
        {phase.kind === 'form' && (
          <form className="vi-test__form" onSubmit={start} noValidate>
            <p className="vi-test__title">Testez gratuitement votre visibilité sur ChatGPT</p>
            {/* Sur ordinateur, les deux champs côte à côte : le bouton reste dans le premier écran. */}
            <div className="vi-test__fields">
              <div className="vi-test__col">
                <label className="vi-test__field" htmlFor={`${id}-keyword`}>
                  <span className="vi-test__label">Ce que vos clients recherchent</span>
                  <input
                    ref={keywordRef}
                    id={`${id}-keyword`}
                    className="vi-test__input"
                    name="keyword"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder={exemple}
                    maxLength={80}
                    autoComplete="off"
                    enterKeyHint="next"
                    aria-invalid={fieldError?.field === 'keyword' || undefined}
                    aria-describedby={fieldError?.field === 'keyword' ? `${id}-keyword-err` : undefined}
                  />
                </label>
                {error('keyword')}
              </div>
              <div className="vi-test__col">
                <label className="vi-test__field" htmlFor={`${id}-site`}>
                  <span className="vi-test__label">Votre site</span>
                  <input
                    id={`${id}-site`}
                    className="vi-test__input"
                    name="site"
                    value={site}
                    onChange={(e) => setSite(e.target.value)}
                    placeholder="votre-site.fr"
                    maxLength={200}
                    inputMode="url"
                    autoComplete="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="go"
                    aria-invalid={fieldError?.field === 'site' || undefined}
                    aria-describedby={fieldError?.field === 'site' ? `${id}-site-err` : undefined}
                  />
                </label>
                {error('site')}
              </div>
            </div>
            {/* Champ piège : invisible, jamais rempli par un visiteur (un robot le remplit). */}
            <input className="vi-test__hp" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="vi-btn vi-btn--lg vi-btn--white vi-test__go" data-cta="test-lancer" disabled={busy}>
              <span className="vi-btn__txt">
                <span className="vi-btn__main">{busy ? 'Lancement…' : 'Tester ma visibilité'}</span>
              </span>
              <span className="vi-btn__arrow" aria-hidden="true">
                <svg className="vi-ico" viewBox="0 0 20 20" focusable="false">
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </span>
            </button>
            <p className="vi-test__note">Gratuit · résultat en 1&nbsp;minute · ChatGPT interrogé 3&nbsp;fois</p>
          </form>
        )}

        {phase.kind === 'running' && (
          <div className="vi-test__wait">
            <p className="vi-test__title">Test en cours pour « {phase.keyword} »</p>
            <div className="vi-test__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(phase.progress)} aria-label="Avancement du test">
              <span style={{ width: `${Math.max(6, Math.min(96, phase.progress))}%` }} />
            </div>
            <p className="vi-test__step">{stepLabel(elapsed)}</p>
            <p className="vi-test__note">Environ 1&nbsp;minute. Restez sur cette page.</p>
          </div>
        )}

        {phase.kind === 'error' && (
          <div className="vi-test__fail">
            <p className="vi-test__title">Le test n’a pas abouti</p>
            <p className="vi-test__step">{phase.message}</p>
            <button type="button" className="vi-test__again" onClick={reset} data-cta="test-reessayer">
              Réessayer
            </button>
          </div>
        )}

        {phase.kind === 'result' && <TestResult result={phase.result} resultRef={resultRef} />}

        {phase.kind === 'result' && phase.result.audit && (
          <div className="vi-test__audit">
            <p className="vi-test__audit-t">
              Votre mini-audit technique est prêt : <strong>{phase.result.audit.toFix} point{phase.result.audit.toFix > 1 ? 's' : ''} à corriger</strong> sur {phase.result.audit.total}
            </p>
            <ul className="vi-test__blur" aria-hidden="true">
              <li>Les robots de ChatGPT peuvent-ils lire votre site</li>
              <li>Votre entreprise est-elle décrite pour les IA</li>
              <li>Votre note sur 100 et les corrections prioritaires</li>
            </ul>
            {sentTo ? (
              <div className="vi-test__sent">
                <p>
                  <strong>C’est envoyé à {sentTo}.</strong> Vous le recevez dans quelques minutes (pensez aux indésirables).
                </p>
                {rdv('test-rdv-apres-email', 'Prendre rendez-vous avec un expert', true)}
              </div>
            ) : (
              <form className="vi-test__mail" onSubmit={sendEmail} noValidate>
                <label className="vi-test__field" htmlFor={`${id}-email`}>
                  <span className="vi-test__label">Recevez votre audit par e-mail</span>
                  <input
                    id={`${id}-email`}
                    className="vi-test__input"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@votre-entreprise.fr"
                    maxLength={254}
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="send"
                    aria-invalid={fieldError?.field === 'email' || undefined}
                    aria-describedby={fieldError?.field === 'email' ? `${id}-email-err` : `${id}-email-legal`}
                  />
                </label>
                {error('email')}
                <button type="submit" className="vi-btn vi-btn--white vi-test__send" data-cta="test-email" disabled={busy}>
                  <span className="vi-btn__txt">
                    <span className="vi-btn__main">{busy ? 'Envoi…' : 'Recevoir mon audit'}</span>
                  </span>
                  <span className="vi-btn__arrow" aria-hidden="true">
                    <svg className="vi-ico" viewBox="0 0 20 20" focusable="false">
                      <path d="M4 10h11M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </button>
                <p className="vi-test__legal" id={`${id}-email-legal`}>
                  Kameo vous envoie l’audit et peut vous recontacter à ce sujet. Vous pouvez vous désinscrire à tout moment.{' '}
                  <a href="/politique-de-confidentialite/#test-ia" target="_blank" rel="noopener">
                    Vos données
                  </a>
                </p>
              </form>
            )}
          </div>
        )}

        {phase.kind === 'result' && (
          <button type="button" className="vi-test__again" onClick={reset} data-cta="test-autre">
            Tester un autre mot-clé
          </button>
        )}
      </div>
      {!(phase.kind === 'result' && sentTo) && rdv(phase.kind === 'result' ? 'test-rdv' : 'hero-rdv')}
    </div>
  );
}

function TestResult({ result, resultRef }: { result: Result; resultRef: RefObject<HTMLHeadingElement | null> }) {
  const s = result.summary;
  if (!s || !s.answered) {
    return (
      <div className="vi-test__res">
        <h2 className="vi-test__verdict" ref={resultRef} tabIndex={-1}>
          ChatGPT n’a pas pu répondre pendant le test
        </h2>
        <p className="vi-test__step">Votre mini-audit technique, lui, est prêt.</p>
      </div>
    );
  }
  const brand = s.brandName || s.domain;
  const verdict =
    s.verdict === 'absent'
      ? `ChatGPT ne cite pas ${brand}`
      : s.verdict === 'top'
        ? `${brand} est dans le top 3 de ChatGPT`
        : `${brand} apparaît dans ${s.visible} réponse${s.visible > 1 ? 's' : ''} sur ${s.answered}`;
  const detail =
    s.verdict === 'absent'
      ? `Aucune des ${s.answered} réponses ne mentionne votre entreprise.`
      : s.bestRank
        ? `Meilleure place : ${ordinal(s.bestRank)}, dans ${s.visible} réponse${s.visible > 1 ? 's' : ''} sur ${s.answered}.`
        : 'Cité, sans être classé parmi les recommandations.';
  return (
    <div className="vi-test__res">
      <p className="vi-test__kicker">Résultat pour {s.domain}</p>
      <h2 className={`vi-test__verdict${s.verdict === 'absent' ? ' is-absent' : ''}`} ref={resultRef} tabIndex={-1}>
        {verdict}
      </h2>
      <p className="vi-test__step">{detail}</p>
      <ul className="vi-test__places" aria-label="Votre place dans chaque réponse">
        {s.places.map((place, index) => (
          <li key={index} className={placeTone(place)}>
            <span>Réponse {index + 1}</span>
            <strong>{placeLabel(place)}</strong>
          </li>
        ))}
      </ul>
      <p className="vi-test__q">Question posée 3&nbsp;fois : « {s.question} »</p>
      {s.competitors.length > 0 && (
        <div className="vi-test__comp">
          <p className="vi-test__label">Recommandés par ChatGPT à votre place</p>
          <ol>
            {s.competitors.map((competitor) => (
              <li key={competitor.name}>
                <span>{competitor.name}</span>
                <span className="vi-test__times">
                  {competitor.answers}/{s.answered}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
