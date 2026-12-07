# Version anglaise du site (/en/) — règles communes de traduction

Projet : site Next.js 16 d'agence-kameo.fr (Kameo, agence GEO et web à Paris), dossier
`/Users/benjamindayan/Desktop/Site Kameo/site kameo`, branche git `version-anglaise`.

## Architecture (déjà en place, ne pas changer)
- `src/lib/i18n.ts` : table `EN_PATHS` page française → page anglaise, `toEn`, `toFr`, `enHref(frPath)` (lien vers la
  version anglaise d'une page française, ou la page française si elle n'en a pas), `langOf(pathname)`, `isEnPath`, type `Lang`.
- Pages anglaises : `src/app/(en)/en/<slug anglais>/page.tsx` (ex. `/en/geo-agency/` → `src/app/(en)/en/geo-agency/page.tsx`,
  accueil `/en/` → `src/app/(en)/en/page.tsx`). Le gabarit `src/app/(en)/layout.tsx` affiche déjà en-tête, pied de page
  (`<Footer lang="en" />`) et effets : une page ne rend que son contenu (comme les pages françaises sous `src/app/(site)/`).
- `pageMetadata({ path: '/en/…', title, description })` (src/lib/seo.ts) ajoute seul les balises hreflang, og:locale en_US et la canonical.
- `websiteGraph({ path: '/en/…', … })` met seul `inLanguage: 'en'`. `pageInfo('/en/…')` renvoie les dates de la page française.

## Contrat entre assistants (plusieurs travaillent en même temps)
- Contenus anglais : même chemin que le module français, sous un dossier `en/`, avec **exactement les mêmes exports
  (noms, signatures, types)** que le module français, textes en anglais :
  - `src/content/en/geo.ts` (miroir de `src/content/geo.ts`), `src/content/en/geo-glossaire.ts`,
    `src/components/geo/en/GeoBlocks.tsx`, `src/components/geo/en/GeoPromo.tsx` (assistant « GEO »)
  - `src/content/en/realisations.ts`, `src/lib/en/realisation-seo.ts` (assistant « réalisations »)
  - `src/content/en/avis.ts` (assistant « accueil »)
  Une page anglaise importe donc `@/content/en/geo` au lieu de `@/content/geo`, etc. Les modules anglais réutilisent les
  chiffres et la logique des modules français (importer depuis le module français, ne pas recopier les prix).
- Composants partagés (assistant « commun ») :
  - composants client (`Header`, `MobileNav`, `SiteEffects`, `ContactForm`, `CalendlyPopup`, `CalendlyModal`,
    `LaFabriqueBadge`, `consent/*`) : détectent seuls la langue via `usePathname()` + `langOf` ; aucune prop à passer.
  - composants serveur : `Footer` et `Breadcrumb` acceptent `lang?: Lang` (défaut 'fr') ; `RealisationCard` accepte `lang?: Lang`
    (assistant « réalisations »). Dans une page anglaise : `<Breadcrumb items={CRUMBS} lang="en" />`.
  - `src/lib/schema.ts` : `themeSchemas({ …, lang: 'en' })`, `serviceSchema(slug, 'en')`, `itemListSchema(items, { …, lang: 'en' })`
    produisent des données en anglais avec les URL anglaises.
- Fil d'Ariane anglais : `[{ name: 'Home', path: '/en/' }, { name: '…', path: '/en/…/' }]`.

## Règles de traduction
- Anglais naturel et professionnel (orthographe américaine), comme un vrai site d'agence, pas mot à mot. Garder le sens,
  la structure, les titres, les classes CSS, les attributs et le balisage à l'identique (le style doit fonctionner tel quel).
- **Aucun fait nouveau, aucun fait retiré** : mêmes prix, chiffres, dates, noms, clients, délais. Prix : `€650 excl. VAT`,
  `€600 excl. VAT/month` ; « TTC » → `incl. VAT`. Dates : `November 30, 2026`. Ne jamais recopier un prix en dur s'il vient d'une fonction.
- Adresse : « 6 rue des Pâtures, 75016 Paris » telle quelle. Jamais « bureaux » ni « accueil de clients » : les rendez-vous
  se font en visio (« by video call »), présenté comme un avantage. Aucune garantie de citation ou de place dans les IA.
- L'équipe suit ses clients en anglais comme en français (confirmé par Benjamin le 07/12/2026) : on peut le dire.
  Téléphone sur les pages anglaises au format international : +33 6 62 37 99 85.
- Termes : GEO = « GEO (Generative Engine Optimization) », référencement IA = « AI search visibility » ou « AI SEO » ;
  « accompagnement GEO » = « GEO support » / « monthly GEO plan » ; « audit GEO » = « GEO audit » ; « sur-mesure » = « custom » ;
  « refonte » = « redesign » ; « HT » = « excl. VAT ».
- Typographie anglaise : pas d'espace avant « : ; ? ! », guillemets “…”, pas de `&nbsp;` français devant la ponctuation.
- Liens internes : vers la page anglaise (`enHref('/agence-geo/')` ou le chemin `/en/…` en dur). Liens vers le blog
  (`/blog/…`) : garder l'URL française et signaler « (in French) » dans le texte du lien. Liens externes inchangés.
- Calendly, téléphone, e-mail, WhatsApp : inchangés.
- Ne jamais modifier un fichier français ni un fichier dont un autre assistant est chargé (liste ci-dessus). Les
  pages françaises doivent rester identiques à l'octet près, sauf les ajouts optionnels `lang` des composants partagés
  (défaut 'fr', rendu français inchangé).
- Styles et schémas propres à une page française (`./styles`, `./schema`) : importer le style depuis le dossier français
  (`import css from '@/app/(site)/<dossier>/styles'`) ; écrire un `schema.ts` anglais à côté de la page anglaise si la page
  française en a un.
- Vérifier : `npx tsc --noEmit` (des erreurs venant des fichiers d'un autre assistant encore en cours sont normales :
  ne corriger que les siennes, ou importer en respectant le contrat). Ne pas lancer `next build`, ni serveur, ni commit git.
