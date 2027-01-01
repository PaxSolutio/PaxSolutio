import type { Metadata } from "next";
import "@/styles/site/chine.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/chine";

/* Page fournisseurs du nouveau design (pages Chine validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Recherche de Fournisseurs Chine & Fabricants",
  description:
    "PaxSolutio accompagne les entreprises dans la recherche de fournisseurs et fabricants en Chine : présélection, vérification, comparaison et qualification selon vos critères.",

  alternates: {
    canonical: "/fournisseurs",
  },

  openGraph: {
    title: "Recherche de Fournisseurs Chine & Fabricants | PaxSolutio",
    description:
      "Identification et qualification de fournisseurs chinois, fabricants et partenaires industriels adaptés à votre projet.",
    url: "/fournisseurs",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Combien co\u00fbte une recherche de fournisseurs ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"L\u2019\u00e9tude d\u00e9marre d\u00e8s 49,99 \u20ac, selon la taille du projet. Si vous commandez, elle est d\u00e9duite de la commission de sourcing ; si aucune usine ne convient, elle est rembours\u00e9e.\"}}, {\"@type\": \"Question\", \"name\": \"En combien de temps recevez-vous des fournisseurs ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Les r\u00e9sultats de l\u2019\u00e9tude arrivent sous 7 jours, avec une shortlist de fabricants compar\u00e9s sur vos crit\u00e8res.\"}}, {\"@type\": \"Question\", \"name\": \"Travaillez-vous avec des fabricants ou des revendeurs ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On cherche les fabricants qui produisent r\u00e9ellement votre produit, dans le bassin industriel concern\u00e9, et on \u00e9carte les interm\u00e9diaires quand ils n\u2019apportent rien.\"}}, {\"@type\": \"Question\", \"name\": \"Y a-t-il un budget minimum ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Oui : 1 000 \u20ac de commande. En dessous, les frais de transport et de d\u00e9douanement p\u00e8sent trop lourd sur le prix unitaire.\"}}, {\"@type\": \"Question\", \"name\": \"Pouvez-vous aussi g\u00e9rer la suite ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Oui : n\u00e9gociation, \u00e9chantillons, contr\u00f4le qualit\u00e9 et organisation du transport jusqu\u2019en France ou en Belgique.\"}}]}" }} />
      <SitePage slug="chine" before={PRE["fournisseurs"]} scripts={[{ src: "/site/chine/app.js" }]} data={{ __VUE: "fournisseurs" }} />
    </>
  );
}
