/*
 * Guides gratuits, remis contre un prénom et une adresse e-mail.
 * Les PDF sont dans public/guides/.
 */
export type Guide = {
  slug: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  pdf: string;
  pages: number;
  points: string[];
};

export const guides: Guide[] = [
  {
    slug: "importer-de-chine",
    title: "De l’usine à ta porte",
    subtitle: "Le guide pour importer de Chine en 8 étapes, sans te faire piéger.",
    metaTitle: "Guide gratuit : importer de Chine en 8 étapes",
    metaDescription:
      "Guide gratuit PDF : les 8 étapes pour importer de Chine, du cahier des charges à la livraison. Vérifier un fournisseur, payer en sécurité, Incoterms, douane, TVA et checklist.",
    pdf: "/guides/guide-importer-de-chine-paxsolutio.pdf",
    pages: 7,
    points: [
      "Écrire un cahier des charges qui donne un vrai prix",
      "Vérifier une usine : licence, registre, compte bancaire",
      "Payer en sécurité : acompte, solde, échantillon",
      "Choisir le transport et l’Incoterm (EXW, FOB, CIF, DDP)",
      "Douane, normes CE et TVA d’import",
      "Calculer ton vrai coût de revient, et la checklist avant de payer",
    ],
  },
  {
    slug: "trouver-un-fournisseur",
    title: "Comment un sourceur trouve ton fournisseur",
    subtitle: "Où il cherche, comment il trie, et les 3 questions à poser dès le premier échange.",
    metaTitle: "Guide gratuit : comment trouver un fournisseur en Chine",
    metaDescription:
      "Guide gratuit PDF : les 4 endroits où un sourceur cherche, les 3 filtres qui font le tri entre usine et revendeur, et les 3 questions à poser à un fournisseur chinois.",
    pdf: "/guides/guide-trouver-un-fournisseur-paxsolutio.pdf",
    pages: 3,
    points: [
      "Les 4 endroits où un sourceur cherche",
      "Usine ou revendeur : les 3 filtres qui font le tri",
      "Les 3 questions qui démasquent un revendeur",
      "Ce qu’on ne peut pas faire depuis la France",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
