import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page contact du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Contact | Projet de Sourcing & Import",
  description:
    "Contactez PaxSolutio pour présenter votre projet de sourcing, recherche fournisseur, import automobile, contrôle qualité, logistique ou e-commerce.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact | Projet de Sourcing & Import | PaxSolutio",
    description:
      "Présentez votre projet à PaxSolutio : sourcing, fournisseurs, automobile, contrôle qualité, logistique et solutions e-commerce.",
    url: "/contact",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["contact"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "contact" }} />
    </>
  );
}
