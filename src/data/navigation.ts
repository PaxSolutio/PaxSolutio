import { businessClubUrl } from "./businessClub";

export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavigationGroup = {
  label: string;
  href: string;
  children?: NavigationItem[];
};

export const navigation: NavigationGroup[] = [
  {
    label: "Sourcing en Chine",
    href: "/solutions",

    children: [
      {
        label: "Sourcing en Chine",
        href: "/sourcing",
        description:
          "Recherche, comparaison et négociation avec des fabricants adaptés à votre projet.",
      },
      {
        label: "Recherche fournisseurs",
        href: "/fournisseurs",
        description:
          "Identification et présélection de fabricants selon votre produit et vos volumes.",
      },
      {
        label: "Développement produit",
        href: "/developpement-produit",
        description:
          "Fabrication sur mesure, à votre marque (OEM, ODM, Private Label), échantillons.",
      },
      {
        label: "Contrôle qualité",
        href: "/controle-qualite",
        description:
          "Vérification fournisseur, audit usine et inspection des marchandises.",
      },
      {
        label: "Logistique internationale",
        href: "/logistique",
        description:
          "Transport maritime, aérien, ferroviaire et routier.",
      },
      {
        label: "Import automobile",
        href: "/sourcing-automobile",
        description:
          "Véhicules, pièces et accessoires importés de Chine.",
      },
      {
        label: "Dropshipping & e-commerce",
        href: "/dropshipping",
        description:
          "Stockage, préparation et expédition pour les boutiques en ligne.",
      },
      {
        label: "Tous les secteurs",
        href: "/secteurs",
        description:
          "Construction, mobilier, beauté, électronique, maison, textile…",
      },
    ],
  },

  {
    label: "Nos offres",
    href: "/offres",

    children: [
      {
        label: "Engins de chantier & manutention",
        href: "/engins",
        description:
          "Mini-pelles 1 t et 1,5 t, broyeurs radiocommandés, chariots élévateurs.",
      },
      {
        label: "Scooter électrique TailG X51",
        href: "/offres/scooter-electrique-tailg-x51-mobilite-urbaine",
        description: "Mobilité urbaine électrique.",
      },
      {
        label: "Canapés premium",
        href: "/offres/canapes-premium-familial-cuir-tissus",
        description: "Cuir ou tissu, à voir et essayer à l'entrepôt d'Escaudain.",
      },
      {
        label: "Ring de boxe escamotable",
        href: "/offres/ring-de-boxe-escamotable",
        description: "5 × 5 m, pliant sur roulettes, logo du club inclus.",
      },
      {
        label: "Toutes nos offres",
        href: "/offres",
        description: "Produits en stock et sur commande, prix affichés.",
      },
    ],
  },

  {
    label: "Accompagnement en Chine",
    href: "/accompagnement-chine",
  },

  {
    label: "Le Business Club",
    href: businessClubUrl,
  },

  {
    label: "À propos",
    href: "/a-propos",

    children: [
      {
        label: "Qui sommes-nous",
        href: "/a-propos",
        description: "PaxSolutio, entre Escaudain et la Chine.",
      },
      {
        label: "Avis clients",
        href: "/#avis",
        description: "Ce que disent nos clients sur Google.",
      },
      {
        label: "Avancement de mon projet",
        href: "/suivi",
        description: "Consulter les étapes et l’estimation renseignées par votre gestionnaire.",
      },
      {
        label: "Nouveautés & opportunités",
        href: "/nouveautes",
        description:
          "Actualités sourcing, opportunités produits, réglementation et contenus terrain.",
      },
      {
        label: "Guides import",
        href: "/ressources",
        description:
          "Trouver un fournisseur, calculer un coût d'import, Incoterms, contrôle avant expédition…",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Une question ? Écrivez-nous.",
      },
    ],
  },
];
