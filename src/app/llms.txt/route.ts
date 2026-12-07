import { getAllPostsOrRepo } from '@/lib/blog';
import { NB_WOOCOMMERCE, REALISATIONS, REALISATIONS_WORDPRESS } from '@/content/realisations';
import { CONTACT, CONTENT_UPDATED, PROOF, SITE_URL, SOCIAL } from '@/lib/site';
import {
  GEO_DELAIS_AUDIT,
  GEO_ENGINES,
  GEO_MIN_MONTHS,
  GEO_PROMO,
  GEO_QUESTIONS,
  auditsGeo,
  grilleDecembreActive,
  plansGeo,
  prixDuJour,
  promoGeoActive,
  reponsesAudit,
  type GeoOffer,
} from '@/content/geo';

/* Prix GEO en texte brut (espaces simples) et liste des IA « ChatGPT, Gemini, Perplexity et Claude ». */
const euro = (n: number) => n.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' €';
const IA = GEO_ENGINES.join(', ').replace(/, (?=[^,]*$)/, ' et ');
/* Offre en cours (Black Friday…) : calculée à chaque génération (revalidate 60 s) ; GEO_PROMO.finTexte porte l'année.
   Les prix normaux du 27/11/2026, jamais pratiqués avant l'offre, sont donnés comme ceux des signatures à partir du
   1er décembre, jamais en « au lieu de ». */
const prixPlan = (p: GeoOffer) => `${euro(prixDuJour(p))} HT par mois`;
const offrePromo = (plans: GeoOffer[]) =>
  promoGeoActive()
    ? ` Prix de l'offre ${GEO_PROMO.nom}, pour toute signature jusqu'au ${GEO_PROMO.finTexte}, conservés pendant tout l'engagement (6 mois au minimum). À partir du ${GEO_PROMO.repriseTexte}, pour les nouvelles signatures : ${plans.map((p) => `${p.name} ${euro(p.price)}`).join(', ')} HT par mois.`
    : '';

/* /llms.txt (standard llmstxt.org) — synthèse du site pour les moteurs génératifs.
   Source unique, reprise de la section 0 de functions.php. v3 : ajout des articles de
   référence du blog, que les moteurs génératifs citent sur les requêtes informationnelles. */

// régénéré à chaque publication n8n (revalidatePath), 60 s au plus sinon
export const revalidate = 60;

export async function GET() {
  const home = SITE_URL + '/';
  const avis = PROOF.avisNote;
  const nbAvis = PROOF.avisNombre;
  const projets = PROOF.projetsTotal;
  const cas = REALISATIONS.length;
  const posts = await getAllPostsOrRepo();
  // Grille des offres GEO en vigueur (bascule du 01/12/2026), lue à chaque génération.
  const [express, complet] = auditsGeo();
  const plans = plansGeo();
  const dec = grilleDecembreActive();
  // date du dernier changement réel : contenu des pages ou article le plus récent
  const maj = [CONTENT_UPDATED, ...posts.map((p) => p.modified)].sort().at(-1)!.slice(0, 10);
  const blog = posts.length
    ? `\n## Articles de référence du blog\n\n${posts.map((p) => `- [${p.title}](${SITE_URL}${p.path}) : ${p.description}`).join('\n')}\n`
    : '';
  const txt = `# Kameo, agence GEO et web à Paris

> Agence GEO et web fondée en 2023 par Benjamin Dayan. Priorité : le GEO, ou référencement IA, pour que votre entreprise soit citée par ${IA} : audit dès ${euro(express.price)} HT, accompagnement dès ${prixPlan(plans[0])}${promoGeoActive() ? ` (offre ${GEO_PROMO.nom} jusqu'au ${GEO_PROMO.finTexte} ; ${euro(plans[0].price)} HT par mois à partir du ${GEO_PROMO.repriseTexte})` : ''}. Kameo crée aussi des sites WordPress sur-mesure à prix publics (landing 1 299 € HT, vitrine 1 999 € HT, e-commerce WooCommerce 2 999,99 € HT, site vitrine livré en 14 jours), construits avec Elementor Pro ou sur un thème codé selon le projet, et développe des applications métier (CRM, outils internes, marketplaces, SaaS). Équipe de 6 personnes : les deux dirigeants, Benjamin Dayan et Louison Boutet, pilotent les projets et accompagnent les clients en visio, partout en France. Siège social : 6 rue des Pâtures, 75016 Paris. Note Trustpilot ${avis}/5 sur ${nbAvis} avis vérifiés. Plus de ${projets} projets livrés, dont environ trois quarts de sites WordPress, et ${cas} présentés en études de cas.

Dernière mise à jour : ${maj}

## Pages principales

- [Accueil](${home}) : Kameo, agence GEO et web à Paris (visibilité dans les réponses des IA, création de sites sur-mesure, applications métier).
- [Notre agence](${home}notre-agence/) : l'équipe Kameo, la méthodologie, les valeurs.
- [Benjamin Dayan](${home}benjamin-dayan/) : fondateur et président de Kameo ; il pilote les projets avec Louison Boutet.
- [Contact](${home}contact/) : formulaire, adresse, téléphone, rendez-vous de 30 minutes sans frais.
- [Blog](${home}blog/) : conseils sur la création de site, le choix d'un prestataire et les outils métier.

## Métier 1 : création de sites internet

- [Agence WordPress Paris](${home}agence-wordpress-paris/) : création, refonte et maintenance de sites WordPress sur-mesure. Devis sous 24 h.
- [Création de site WordPress](${home}creation-site-wordpress/) : landing dès 1 299 € HT, vitrine dès 1 999 € HT, e-commerce WooCommerce dès 2 999,99 € HT. Référencement inclus.
- [Refonte WordPress](${home}refonte-wordpress/) : audit sous 48 h, plan de redirections 301 maîtrisé, design sur-mesure, performance.
- [Maintenance WordPress](${home}maintenance-wordpress/) : forfaits sans engagement dès 79 € HT par mois. Mises à jour, sauvegardes, sécurité, supervision.
- [Création de site e-commerce](${home}creation-site-ecommerce/) : WooCommerce (boutique jusqu'à 50 produits à 2 999,99 € HT, livrée en 1 mois), Shopify, architecture découplée ; e-commerce sur-mesure à partir de 12 000 € HT.

## Métier 2 : développement sur-mesure et applications métier

- [Développement sur-mesure](${home}developpement-sur-mesure/) : vue d'ensemble des applications métier développées par Kameo.
- [Création de CRM sur-mesure](${home}creation-crm-sur-mesure/) : développement d'un CRM adapté au processus commercial réel de l'entreprise, code et données propriétaires, à partir de 7 999 € HT.
- [Création de SaaS avec IA](${home}creation-saas-ia/) : conception et développement d'applications SaaS intégrant l'IA générative, premier périmètre à partir de 8 000 € HT.
- [Création de marketplace](${home}creation-marketplace/) : plateforme multi-vendeurs, paiement scindé via Stripe Connect, à partir de 8 000 € HT.

## GEO : visibilité dans les réponses des IA

- [Agence GEO](${home}agence-geo/) : Kameo, agence GEO et de référencement IA à Paris. GEO (Generative Engine Optimization), aussi appelé référencement IA : Kameo mesure ce que ${IA} disent d'une entreprise, corrige son site (accès des robots d'IA, pages qui répondent, informations cohérentes) et renforce sa présence sur les sources que les IA consultent. Prix publics.
- [Études de cas GEO](${home}agence-geo/#resultats) : CDP69, autocariste à Lyon : 6 réponses des IA sur 48 le nommaient ou citaient son site le 16 novembre 2026, 16 sur 48 le 30 novembre. OmegaCloud, hébergeur à Rennes du même groupe que Kameo : de 4 à 14 réponses sur 36 entre le 14 et le 30 novembre 2026. Questions suivies, actions et limites de la mesure détaillées. Défikart, karting indoor à Toulouse, client web de Kameo (site livré en juillet 2026, sans accompagnement GEO) : cité en premier par ChatGPT sur « karting toulouse » (relevé de novembre 2026).
- [Audit GEO](${home}audit-geo/) : ${express.name} à ${euro(express.price)} HT (${dec ? `20 questions posées 3 fois aux 4 IA, soit ${reponsesAudit(20)} réponses, diagnostic technique, plan d'action priorisé` : "visibilité dans les 4 IA, diagnostic technique, plan d'action priorisé"}) ; ${complet.name} à ${euro(complet.price)} HT (en plus : ${dec ? `40 questions au lieu de 20, soit ${reponsesAudit(40)} réponses, ` : ''}3 concurrents directs, sources citées par les IA dans le secteur, restitution d'une heure en visio). Rapport remis sous ${GEO_DELAIS_AUDIT.express} jours ouvrés (Express) ou ${GEO_DELAIS_AUDIT.complet} jours ouvrés (Complet) après l'échange de cadrage. Paiement unique ; prix déduit si un accompagnement démarre dans le mois.
- [Accompagnement GEO](${home}accompagnement-geo/) : ${plans.map((p) => `${p.name} ${prixPlan(p)}`).join(', ')}.${offrePromo(plans)}${dec ? ` Chaque question posée 3 fois à ${IA} toutes les deux semaines : ${plans.map((p) => `${p.questions} questions pour ${p.name}`).join(', ')}. Corrections du site, indexation des pages dans Google, Bing et Brave, erreurs des IA corrigées à la source et pages améliorées dans toutes les formules ; dès Croissance : fiche ChatGPT (Business Hub), 2 contenus par mois, 1 inscription par mois dans les annuaires et sites d'avis, 3 démarches par mois auprès de comparatifs et de médias ; dans Autorité : fiches Google et Bing, 4 contenus par mois, 5 concurrents suivis. 6 mois d'engagement, puis sans engagement ; audit offert au démarrage ; 12 mois pour le prix de 11 ; garantie de livrables.` : ` Mesure mensuelle de ${GEO_QUESTIONS} questions clés sur les 4 IA, corrections du site, fiches et annuaires, avis, contenus selon la formule. Engagement de ${GEO_MIN_MONTHS} mois minimum, Audit GEO Express offert au démarrage, 1 mois offert pour un engagement annuel.`}
- [Test gratuit de visibilité dans les IA](${home}test-visibilite-ia/) : 10 questions à poser soi-même à ChatGPT, Gemini, Perplexity et Claude, sans inscription, et la grille pour lire les réponses.
- [Glossaire GEO](${home}glossaire-geo/) : définitions courtes et sourcées des mots du référencement IA (Aperçus IA, OAI-SearchBot, part de voix, llms.txt…).
- [Guide : référencement ChatGPT](${home}blog/referencement-chatgpt/) : comment ChatGPT choisit ses sources et 8 étapes pour être cité.

## Image de marque

- [Branding et identité visuelle](${home}expertises-branding/) : logo, charte graphique, déclinaisons. Forfait essentiel dès 499 € HT.
- [Motion design](${home}expertises-motion/) : brand film, teaser, motion branding, vidéos animées.

## Réalisations

- [Portfolio](${home}realisations/) : ${cas} études de cas détaillées, sur plus de ${projets} projets livrés depuis 2023.
- [Portfolio WordPress](${home}realisations/wordpress/) : ${REALISATIONS_WORDPRESS.length} sites WordPress livrés, dont ${NB_WOOCOMMERCE} boutiques WooCommerce (Medical Market, CasaJaia, SED Manutention), avec secteur et construction (Elementor Pro ou thème codé).
- [Medical Market](${home}realisations/medical-market/) : boutique WooCommerce de matériel de santé ; sur les six mois suivant la mise en ligne, clics Google multipliés par 10, impressions par 3,6 et commandes en ligne en hausse de 20 %.
- [Claimz](${home}realisations/claimz/) : site vitrine WordPress (Elementor Pro) et identité visuelle pour un spécialiste de la gestion de sinistres.
- [Axistone Capital](${home}realisations/axistone-capital/) : site vitrine WordPress (Elementor Pro) d'un fonds d'investissement immobilier.
- [DroneSpec](${home}realisations/dronespec/) : refonte d'un site WordPress sous Avada, reconstruit sur un thème codé sur mesure (relevés par drone pour le BTP et les collectivités).
- [Villa de luxe Bonifacio](${home}realisations/villa-de-luxe-bonifacio/) : site vitrine WordPress pour la location de villas de luxe en Corse.
${blog}
## Informations entreprise

- **Nom commercial** : Kameo (Agence Kameo)
- **Forme juridique** : SAS
- **RCS** : Paris 980 573 984
- **Année de création** : 2023
- **Dirigeants** : Benjamin Dayan (fondateur et président) et Louison Boutet (directeur général), qui sont aussi les chefs de projet
- **Siège social** : 6 rue des Pâtures, 75016 Paris, France
- **Équipe** : 6 personnes ; rendez-vous en visio, du lundi au vendredi de 9 h à 17 h
- **Téléphone** : +33 6 62 37 99 85
- **Email** : ${CONTACT.email}
- **Site web** : ${SITE_URL}
- **Trustpilot** : ${SOCIAL.trustpilot} (${avis}/5 sur ${nbAvis} avis)
- **LinkedIn** : ${SOCIAL.linkedin}
- **Instagram** : ${SOCIAL.instagram}

## Spécialités

- Création de sites WordPress sur-mesure avec Elementor Pro ou un thème codé, à partir d'une maquette créée pour le client et non d'un gabarit acheté
- Développement de CRM et d'outils métier internes, en remplacement de tableurs ou de logiciels inadaptés
- Applications SaaS et intégration d'IA générative dans des outils d'entreprise
- Marketplaces multi-vendeurs avec paiement scindé
- GEO (référencement IA) : audits et accompagnements pour être cité par ChatGPT, Gemini, Perplexity et Claude
- E-commerce WooCommerce et Shopify
- Refonte de sites existants avec conservation du référencement acquis
- Identité visuelle complète et motion design

## Zone d'intervention

Paris, l'Île-de-France et toute la France : les rendez-vous se font en visio, sans déplacement.
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
