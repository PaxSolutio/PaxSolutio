/*
 * Modèles 3D affichés sur les fiches /offres/[slug] (visualiseur rotatif
 * avec points d'information). Fichiers dans /public/modeles-3d.
 *
 * Les modèles sont générés par IA à partir du visuel de la fiche : formes et
 * proportions sont indicatives. Pas de réalité augmentée « taille réelle »
 * tant que le modèle n'est pas à l'échelle exacte de la machine.
 *
 * position / normal : coordonnées dans le repère du fichier GLB.
 */

export type ModelHotspot = {
  id: string;
  title: string;
  text: string;
  position: string;
  normal: string;
};

export type ModelAnimation = {
  /** Nom du clip d'animation dans le GLB. */
  clip: string;
  /** Libellés du bouton : vers l'état final (replié) et retour. */
  forwardLabel: string;
  backwardLabel: string;
  /** Libellés des deux extrémités du curseur. */
  startLabel: string;
  endLabel: string;
};

export type OfferModel3D = {
  src: string;
  poster: string;
  alt: string;
  hotspots: ModelHotspot[];
  /** Titre de la section (par défaut « Faites-la tourner »). */
  heading?: string;
  /** Mention sous la vue (par défaut : modèle indicatif). */
  note?: string;
  animation?: ModelAnimation;
};

export const models3dBySlug: Record<string, OfferModel3D> = {
  "mini-pelle-1t-koop": {
    src: "/modeles-3d/minipelle-1t.glb",
    poster: "/modeles-3d/minipelle-1t-poster.webp",
    alt: "Mini-pelle 1 tonne avec cabine, modèle 3D à faire tourner",
    hotspots: [
      {
        id: "cabine",
        title: "Cabine fermée",
        text: "Vitrée sur tous les côtés, avec phares de travail sur le toit : on travaille au sec toute l'année.",
        position: "0.248m 0.301m 0.391m",
        normal: "0.04 0 1",
      },
      {
        id: "moteur",
        title: "Moteur diesel KOOP 192F",
        text: "Monocylindre refroidi par air, 7 kW (env. 9,5 ch) à 3 000 tr/min. Moteur Stage V.",
        position: "0.925m -0.241m 0.203m",
        normal: "0.94 0.34 -0.01",
      },
      {
        id: "bras",
        title: "Bras et hydraulique",
        text: "Profondeur de fouille 1,65 m, portée 2,85 m au sol. Circuit auxiliaire pour brise-roche, tarière ou pince.",
        position: "-0.597m 0.482m 0.019m",
        normal: "-0.83 -0.04 0.56",
      },
      {
        id: "godet",
        title: "Godet standard",
        text: "380 mm de large, 0,025 m³. Autres godets et accessoires en option.",
        position: "-0.896m -0.218m 0.064m",
        normal: "-0.52 0.48 0.71",
      },
      {
        id: "lame",
        title: "Lame bulldozer",
        text: "Pour remblayer et niveler. Levée 345 mm, profondeur 255 mm.",
        position: "-0.268m -0.839m 0.227m",
        normal: "-0.84 0.54 0.1",
      },
      {
        id: "chenilles",
        title: "Chenilles caoutchouc",
        text: "180 mm de large. Largeur hors tout 93 cm : la machine passe par la plupart des portails.",
        position: "0.196m -0.701m 0.409m",
        normal: "-0.01 0.03 1",
      },
      {
        id: "ce",
        title: "CE et Stage V",
        text: "Marquage CE et moteur Stage V. Déclaration de conformité remise avec la machine.",
        position: "0.451m -0.446m 0.389m",
        normal: "0 0 1",
      },
    ],
  },
  "minipelle-compacte-1t5": {
    src: "/modeles-3d/minipelle-1t5.glb",
    poster: "/modeles-3d/minipelle-1t5-poster.webp",
    alt: "Mini-pelle 1,5 tonne avec cabine, modèle 3D à faire tourner",
    hotspots: [
      {
        id: "cabine",
        title: "Cabine fermée",
        text: "Vitrée sur tous les côtés, avec phares de travail sur le toit : on travaille au sec toute l'année.",
        position: "0.248m 0.301m 0.391m",
        normal: "0.04 0 1",
      },
      {
        id: "moteur",
        title: "Moteur Kubota D722",
        text: "Kubota D722-E4B d'origine, diesel 3 cylindres refroidi par eau, 10,2 kW (15 ch) à 2 500 tr/min. Pièces disponibles dans tout le réseau Kubota.",
        position: "0.925m -0.241m 0.203m",
        normal: "0.94 0.34 -0.01",
      },
      {
        id: "bras",
        title: "Bras et hydraulique",
        text: "Fouille jusqu'à 1,80 m, rayon 2,35 m, déversement 2,10 m. Force 18 kN au godet, 11 kN au balancier, pression 18,2 MPa. Circuit auxiliaire pour brise-roche, tarière ou pince.",
        position: "-0.597m 0.482m 0.019m",
        normal: "-0.83 -0.04 0.56",
      },
      {
        id: "godet",
        title: "3 accessoires inclus",
        text: "Au choix : godets de la largeur voulue, dent ripper ou brise-roche hydraulique (BRH). Tarière, pince de tri et godet de curage en option.",
        position: "-0.896m -0.218m 0.064m",
        normal: "-0.52 0.48 0.71",
      },
      {
        id: "lame",
        title: "Lame bulldozer",
        text: "Lame avant pour remblayer et niveler. Garde au sol de 380 mm.",
        position: "-0.268m -0.839m 0.227m",
        normal: "-0.84 0.54 0.1",
      },
      {
        id: "chenilles",
        title: "Chenilles caoutchouc",
        text: "200 mm de large, 1,30 m d'appui au sol, pente jusqu'à 35°. Largeur 94 cm : la machine passe par la plupart des portails.",
        position: "0.196m -0.701m 0.409m",
        normal: "-0.01 0.03 1",
      },
      {
        id: "ce",
        title: "CE, Stage V et garantie",
        text: "Marquage CE et moteur Stage V, certificats disponibles avant achat. Garantie 2 ans, plus 1 an offert sur la structure.",
        position: "0.451m -0.446m 0.389m",
        normal: "0 0 1",
      },
    ],
  },
  "ring-de-boxe-escamotable": {
    src: "/modeles-3d/ring-escamotable.glb",
    poster: "/modeles-3d/ring-escamotable-poster.webp",
    alt: "Ring de boxe escamotable 5 × 5 m, modèle 3D animé : il se replie et se déplie",
    heading: "Faites-le tourner, repliez-le",
    note: "Modèle 3D schématique : l'animation montre le principe du repliage, le mécanisme réel peut différer.",
    animation: {
      clip: "repliage",
      forwardLabel: "Replier le ring",
      backwardLabel: "Déplier le ring",
      startLabel: "Installé",
      endLabel: "Replié",
    },
    hotspots: [
      {
        id: "coins",
        title: "Coins avec le logo du club",
        text: "4 coussins d'angle avec le logo de votre club, inclus dans le prix. Logo au centre du tapis possible sur devis.",
        position: "-2.36m 0.9m -2.36m",
        normal: "0.7 0 0.7",
      },
      {
        id: "cordes",
        title: "4 cordes gainées",
        text: "Rouge, blanc, blanc, bleu : cordes gainées avec 16 tendeurs et leurs 16 protections.",
        position: "0m 0.9m -2.5m",
        normal: "0 0 -1",
      },
      {
        id: "structure",
        title: "Structure acier sur roulettes",
        text: "Pas besoin d'estrade : le ring repose directement sur le sol de la salle, stabilisé par ses renforts d'angle. Environ 500 kg, il se déplace sur ses roulettes.",
        position: "2.89m 0.06m 2.89m",
        normal: "0.6 0.5 0.6",
      },
      {
        id: "tapis",
        title: "Tapis de sol 30 mm",
        text: "Roll mat de 30 mm d'épaisseur. Il se roule pour le rangement.",
        position: "1.4m 0.035m 1.2m",
        normal: "0 1 0",
      },
      {
        id: "repli",
        title: "Barres articulées",
        text: "Les barres au sol des deux côtés se plient en leur milieu : le ring se replie sur lui-même, environ 1 m d'épaisseur sur la longueur d'un côté. Installation en 1 heure à 3 ou 4 personnes.",
        position: "-2.5m 0.13m 0m",
        normal: "-0.9 0.4 0",
      },
      {
        id: "tailles",
        title: "Trois tailles",
        text: "5 × 5 m avec une surface de combat de 4 × 4 m (prix affiché). Aussi en 4 × 4 m (surface 3 × 3 m) et 6 × 6 m, sur devis.",
        position: "2.5m 1.42m 2.5m",
        normal: "0.7 0.4 0.7",
      },
    ],
  },
};
