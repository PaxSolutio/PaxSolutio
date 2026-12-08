/*
 * Preuves affichées sur la page d'accueil (section « Ils nous font confiance »).
 *
 * Pour ajouter une livraison : déposer la photo dans /public/livraisons/
 * puis ajouter une entrée dans `deliveries`.
 * Pour ajouter un avis : ajouter une entrée dans `testimonials`
 * (uniquement des avis réels, avec l'accord du client).
 *
 * Tant que les listes sont vides, les blocs correspondants ne s'affichent pas.
 */

export type Delivery = {
  image: string;
  title: string;
  place: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  company?: string;
};

export const deliveries: Delivery[] = [];

export const testimonials: Testimonial[] = [];

/** Lien vers la fiche Google (avis clients), à renseigner quand elle existe. */
export const googleReviewsUrl = "";

export const commitments = [
  {
    title: "Contrôle avant départ",
    text: "Machine, documents et options vérifiés avant le chargement.",
  },
  {
    title: "Devis sans zone grise",
    text: "Machine, transport, douane et livraison chiffrés poste par poste.",
  },
  {
    title: "Interlocuteur en France",
    text: "Un interlocuteur basé à Escaudain (Hauts-de-France), du devis au suivi après livraison.",
  },
  {
    title: "Présence en Chine",
    text: "Visites et audits d'usine, négociation et contrôle sur place.",
  },
];
