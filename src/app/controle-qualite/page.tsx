import type { Metadata } from "next";
import "@/styles/site/chine.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/chine";

/* Page controle-qualite du nouveau design (pages Chine validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Contrôle Qualité Chine & Audit Fournisseur",
  description:
    "PaxSolutio accompagne les entreprises dans le contrôle qualité en Chine : vérification fournisseur, audit usine, inspection avant expédition et rapport de contrôle.",

  alternates: {
    canonical: "/controle-qualite",
  },

  openGraph: {
    title: "Contrôle Qualité Chine & Audit Fournisseur | PaxSolutio",
    description:
      "Inspection qualité, vérification fournisseur et audit usine en Chine avant expédition de vos marchandises.",
    url: "/controle-qualite",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Quand faut-il faire une inspection ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Avant une premi\u00e8re commande, on v\u00e9rifie le fournisseur ou on audite l\u2019usine. Pendant la production, on d\u00e9tecte les \u00e9carts t\u00f4t. Avant l\u2019exp\u00e9dition, on contr\u00f4le la marchandise termin\u00e9e.\"}}, {\"@type\": \"Question\", \"name\": \"Que contient le rapport ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Les contr\u00f4les r\u00e9alis\u00e9s, les quantit\u00e9s v\u00e9rifi\u00e9es, des photos, les mesures et les \u00e9carts observ\u00e9s par rapport \u00e0 vos crit\u00e8res.\"}}, {\"@type\": \"Question\", \"name\": \"Qui d\u00e9finit les crit\u00e8res de contr\u00f4le ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Vous, avec nous : on part de votre cahier des charges, du produit, du march\u00e9 vis\u00e9 et des principaux risques identifi\u00e9s.\"}}, {\"@type\": \"Question\", \"name\": \"Combien co\u00fbte un contr\u00f4le qualit\u00e9 ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Sur devis, selon le type de contr\u00f4le, la ville du fournisseur et la quantit\u00e9 \u00e0 v\u00e9rifier. R\u00e9ponse sous 12 h.\"}}]}" }} />
      <SitePage slug="chine" before={PRE["controle"]} scripts={[{ src: "/site/chine/app.js" }]} data={{ __VUE: "controle" }} />
    </>
  );
}
