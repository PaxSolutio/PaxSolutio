import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page livraison-retours du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Livraison, rétractation et retours",
  description:
    "Livraison offerte dans le Nord, le Pas-de-Calais, la Somme et l'Aisne, frais sur devis ailleurs. Droit de rétractation de 14 jours pour les particuliers, garanties et retours.",
  alternates: { canonical: "/livraison-retours" },
  openGraph: {
    title: "Livraison, rétractation et retours | PaxSolutio",
    description: "Zones et frais de livraison, droit de rétractation, garanties et retours.",
    url: "/livraison-retours",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["livraison-retours"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "livraison-retours" }} />
    </>
  );
}
