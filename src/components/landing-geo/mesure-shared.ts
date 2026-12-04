/*
 * Landing /visibilite-ia/ : adresse de l'API publique de l'outil GEO de l'agence (test ChatGPT et mesure du parcours),
 * et contexte de la visite envoyé avec chaque appel : page et paramètres utm_* de l'adresse. Rien n'est lu ni écrit
 * dans le navigateur (ni cookie, ni stockage).
 */
export const GEO_API = (process.env.NEXT_PUBLIC_GEO_API || 'https://outilblog.nexus-games.fr/api/public/landing').replace(/\/+$/, '');

export function landingContext(): { page: string; utm: { source: string | null; campaign: string | null; content: string | null } } {
  const params = new URLSearchParams(window.location.search);
  const read = (key: string) => params.get(key)?.slice(0, 80) || null;
  return { page: window.location.pathname, utm: { source: read('utm_source'), campaign: read('utm_campaign'), content: read('utm_content') } };
}
