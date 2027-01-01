import type { Metadata } from "next";
import "@/styles/site/chine.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/chine";

/* Page developpement-produit du nouveau design (pages Chine validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Développement Produit en Chine | OEM, ODM & Private Label",
  description:
    "PaxSolutio accompagne les entreprises dans le développement de produits en Chine : OEM, ODM, Private Label, personnalisation, packaging, échantillons et recherche fabricant.",

  alternates: {
    canonical: "/developpement-produit",
  },

  openGraph: {
    title:
      "Développement Produit en Chine | OEM, ODM & Private Label | PaxSolutio",
    description:
      "Développement et personnalisation de produits en Chine : OEM, ODM, Private Label, packaging, échantillons et accompagnement fabricant.",
    url: "/developpement-produit",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Quelle diff\u00e9rence entre OEM et ODM ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"En OEM, l\u2019usine fabrique selon vos plans et sp\u00e9cifications. En ODM, on part d\u2019un mod\u00e8le existant de l\u2019usine, adapt\u00e9 \u00e0 votre marque et \u00e0 votre march\u00e9.\"}}, {\"@type\": \"Question\", \"name\": \"Qu\u2019est-ce que le private label ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Un produit existant personnalis\u00e9 \u00e0 votre marque : logo, couleurs, packaging, accessoires et notice.\"}}, {\"@type\": \"Question\", \"name\": \"Faut-il toujours un \u00e9chantillon ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Presque toujours : c\u2019est le moment de v\u00e9rifier le produit et de demander des ajustements avant de lancer la production.\"}}, {\"@type\": \"Question\", \"name\": \"Je n\u2019ai qu\u2019une id\u00e9e, est-ce suffisant ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Oui. Envoyez-nous votre id\u00e9e, des photos ou des r\u00e9f\u00e9rences : on structure le cahier des charges avec vous.\"}}]}" }} />
      <SitePage slug="chine" before={PRE["developpement"]} scripts={[{ src: "/site/chine/app.js" }]} data={{ __VUE: "developpement" }} />
    </>
  );
}
