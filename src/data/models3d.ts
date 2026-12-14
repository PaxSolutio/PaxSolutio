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

export type OfferModel3D = {
  src: string;
  poster: string;
  alt: string;
  hotspots: ModelHotspot[];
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
};
