import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page ressources du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Guides Sourcing Chine, Import & Logistique",

  description:
    "Guides pratiques sur le sourcing en Chine, la recherche fournisseurs, les Incoterms, le coût d'importation, le contrôle qualité, l'automobile et la logistique internationale.",

  alternates: {
    canonical: "/ressources",
  },

  openGraph: {
    title: "Guides Sourcing Chine, Import & Logistique",
    description:
      "Comprenez le sourcing en Chine, les fournisseurs, l'importation, les Incoterms, le contrôle qualité et la logistique grâce aux guides PaxSolutio.",
    url: "/ressources",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE[""]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "" }} />
    </>
  );
}
