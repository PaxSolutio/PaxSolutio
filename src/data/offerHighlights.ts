/*
 * Texte sous le prix et pastilles des fiches /offres/[slug] pour les produits
 * vendus depuis notre stock (prix ferme, livraison incluse dans un rayon).
 * Les autres fiches gardent le texte générique « tarif indicatif » du sourcing.
 */

export type OfferHighlight = {
  icon: "truck" | "shield" | "document" | "tools";
  label: string;
  value: string;
};

export type OfferHighlights = {
  priceNote: string;
  badges: OfferHighlight[];
};

export const offerHighlightsBySlug: Record<string, OfferHighlights> = {
  "minipelle-compacte-1t5": {
    priceNote:
      "Prix ferme pour la configuration décrite ci-dessous, 3 accessoires inclus. Livraison offerte jusqu'à 150 km ; au-delà, le transport est chiffré dans votre devis.",
    badges: [
      { icon: "truck", label: "Livraison", value: "Offerte jusqu'à 150 km" },
      { icon: "shield", label: "Garantie", value: "2 ans constructeur" },
      { icon: "document", label: "Certificats", value: "CE et Stage V avant achat" },
    ],
  },
  "ring-de-boxe-escamotable": {
    priceNote:
      "Prix ferme pour le ring 5 × 5 m complet : structure, cordes, coins avec logo et tapis 30 mm. Livraison et montage offerts jusqu'à 150 km ; au-delà, chiffrés dans votre devis.",
    badges: [
      { icon: "truck", label: "Livraison", value: "Offerte jusqu'à 150 km" },
      { icon: "tools", label: "Montage", value: "Inclus jusqu'à 150 km" },
      { icon: "shield", label: "Garantie", value: "2 ans constructeur" },
    ],
  },
};
