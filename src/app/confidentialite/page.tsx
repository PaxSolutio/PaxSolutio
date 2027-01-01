import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page confidentialite du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de PaxSolutio : collecte, utilisation, conservation et protection des données personnelles.",

  alternates: {
    canonical: "/confidentialite",
  },

  openGraph: {
    title: "Politique de confidentialité | PaxSolutio",
    description:
      "Informations sur la collecte, l'utilisation et la protection des données personnelles sur le site PaxSolutio.",
    url: "/confidentialite",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["confidentialite"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "confidentialite" }} />
    </>
  );
}
