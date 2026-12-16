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

export const deliveries: Delivery[] = [
  {
    image: "/livraisons/livraison-remorque.jpg",
    title: "Mini-pelle 15P chargée chez un client",
    place: "Août 2026",
  },
  {
    image: "/livraisons/ring-installe-club.jpg",
    title: "Ring 5 × 5 m installé dans un club",
    place: "Livraison et montage inclus",
  },
  {
    image: "/livraisons/livraison-accessoires.jpg",
    title: "Mini-pelle préparée avec ses accessoires",
    place: "Août 2026",
  },
];

/*
 * Avis publiés par nos clients sur notre fiche Google (5/5).
 * Texte repris tel quel ; prénom et initiale du nom seulement.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Vraiment très sérieux et professionnel, réactif et à l'écoute du client, je recommande Paxsolutio.",
    author: "Valentin O.",
    company: "Avis Google · 5/5 · décembre 2026",
  },
  {
    quote:
      "Transaction passé sans accrocs, j'ai commandé un pelleteuse de 1T et l'ait reçu dans les temps, avec la personnalisation souhaité, très professionnel",
    author: "Dylan P.",
    company: "Avis Google · 5/5 · décembre 2026",
  },
  {
    quote:
      "Nous avons effectué un achat assez important nous sommes hyper satisfait tant du professionnalisme que de la qualité de notre achat ainsi que du délai. Vous êtes a l'écoute, nous repasserons par vous c'est sur !",
    author: "Sherazade",
    company: "Avis Google · 5/5 · décembre 2026",
  },
  {
    quote:
      "Merci pour votre professionnalisme et vos efficacité à rebondir à toutes éventualités et contraintes dues aux aléas du transport. Je recommande vivement et ce les yeux fermés.",
    author: "Aziza A.",
    company: "Avis Google · 5/5 · novembre 2026",
  },
  {
    quote: "À l'écoute et répond totalement à nos besoins.",
    author: "Gwenaelle S.",
    company: "Avis Google · 5/5 · août 2026",
  },
  {
    quote: "Du très sérieux !!",
    author: "Anthony S.",
    company: "Avis Google · 5/5 · août 2026",
  },
];

/**
 * Note et nombre d'avis de la fiche Google (relevés le 16 décembre 2026).
 * À mettre à jour à chaque nouvel avis.
 */
export const googleRating = { value: "5/5", count: 7 };

/** Avis mis en avant dans le haut de page (orthographe légèrement corrigée). */
export const heroTestimonial = {
  quote:
    "Transaction passée sans accroc : j'ai commandé une pelleteuse de 1 t et je l'ai reçue dans les temps, avec la personnalisation souhaitée. Très professionnel.",
  author: "Dylan P.",
  meta: "Avis Google 5/5 · décembre 2026",
};

/** Fiche Google de PaxSolutio (avis clients). */
export const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=PaxSolutio%20Escaudain";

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
