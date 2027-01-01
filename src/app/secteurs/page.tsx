import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page secteurs du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Sourcing par Secteur en Chine & Solutions d'Import",
  description:
    "Découvrez les secteurs accompagnés par PaxSolutio pour le sourcing en Chine : automobile, machines, mobilier, beauté, électronique, textile, maison et e-commerce.",

  alternates: {
    canonical: "/secteurs",
  },

  openGraph: {
    title: "Sourcing par Secteur en Chine | PaxSolutio",
    description:
      "Automobile, machines, mobilier, beauté, électronique, textile, maison et e-commerce : découvrez nos solutions de sourcing et d'importation par secteur.",
    url: "/secteurs",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["secteurs"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "secteurs" }} />
    </>
  );
}
