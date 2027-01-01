import type { Metadata } from "next";
import "@/styles/site/solutions.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/solutions";

/* Page Solutions du nouveau design (piste Vitrine validée). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Solutions Sourcing, Import & Supply Chain",
  description:
    "Découvrez les solutions PaxSolutio pour le sourcing en Chine, la recherche fournisseurs, le développement produit, le contrôle qualité, l'automobile, la logistique et le fulfillment.",

  alternates: {
    canonical: "/solutions",
  },

  openGraph: {
    title: "Solutions Sourcing, Import & Supply Chain | PaxSolutio",
    description:
      "Recherche fournisseurs, sourcing, contrôle qualité, automobile, développement produit, logistique et fulfillment pour vos projets d'import.",
    url: "/solutions",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="solutions" before={PRE["solutions"]} scripts={[{ src: "/site/solutions/app.js" }]} data={{ __VUE: "solutions" }} />
    </>
  );
}
