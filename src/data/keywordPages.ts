/*
 * Pages « recherche clé » (SEO) : une page par requête que tapent nos clients.
 *
 * Le prix et les caractéristiques ne sont PAS écrits ici : ils sont lus en
 * direct dans la fiche du back-office (offerSlug), pour ne jamais diverger.
 * Les photos et vidéos viennent de src/data/deliveries.ts, les avis de
 * src/data/proofs.ts.
 */

export type KeywordSection = {
  title: string;
  paragraphs: string[];
  list?: string[];
};

export type KeywordFaq = { question: string; answer: string };

export type KeywordPage = {
  path: string;
  /** Fiche produit (commercial_offers.slug) dont on lit prix et caractéristiques. */
  offerSlug: string;
  offerLinkLabel: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  kicker: string;
  title: string;
  highlight: string;
  intro: string;
  bullets: string[];
  priceNote: string;
  heroImage: { src: string; alt: string; width: number; height: number };
  /** Bloc spécifique à la page. */
  extra?: "compare-mini-pelles" | "buy-vs-rent" | "ring-sizes";
  sections: KeywordSection[];
  faq: KeywordFaq[];
  quote: { category: string; machineOptions: string[] };
};

export const keywordPages: KeywordPage[] = [
  {
    path: "/mini-pelle-1-5-tonne-kubota",
    offerSlug: "minipelle-compacte-1t5",
    offerLinkLabel: "Voir la fiche complète de la mini-pelle 1,5 t",
    metaTitle: "Mini-pelle 1,5 tonne Kubota neuve, prix et caractéristiques",
    metaDescription:
      "Mini-pelle 1,5 tonne neuve avec moteur Kubota D722 Stage V : prix, caractéristiques, accessoires inclus, livraison offerte jusqu'à 150 km. Vidéos de nos livraisons et avis clients.",
    breadcrumb: "Mini-pelle 1,5 tonne Kubota",
    kicker: "Mini-pelle neuve · Moteur Kubota",
    title: "Mini-pelle 1,5 tonne",
    highlight: "moteur Kubota D722 Stage V",
    intro:
      "Une mini-pelle neuve de 1,5 tonne, compacte et facile à transporter, équipée d'un moteur Kubota reconnu pour sa fiabilité. Livrée prête à travailler avec ses accessoires, par un interlocuteur basé à Escaudain (59).",
    bullets: [
      "Moteur Kubota D722, norme Stage V",
      "3 godets au choix inclus",
      "Livrée sous 7 jours ouvrés si en stock",
      "Essai à la livraison, refus sans frais si non conforme",
    ],
    priceNote:
      "Prix pour la configuration de la fiche, 3 godets au choix inclus. Livraison offerte jusqu'à 150 km ; au-delà, le transport est chiffré dans votre devis.",
    heroImage: {
      src: "/engins/mini-pelle-1-5t.webp",
      alt: "Mini-pelle 1,5 tonne neuve avec moteur Kubota",
      width: 479,
      height: 512,
    },
    extra: "compare-mini-pelles",
    sections: [
      {
        title: "Pourquoi un moteur Kubota sur une mini-pelle de 1,5 t ?",
        paragraphs: [
          "Kubota est l'un des motoristes les plus répandus sur les mini-pelles. Ses moteurs diesel sont connus des mécaniciens et les pièces d'entretien (filtres, courroies) se trouvent facilement en France.",
          "Le D722 est un trois-cylindres compact, conforme à la norme européenne Stage V. C'est un point à vérifier sur toute mini-pelle neuve vendue en Europe.",
        ],
      },
      {
        title: "Pour quels travaux ?",
        paragraphs: [
          "Une mini-pelle de 1,5 tonne passe là où une machine plus lourde ne passe pas : portail, jardin, cour intérieure. Elle se transporte sur une remorque adaptée.",
        ],
        list: [
          "Tranchées pour réseaux, drainage et fondations légères",
          "Terrassement de jardin, piscine hors-sol, allées",
          "Travaux agricoles et entretien de fossés",
          "Location courte durée pour les loueurs",
        ],
      },
    ],
    faq: [
      {
        question: "Quel est le prix d'une mini-pelle 1,5 tonne Kubota neuve ?",
        answer:
          "Le prix affiché sur cette page est celui de notre fiche, pour la configuration décrite, avec 3 godets au choix inclus. La livraison est offerte jusqu'à 150 km ; au-delà, le transport est chiffré dans votre devis.",
      },
      {
        question: "Quelle est la différence entre une 1 t et une 1,5 t ?",
        answer:
          "La 1,5 t est plus stable et creuse plus profond, tout en restant assez compacte pour les accès étroits. La 1 t est plus légère à transporter. Le tableau de cette page compare les deux.",
      },
      {
        question: "Peut-on voir la machine avant d'acheter ?",
        answer:
          "Oui. Vous pouvez nous appeler ou nous écrire sur WhatsApp pour recevoir des vidéos de la machine en fonctionnement. Les vidéos de nos livraisons sont aussi visibles sur cette page.",
      },
      {
        question: "Où trouver les pièces d'entretien du moteur ?",
        answer:
          "Le moteur Kubota D722 est très répandu : les filtres et pièces d'entretien courantes se trouvent chez les distributeurs de pièces Kubota en France.",
      },
      {
        question: "Comment se passe la livraison ?",
        answer:
          "Nous livrons la machine chez vous, essayée et prête à travailler. La livraison est offerte jusqu'à 150 km ; au-delà, le prix du transport est indiqué dans votre devis avant toute commande.",
      },
    ],
    quote: {
      category: "mini-pelles",
      machineOptions: ["Mini-pelle 1,5 t Kubota", "Mini-pelle 1 t", "Mini-pelle 2 t", "Autre modèle"],
    },
  },
  {
    path: "/mini-pelle-neuve-pas-chere",
    offerSlug: "minipelle-compacte-1t5",
    offerLinkLabel: "Voir la mini-pelle 1,5 t et son prix",
    metaTitle: "Mini-pelle neuve pas chère : acheter plutôt que louer ?",
    metaDescription:
      "Mini-pelle neuve à petit prix : ce qui fait le prix, ce qu'il faut vérifier, et un calcul simple pour savoir si l'achat est plus rentable que la location.",
    breadcrumb: "Mini-pelle neuve pas chère",
    kicker: "Mini-pelle neuve · Petit prix",
    title: "Mini-pelle neuve pas chère,",
    highlight: "acheter ou louer ?",
    intro:
      "Une mini-pelle neuve importée en direct coûte souvent moins cher qu'on ne le pense. Voici ce qui fait son prix, les points à vérifier avant d'acheter, et un calcul simple pour comparer avec la location.",
    bullets: [
      "Achat en direct, sans intermédiaire",
      "Moteur Kubota Stage V",
      "3 godets au choix inclus",
      "Livraison offerte jusqu'à 150 km",
    ],
    priceNote:
      "Prix de notre mini-pelle 1,5 t, 3 godets au choix inclus. Au-delà de 150 km, le transport est chiffré dans votre devis.",
    heroImage: {
      src: "/livraisons/livraison-remorque.jpg",
      alt: "Mini-pelle neuve chargée sur une remorque lors d'une livraison",
      width: 1050,
      height: 1400,
    },
    extra: "buy-vs-rent",
    sections: [
      {
        title: "Ce qui fait le prix d'une mini-pelle neuve",
        paragraphs: [
          "À poids égal, l'écart de prix entre deux mini-pelles vient surtout de quatre éléments. Les comparer évite les mauvaises surprises.",
        ],
        list: [
          "Le moteur : marque, puissance et norme (Stage V en Europe)",
          "L'hydraulique : pompe, distributeur, circuit pour marteau ou tarière",
          "Les accessoires fournis : godets, lame, attache rapide",
          "Le transport et la livraison jusqu'à chez vous",
        ],
      },
      {
        title: "Les points à vérifier avant d'acheter",
        paragraphs: [
          "Un prix bas n'a d'intérêt que si la machine est conforme et peut être entretenue. Demandez toujours la norme du moteur, la liste exacte des accessoires, la garantie et le coût de livraison jusqu'à votre adresse.",
          "Demandez aussi des vidéos de la machine en fonctionnement : un vendeur sérieux les fournit sans difficulté.",
        ],
      },
    ],
    faq: [
      {
        question: "Une mini-pelle neuve pas chère est-elle fiable ?",
        answer:
          "Elle peut l'être si le moteur et l'hydraulique sont de marques connues et si les pièces d'entretien sont disponibles en France. Notre 1,5 t est équipée d'un moteur Kubota D722 Stage V.",
      },
      {
        question: "À partir de combien de jours l'achat est-il plus rentable que la location ?",
        answer:
          "Divisez le prix d'achat par le prix de location à la journée que l'on vous propose : vous obtenez le nombre de jours de location qui paierait la machine. Le calculateur de cette page fait ce calcul pour vous.",
      },
      {
        question: "Le prix affiché comprend-il la livraison ?",
        answer:
          "La livraison est offerte jusqu'à 150 km. Au-delà, le transport est chiffré dans votre devis, avant toute commande.",
      },
      {
        question: "Peut-on revendre la machine plus tard ?",
        answer:
          "Oui, une mini-pelle entretenue garde une valeur de revente. Elle n'est pas prise en compte dans le calculateur, qui reste volontairement prudent.",
      },
    ],
    quote: {
      category: "mini-pelles",
      machineOptions: ["Mini-pelle 1,5 t Kubota", "Mini-pelle 1 t", "Mini-pelle 2 t", "Autre modèle"],
    },
  },
  {
    path: "/ring-de-boxe-pour-club",
    offerSlug: "ring-de-boxe-escamotable",
    offerLinkLabel: "Voir la fiche complète du ring escamotable",
    metaTitle: "Ring de boxe pour club, escamotable et sur roulettes",
    metaDescription:
      "Ring de boxe escamotable pour club et salle de sport : tailles 4 × 4, 5 × 5 et 6 × 6 m, montage en 1 h environ, se replie sur roulettes. Livraison et montage offerts jusqu'à 150 km.",
    breadcrumb: "Ring de boxe pour club",
    kicker: "Équipement de club · Ring escamotable",
    title: "Ring de boxe pour club,",
    highlight: "escamotable sur roulettes",
    intro:
      "Un ring complet qui se monte en une heure environ et se replie sur lui-même pour libérer la salle. Pensé pour les clubs qui partagent un gymnase ou organisent des galas.",
    bullets: [
      "Structure en acier, se replie sur roulettes",
      "Montage en 1 h environ, à 3 ou 4 personnes",
      "Cordes, coins avec votre logo et tapis 30 mm inclus",
      "Livraison et montage offerts jusqu'à 150 km",
    ],
    priceNote:
      "Prix du ring 5 × 5 m complet : structure, cordes, coins avec logo et tapis 30 mm. Autres tailles sur devis.",
    heroImage: {
      src: "/livraisons/ring-installe-club.jpg",
      alt: "Ring de boxe escamotable installé dans un club",
      width: 1050,
      height: 1400,
    },
    extra: "ring-sizes",
    sections: [
      {
        title: "Un ring qui libère la salle",
        paragraphs: [
          "Replié, le ring fait environ 1 m d'épaisseur et se déplace sur ses roulettes. La salle redevient disponible pour les autres sections en quelques minutes.",
          "Monté, c'est un ring complet : structure en acier, cordes tendues, coins de protection et tapis.",
        ],
      },
      {
        title: "Personnalisé aux couleurs du club",
        paragraphs: [
          "Les coins de protection portent votre logo. Avant la fabrication, nous vous envoyons un rendu 3D du ring à valider.",
        ],
      },
    ],
    faq: [
      {
        question: "Combien coûte un ring de boxe pour club ?",
        answer:
          "Le prix affiché sur cette page est celui du ring 5 × 5 m complet : structure, cordes, coins avec logo et tapis 30 mm. Les tailles 4 × 4 et 6 × 6 m sont chiffrées sur devis.",
      },
      {
        question: "Combien de temps faut-il pour le monter ?",
        answer: "Environ une heure, à trois ou quatre personnes.",
      },
      {
        question: "Quelle place prend-il une fois replié ?",
        answer:
          "Replié, le ring fait environ 1 m d'épaisseur et se déplace sur ses roulettes. Il pèse environ 500 kg.",
      },
      {
        question: "Quelle garantie ?",
        answer: "Le ring bénéficie d'une garantie constructeur de 2 ans.",
      },
      {
        question: "La livraison et le montage sont-ils inclus ?",
        answer:
          "Oui, jusqu'à 150 km. Au-delà, ils sont chiffrés dans votre devis avant toute commande.",
      },
    ],
    quote: {
      category: "ring-de-boxe",
      machineOptions: ["Ring 5 × 5 m", "Ring 4 × 4 m", "Ring 6 × 6 m"],
    },
  },
];

export function getKeywordPage(path: string) {
  return keywordPages.find((page) => page.path === path);
}

/* Comparatif utilisé sur la page Kubota (valeurs de src/data/machines.ts ; 1,5 t = fiche). */
export const miniPelleComparison = [
  { model: "Mini-pelle 1 t", weight: "1 000 kg", depth: "1,75 m", engine: "KOOP ou Briggs & Stratton", cab: "Canopy" },
  { model: "Mini-pelle 1,5 t", weight: "1 500 kg", depth: "1,80 m", engine: "Kubota D722 Stage V", cab: "Canopy", highlight: true },
  { model: "Mini-pelle 2 t", weight: "2 000 kg", depth: "2,45 m", engine: "Kubota", cab: "Cabine fermée" },
];

export const ringSizes = [
  { size: "4 × 4 m", use: "Petite salle, entraînement", price: "Sur devis" },
  { size: "5 × 5 m", use: "Format club le plus courant", price: "catalogue" },
  { size: "6 × 6 m", use: "Compétition, galas", price: "Sur devis" },
];
