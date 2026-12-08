/*
 * Offre « grand chelem » (n°17) : bonus chiffrés, livraison garantie,
 * garantie renforcée, stock réel.
 *
 * À METTRE À JOUR à chaque vente ou arrivage : `stock` (et `updatedAt`).
 * Un compteur faux fait perdre toute crédibilité à l'offre.
 */

export type GrandSlamPillar = {
  icon: "bucket" | "truck" | "shield" | "check";
  title: string;
  value?: string;
  text: string;
};

export type GrandSlamOffer = {
  kicker: string;
  title: string;
  pillars: GrandSlamPillar[];
  stock: {
    available: number;
    nextQuantity: number;
    nextArrival: string;
    /** Date de la dernière mise à jour du stock (AAAA-MM-JJ). */
    updatedAt: string;
  };
  conditions: string;
};

/** Prix de vente séparé d'un godet chez PaxSolutio (sert à chiffrer le bonus). */
const BUCKET_PRICE = 150;

export const grandSlamBySlug: Record<string, GrandSlamOffer> = {
  "minipelle-compacte-1t5": {
    kicker: "Offre complète mini-pelle 1,5 t",
    title: "Tout est inclus, et c'est écrit.",
    pillars: [
      {
        icon: "bucket",
        title: "3 godets au choix inclus",
        value: `${BUCKET_PRICE * 3} € de godets`,
        text: `Tranchée, terrassement ou curage : vous choisissez vos 3 largeurs. Valeur : ${BUCKET_PRICE} € le godet, notre prix de vente séparé.`,
      },
      {
        icon: "truck",
        title: "Livraison garantie",
        value: "7 jours ouvrés",
        text: "En stock : livrée sous 7 jours ouvrés. Sur commande : 60 jours maximum. Si le délai n'est pas tenu, un 4e godet vous est offert.",
      },
      {
        icon: "shield",
        title: "3 ans sur la structure",
        value: "2 ans + 1 an offert",
        text: "2 ans de garantie constructeur sur toute la machine, plus 1 an offert par PaxSolutio sur le châssis, la flèche et le balancier.",
      },
      {
        icon: "check",
        title: "Essai à la livraison",
        value: "Sans frais si non conforme",
        text: "La machine est démarrée et essayée devant vous. Si elle ne correspond pas à la fiche, vous refusez la livraison, sans frais.",
      },
    ],
    stock: {
      available: 2,
      nextQuantity: 6,
      nextArrival: "janvier 2027",
      updatedAt: "2026-12-08",
    },
    conditions:
      "Livraison offerte et délais garantis jusqu'à 150 km, comptés à partir de la commande confirmée. Au-delà de 150 km, transport et délai sont précisés dans votre devis.",
  },
};
