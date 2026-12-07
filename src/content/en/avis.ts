/*
 * Version anglaise de src/content/avis.ts (mêmes exports, mêmes avis, mêmes liens). Les avis ont été écrits en
 * français sur Trustpilot : leur titre et leur texte sont traduits ici, et chaque avis le signale sous le nom du client
 * (champ role, « Translated from French »), pour que la mention suive l'avis partout où il est affiché.
 * Ce sont des avis sur nos projets web et SEO : jamais présentés comme des résultats GEO.
 * Un avis ajouté ou corrigé dans le module français se reporte ici.
 */
import type { AvisClient } from '@/content/avis';

export type { AvisClient };

/** Mention discrète ajoutée sous le nom de chaque client. */
const TRADUIT = 'Translated from French';
const role = (r: string) => `${r} · ${TRADUIT}`;

export const AVIS_TRUSTPILOT: AvisClient[] = [
  {
    nom: 'Céline Taranto',
    role: role('Kameo client'),
    initiales: 'CT',
    couleur: '#0ea5e9',
    titre: 'A reliable, transparent team',
    texte:
      'An efficient, committed team that listens, is transparent, available and reliable, meets its deadlines, gives you advice and does its utmost to meet your needs. I recommend them!',
    url: 'https://fr.trustpilot.com/reviews/69b7d14dbf55648f616329ae',
  },
  {
    nom: 'Noella Ngo Hongla',
    role: role('Kameo client'),
    initiales: 'NN',
    couleur: '#14b8a6',
    titre: 'A big thank you to the Kameo agency',
    texte:
      'The design of my website went beyond my expectations. Deadlines were met and the result is flawless: nothing to add, I recommend them 100%.',
    url: 'https://fr.trustpilot.com/reviews/6984c96e8c84368a7e4e276b',
  },
  {
    nom: 'Maud Marie',
    role: role('Kameo client'),
    initiales: 'MM',
    couleur: '#ED6E63',
    titre: 'Top notch!',
    texte: 'Top notch! Fast, efficient and incredible value for money. Thank you',
    url: 'https://fr.trustpilot.com/reviews/65c4f5cf517cfcb055aa6dec',
  },
  {
    nom: 'Atelier Songe',
    role: role('E-commerce website'),
    initiales: 'AS',
    couleur: '#ec4899',
    titre: 'You can trust them with your eyes closed!',
    texte:
      'I hired Kameo to build my e-commerce website. Even though I had no knowledge of the field, they managed to create a website that suits me 100%! They showed attentiveness, patience and kindness.',
    url: 'https://fr.trustpilot.com/reviews/698763ffb7000e584f3decb2',
  },
  {
    nom: 'Julien Nava',
    role: role('Kameo client'),
    initiales: 'JN',
    couleur: '#0f766e',
    titre: 'Professional support',
    texte: 'A team that really listens and is particularly receptive to the client’s feedback.',
    url: 'https://fr.trustpilot.com/reviews/65d8bca3f33bfb2a075a9ea6',
  },
  {
    nom: 'Celia D.',
    role: role('Kameo client'),
    initiales: 'CD',
    couleur: '#10b981',
    titre: 'A very good agency',
    texte: 'A very good agency. Serious and responsive. Thank you',
    url: 'https://fr.trustpilot.com/reviews/698eaef3f8baeb9dbb48672e',
  },
  {
    nom: 'Verena Dey',
    role: role('Kameo SEO client'),
    initiales: 'VD',
    couleur: '#8b5cf6',
    titre: 'A responsive, expert SEO agency',
    texte:
      'Benjamin stands out for his excellent listening skills and a real understanding of your needs. Louison brings solid technical SEO expertise, with a perfect command of the issues related to site structure, performance and indexing.',
    url: 'https://fr.trustpilot.com/reviews/699db5bba3956c16d29e3b18',
  },
  {
    nom: 'Paul Sornicle',
    role: role('Kameo client'),
    initiales: 'PS',
    couleur: '#6366f1',
    titre: 'A serious, professional agency',
    texte:
      'The Kameo agency effectively supports professionals in their digital transformation. The team listens, is available and provides solutions suited to real needs. High-quality support that I recommend.',
    url: 'https://fr.trustpilot.com/reviews/6985b552ce5d03c086ced244',
  },
  {
    nom: 'Ilan Ohayon',
    role: role('Kameo client'),
    initiales: 'IO',
    couleur: '#1d4ed8',
    titre: 'Thanks to the whole Kameo team',
    texte:
      'I want to thank the Kameo team for their professionalism. Thank you for the progress, thank you for taking my business back to the top. Special mention to Benjamin.',
    url: 'https://fr.trustpilot.com/reviews/65fc8f367c74c7cea65d56fa',
  },
  {
    nom: 'Andrea Miranda',
    role: role('Kameo client'),
    initiales: 'AM',
    couleur: '#15803d',
    titre: 'Extremely happy with the work done',
    texte:
      'New logo, brand guidelines and website. Thanks to Nadra and Ben for their patience and professionalism. They met every expectation.',
    url: 'https://fr.trustpilot.com/reviews/65ef227ec0bd260303d2b7f6',
  },
  {
    nom: 'Sophie Mounsi',
    role: role('Kameo client'),
    initiales: 'SM',
    couleur: '#1e40af',
    titre: 'A successful first experience',
    texte:
      'A first experience for me, as a complete beginner. The team met my expectations with a lot of patience and kindness, even though I was sometimes indecisive. A very good experience.',
    url: 'https://fr.trustpilot.com/reviews/66e176cf8a3aad47e01c4fba',
  },
  {
    nom: 'Mateo Bertei',
    role: role('Kameo client'),
    initiales: 'MB',
    couleur: '#f59e0b',
    titre: 'Satisfied',
    texte: 'Satisfied with the result, the follow-up and the communication.',
    url: 'https://fr.trustpilot.com/reviews/698b108386f077d8eecabad7',
  },
  {
    nom: 'Andréa Charvet',
    role: role('sneakerslimited.fr'),
    initiales: 'CA',
    couleur: '#f97316',
    titre: 'A serious, trustworthy agency',
    texte:
      'An agency that understood me and met my expectations precisely. Thanks to their attentiveness and responsiveness, my website sneakerslimited.fr suits me 100%. I have now been trusting them with my website for almost a year and they are as responsive as ever!',
    url: 'https://fr.trustpilot.com/reviews/67cf5940f60e1c971a818a81',
  },
  {
    nom: 'Orel',
    role: role('Kameo client'),
    initiales: 'OR',
    couleur: '#64748b',
    titre: 'Very responsive and attentive',
    texte:
      'Kameo is very responsive and attentive. They helped me develop the website exactly as I wanted. I highly recommend them.',
    url: 'https://fr.trustpilot.com/reviews/66e84381faf16ffd4c65e754',
  },
  {
    nom: 'Pontinha Solène',
    role: role('Custom website'),
    initiales: 'PS',
    couleur: '#7c3aed',
    titre: 'Custom website design',
    texte:
      'A custom website with an extensive customization system. A specific request, perfectly delivered. Thanks to Nadra for the work done.',
    url: 'https://fr.trustpilot.com/reviews/66dc9551cf10a8fdd539b17f',
  },
  {
    nom: 'Christophe',
    role: role('Kameo client'),
    initiales: 'CH',
    couleur: '#374151',
    titre: 'Very satisfied, deadlines met',
    texte: 'Very satisfied with the work, deadline met. I recommend them.',
    url: 'https://fr.trustpilot.com/reviews/65eae02034651bafa6e5af10',
  },
  {
    nom: 'Sornicle',
    role: role('Kameo client'),
    initiales: 'So',
    couleur: '#be185d',
    titre: 'Serious professionals',
    texte: 'Serious professionals who listen to our requests.',
    url: 'https://fr.trustpilot.com/reviews/65dedc36624c597f9787cfe4',
  },
];
