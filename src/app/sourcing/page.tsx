import type { Metadata } from "next";
import "@/styles/site/sourcing.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/sourcing";

/* Page Sourcing du nouveau design (piste Sillage validée). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Sourcing Chine & Recherche Fournisseurs",
  description:
    "PaxSolutio accompagne les entreprises dans le sourcing en Chine : recherche et qualification de fournisseurs, négociation, échantillonnage, contrôle qualité et logistique.",

  alternates: {
    canonical: "/sourcing",
  },

  openGraph: {
    title: "Sourcing Chine & Recherche Fournisseurs | PaxSolutio",
    description:
      "Recherche de fabricants, qualification fournisseurs, négociation, contrôle qualité et accompagnement import depuis la Chine.",
    url: "/sourcing",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="sourcing" before={PRE["sourcing"]} scripts={[{ src: "/site/sourcing/app.js" }]} data={{ __VUE: "sourcing" }} />
    </>
  );
}
