import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page a-propos du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "À propos | Sourcing & Import International",
  description:
    "Découvrez PaxSolutio, son implantation entre la France et la Chine, son réseau fournisseurs et son approche du sourcing, du contrôle qualité et de la logistique internationale.",

  alternates: {
    canonical: "/a-propos",
  },

  openGraph: {
    title: "À propos de PaxSolutio | Sourcing & Import International",
    description:
      "Découvrez l'approche PaxSolutio pour accompagner les entreprises dans leurs projets de sourcing, d'importation, de contrôle qualité et de logistique internationale.",
    url: "/a-propos",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["a-propos"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "a-propos" }} />
    </>
  );
}
