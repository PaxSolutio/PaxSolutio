/*
 * Contenu des pages « Engins de chantier & manutention ».
 * Les caractéristiques reprennent le catalogue PaxSolutio 2026.
 * Pour afficher un prix, renseigner `priceLabel` (ex. « À partir de 14 800 € HT ») :
 * tant qu'il est vide, la page affiche « Prix sur devis ».
 */

export type MachineModel = {
  name: string;
  image: string;
  specs: { label: string; value: string }[];
};

export type MachineFaq = {
  question: string;
  answer: string;
};

export type MachineCategory = {
  slug: string;
  path: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  highlight: string;
  intro: string;
  priceLabel?: string;
  heroImage: string;
  heroImageWidth: number;
  heroImageHeight: number;
  heroImageAlt: string;
  bullets: string[];
  modelsTitle: string;
  models: MachineModel[];
  options: string[];
  optionsTitle: string;
  formOptions: string[];
  relatedOffer?: { label: string; href: string };
  faq: MachineFaq[];
};

export const machineAdvantages = [
  {
    title: "Prix de l'import direct",
    text: "Pas d'intermédiaire entre l'usine et vous, et un devis détaillé poste par poste : machine, transport, douane, livraison.",
  },
  {
    title: "Contrôle avant départ",
    text: "Inspection de la machine, des documents et des options commandées avant le chargement en Chine.",
  },
  {
    title: "Livraison jusqu'à votre site",
    text: "Transport, dédouanement et livraison coordonnés par notre propre société logistique.",
  },
  {
    title: "Un interlocuteur en France",
    text: "Un conseiller basé à Escaudain (Hauts-de-France), du premier échange à la mise en service et au suivi de la garantie.",
  },
];

export const machineSteps = [
  {
    title: "Votre besoin",
    text: "Tonnage, usage, accessoires : nous définissons la configuration avec vous.",
  },
  {
    title: "Devis détaillé",
    text: "Machine, transport, douane et livraison chiffrés séparément. Le prix annoncé est le prix payé.",
  },
  {
    title: "Contrôle en usine",
    text: "Vérification de la machine et des documents avant le départ.",
  },
  {
    title: "Livraison & mise en route",
    text: "Réception, préparation et livraison sur votre site.",
  },
];

export const machineCategories: MachineCategory[] = [
  {
    slug: "mini-pelles",
    path: "/engins/mini-pelles",
    shortName: "Mini-pelles",
    metaTitle: "Mini-pelles 1 à 4 tonnes en import direct",
    metaDescription:
      "Mini-pelles neuves de 1 à 4 tonnes, moteur Kubota selon modèle, importées en direct et livrées sur votre chantier. Devis détaillé, contrôle avant départ, interlocuteur en France.",
    kicker: "Engins de chantier · Import direct",
    title: "Mini-pelles de 1 à 4 tonnes,",
    highlight: "livrées sur votre chantier.",
    intro:
      "Du modèle 1 tonne qui passe par un portail jusqu'à la pelle compacte de 4 tonnes : moteur, poste de conduite, hydraulique et accessoires sont configurés selon votre usage.",
    heroImage: "/engins/mini-pelles-usine.webp",
    heroImageWidth: 790,
    heroImageHeight: 725,
    heroImageAlt: "Mini-pelles neuves contrôlées en usine avant expédition",
    bullets: [
      "Moteur Kubota disponible selon modèle",
      "Canopy ou cabine fermée",
      "Circuits hydrauliques auxiliaires selon accessoires",
      "Godets, lame, attache rapide et chenilles caoutchouc",
    ],
    modelsTitle: "La gamme",
    models: [
      {
        name: "Mini-pelle 1 t",
        image: "/engins/mini-pelle-1t.webp",
        specs: [
          { label: "Poids", value: "1 000 kg" },
          { label: "Prof. de fouille", value: "1,75 m" },
          { label: "Moteur", value: "KOOP ou Briggs & Stratton" },
          { label: "Poste", value: "Canopy" },
        ],
      },
      {
        name: "Mini-pelle 1,5 t",
        image: "/engins/mini-pelle-1-5t.webp",
        specs: [
          { label: "Poids", value: "1 500 kg" },
          { label: "Prof. de fouille", value: "1,80 m" },
          { label: "Moteur", value: "KOOP, Briggs & Stratton, Rato ou Kubota" },
          { label: "Poste", value: "Canopy" },
        ],
      },
      {
        name: "Mini-pelle 2 t",
        image: "/engins/mini-pelle-2t.webp",
        specs: [
          { label: "Poids", value: "2 000 kg" },
          { label: "Prof. de fouille", value: "2,45 m" },
          { label: "Moteur", value: "Kubota" },
          { label: "Poste", value: "Cabine fermée" },
        ],
      },
      {
        name: "Mini-pelle 3 t",
        image: "/engins/mini-pelle-3t.webp",
        specs: [
          { label: "Poids", value: "3 000 kg" },
          { label: "Prof. de fouille", value: "2,45 m" },
          { label: "Moteur", value: "Kubota ou Laidong" },
          { label: "Poste", value: "Cabine fermée" },
        ],
      },
      {
        name: "Pelle compacte 4 t",
        image: "/engins/pelle-compacte-4t.webp",
        specs: [
          { label: "Poids", value: "3 810 kg" },
          { label: "Prof. de fouille", value: "3,20 m" },
          { label: "Moteur", value: "Diesel refroidi par eau" },
          { label: "Poste", value: "Cabine fermée" },
        ],
      },
    ],
    optionsTitle: "Inclus ou en option",
    options: [
      "Lame de remblai",
      "Godets",
      "Chenilles caoutchouc",
      "Déport de flèche",
      "Circuit marteau",
      "Attache rapide",
      "Godet de curage",
      "Tarière",
      "Pince de tri",
    ],
    formOptions: [
      "Mini-pelle 1 t",
      "Mini-pelle 1,5 t",
      "Mini-pelle 2 t",
      "Mini-pelle 2,5 t",
      "Mini-pelle 3 t",
      "Pelle compacte 4 t",
      "Je ne sais pas encore",
    ],
    faq: [
      {
        question: "Quel moteur équipe vos mini-pelles ?",
        answer:
          "Selon le modèle et le budget : Kubota, KOOP, Briggs & Stratton, Rato ou Laidong. Les mini-pelles de 2 et 3 tonnes sont proposées avec moteur Kubota.",
      },
      {
        question: "Le prix comprend-il le transport et la douane ?",
        answer:
          "Notre devis détaille chaque poste : machine, transport maritime, dédouanement et TVA, livraison. Le prix annoncé est le prix payé.",
      },
      {
        question: "Puis-je choisir les accessoires ?",
        answer:
          "Oui. Godets, lame, attache rapide, circuit marteau, déport de flèche, tarière ou pince de tri : la configuration est construite avec vous avant la commande.",
      },
      {
        question: "Qui assure le suivi après la livraison ?",
        answer:
          "Votre interlocuteur PaxSolutio en France reste votre contact après la livraison, y compris pour le suivi de la garantie.",
      },
    ],
  },
  {
    slug: "chariots-elevateurs",
    path: "/engins/chariots-elevateurs",
    shortName: "Chariots élévateurs",
    metaTitle: "Chariots élévateurs de 1 à 10 tonnes en import direct",
    metaDescription:
      "Chariots élévateurs électriques, diesel et tout-terrain de 1 à 10 tonnes, importés en direct et livrés sur votre site. Configuration sur mesure, devis détaillé, interlocuteur en France.",
    kicker: "Manutention · Import direct",
    title: "Chariots élévateurs de 1 à 10 tonnes,",
    highlight: "configurés pour votre site.",
    intro:
      "Électrique pour l'entrepôt, diesel pour les cours et les quais, tout-terrain pour les chantiers et les exploitations : hauteur de levée, fourches et pneus sont définis avec vous.",
    heroImage: "/engins/chariot-tout-terrain.webp",
    heroImageWidth: 762,
    heroImageHeight: 512,
    heroImageAlt: "Chariot élévateur tout-terrain importé par PaxSolutio",
    bullets: [
      "Électrique, diesel ou tout-terrain",
      "Levée standard 3 m, options jusqu'à 6 m",
      "Batterie plomb ou lithium",
      "Tablier à déplacement latéral et positionneur de fourches",
    ],
    modelsTitle: "La gamme",
    models: [
      {
        name: "Chariot électrique",
        image: "/engins/chariot-electrique.webp",
        specs: [
          { label: "Capacité", value: "1 à 4,5 t" },
          { label: "Énergie", value: "Batterie plomb ou lithium" },
          { label: "Usage", value: "Entrepôt, magasin, agroalimentaire" },
        ],
      },
      {
        name: "Chariot diesel",
        image: "/engins/chariot-diesel.webp",
        specs: [
          { label: "Capacité", value: "2 à 6 t" },
          { label: "Levée", value: "3 m, options jusqu'à 6 m" },
          { label: "Usage", value: "Cours, quais, zones extérieures" },
        ],
      },
      {
        name: "Chariot tout-terrain",
        image: "/engins/chariot-tout-terrain.webp",
        specs: [
          { label: "Capacité", value: "1,5 à 10 t" },
          { label: "Transmission", value: "4 roues motrices" },
          { label: "Usage", value: "Chantiers, scieries, exploitations" },
        ],
      },
    ],
    optionsTitle: "À définir ensemble",
    options: [
      "Hauteur de levée & mât",
      "Longueur de fourches",
      "Pneus pleins ou gonflables",
      "Tablier à déplacement latéral",
      "Positionneur de fourches",
    ],
    formOptions: [
      "Chariot électrique",
      "Chariot diesel",
      "Chariot tout-terrain",
      "Je ne sais pas encore",
    ],
    relatedOffer: {
      label: "Voir l'offre chariot élévateur 2 tonnes",
      href: "/offres/chariot-elevateur-2-tonnes",
    },
    faq: [
      {
        question: "Électrique ou diesel : lequel choisir ?",
        answer:
          "L'électrique convient aux espaces couverts (silencieux et sans émission). Le diesel est plus adapté aux cours, quais et zones extérieures. Le tout-terrain s'impose sur sol non stabilisé.",
      },
      {
        question: "Quelle hauteur de levée est possible ?",
        answer:
          "La levée standard est de 3 m, avec des options jusqu'à 6 m selon le mât choisi.",
      },
      {
        question: "Le prix comprend-il le transport et la douane ?",
        answer:
          "Notre devis détaille chaque poste : machine, transport maritime, dédouanement et TVA, livraison. Le prix annoncé est le prix payé.",
      },
      {
        question: "Qui assure le suivi après la livraison ?",
        answer:
          "Votre interlocuteur PaxSolutio en France reste votre contact après la livraison, y compris pour le suivi de la garantie.",
      },
    ],
  },
];
