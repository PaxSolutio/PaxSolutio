import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Liste des guides gratuits du nouveau design. Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Guides gratuits pour importer de Chine",
  description: "Trois guides PDF gratuits pour importer de Chine : les 8 étapes, trouver un fournisseur, la carte des villes-usines.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides gratuits pour importer de Chine | PaxSolutio",
    description: "Trois guides PDF gratuits pour importer de Chine : les 8 étapes, trouver un fournisseur, la carte des villes-usines.",
    url: "/guides",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["guides"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "guides" }} />
    </>
  );
}
