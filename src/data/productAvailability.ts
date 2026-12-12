/**
 * Disponibilité déclarée à Google (onglet Shopping) pour chaque fiche /offres.
 * À METTRE À JOUR quand un produit passe en stock ou sur commande.
 *
 * - "en-stock" : livrable tout de suite ;
 * - "sur-commande" : arrivage par conteneur, délai indiqué dans `delai`.
 * La mini-pelle suit automatiquement le stock de l'offre complète
 * (src/data/grandSlam.ts) et n'a pas besoin d'être listée ici.
 * Un produit absent de cette liste n'a pas de disponibilité déclarée.
 */
export type ProductAvailability = {
  statut: "en-stock" | "sur-commande";
  /** Délai de livraison maximum, en jours, si connu. */
  delaiMaxJours?: number;
};

export const productAvailabilityBySlug: Record<string, ProductAvailability> = {
  // "ring-de-boxe-escamotable": { statut: "en-stock" },
  // "chariot-elevateur-2-tonnes": { statut: "sur-commande", delaiMaxJours: 60 },
};
