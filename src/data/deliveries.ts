/*
 * Photos et vidéos réelles de machines PaxSolutio, affichées dans la section
 * « Nos livraisons » des fiches /offres/[slug].
 *
 * Fichiers dans /public/livraisons. Plaques d'immatriculation floutées ;
 * aucune personne identifiable sans son accord.
 * Les légendes ne citent ni ville ni client tant qu'ils n'ont pas donné leur accord.
 */

export type DeliveryMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  width: number;
  height: number;
  caption: string;
  date: string;
};

const miniPelle15P: DeliveryMedia[] = [
  {
    type: "video",
    src: "/livraisons/livraison-essai.mp4",
    poster: "/livraisons/livraison-essai.jpg",
    width: 720,
    height: 1280,
    caption: "Essai de la mini-pelle 15P avant sa remise au client",
    date: "Novembre 2026",
  },
  {
    type: "video",
    src: "/livraisons/livraison-sortie.mp4",
    poster: "/livraisons/livraison-sortie.jpg",
    width: 720,
    height: 1280,
    caption: "Sortie d'une mini-pelle 15P de notre entrepôt",
    date: "Août 2026",
  },
  {
    type: "image",
    src: "/livraisons/livraison-remorque.jpg",
    width: 1050,
    height: 1400,
    caption: "Mini-pelle 15P chargée sur la remorque d'un client",
    date: "Août 2026",
  },
  {
    type: "video",
    src: "/livraisons/livraison-chargement-10d.mp4",
    poster: "/livraisons/livraison-chargement-10d.jpg",
    width: 720,
    height: 1280,
    caption: "Mini-pelle 10D chargée sur la remorque d'un client",
    date: "Août 2026",
  },
  {
    type: "image",
    src: "/livraisons/livraison-accessoires.jpg",
    width: 1050,
    height: 1866,
    caption: "Mini-pelle 15P préparée avec ses accessoires avant livraison",
    date: "Août 2026",
  },
  {
    type: "video",
    src: "/livraisons/livraison-arrivage.mp4",
    poster: "/livraisons/livraison-arrivage.jpg",
    width: 720,
    height: 960,
    caption: "Arrivage de mini-pelles 15P dans notre entrepôt",
    date: "Juillet 2026",
  },
];

/** Médias par slug de fiche (/offres/[slug]). */
export const deliveryMediaBySlug: Record<string, DeliveryMedia[]> = {
  "minipelle-compacte-1t5": miniPelle15P,
};
