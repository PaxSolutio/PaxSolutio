/**
 * Disponibilité déclarée à Google (onglet Shopping) pour chaque fiche /offres.
 * À METTRE À JOUR quand un produit passe en stock ou sur commande.
 *
 * Règle (décision propriétaire, 13 déc. 2026) : tout est SUR COMMANDE, livré
 * sous 60 jours maximum, sauf les produits listés ici comme « en-stock ».
 * La mini-pelle 1,5 t suit automatiquement le stock de l'offre complète
 * (src/data/grandSlam.ts) et n'a pas besoin d'être listée.
 *
 * Mini-pelles 1 t moteur Koop et moissonneuses : en stock. Ajouter leur
 * adresse (slug) ci-dessous dès que leurs fiches sont publiées.
 */
export type ProductAvailability = {
  statut: "en-stock" | "sur-commande";
};

/** Délai maximum d'un produit sur commande, affiché sur l'offre complète. */
export const ON_ORDER_MAX_DAYS = 60;

export const productAvailabilityBySlug: Record<string, ProductAvailability> = {
  "canapes-premium-familial-cuir-tissus": { statut: "en-stock" },
  // "mini-pelle-1t-koop": { statut: "en-stock" },
  // "moissonneuse-...": { statut: "en-stock" },
};

/**
 * Offres exclues du flux Google Merchant Center (/flux-google.xml).
 * Google n'accepte pas les véhicules à moteur destinés à la route (voitures,
 * scooters, cyclomoteurs) dans l'onglet Shopping : ils seraient refusés.
 * Les fiches restent visibles sur le site.
 */
export const googleFeedExcludedSlugs = [
  "byd-seal-5-dmi",
  "scooter-electrique-tailg-x51-mobilite-urbaine",
];
