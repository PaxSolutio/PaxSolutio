import type { Metadata } from "next";
import "@fontsource/hanken-grotesk/latin-300.css";
import "@fontsource/hanken-grotesk/latin-400.css";
import "@fontsource/hanken-grotesk/latin-500.css";
import "@fontsource/hanken-grotesk/latin-600.css";
import "@fontsource/hanken-grotesk/latin-700.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import "@fontsource/inter-tight/latin-600.css";
import "@fontsource/inter-tight/latin-700.css";
import "@/styles/site/sourcing-automobile.css";
import SitePage from "@/components/site/SitePage";
import { SOURCING_AUTOMOBILE_AVANT_PIED } from "@/content/site/sourcing-automobile";

export const metadata: Metadata = {
  title: "Sourcing Automobile Chine & Import de Véhicules",
  description:
    "PaxSolutio accompagne les professionnels dans le sourcing automobile en Chine : recherche de véhicules, vérification, négociation, export et logistique internationale.",

  alternates: {
    canonical: "/sourcing-automobile",
  },

  openGraph: {
    title: "Sourcing Automobile Chine & Import de Véhicules | PaxSolutio",
    description:
      "Recherche de véhicules en Chine, vérification, négociation, organisation de l'export et transport international vers votre marché.",
    url: "/sourcing-automobile",
  },
};

export default function SourcingAutomobilePage() {
  return <SitePage slug="sourcing-automobile" before={SOURCING_AUTOMOBILE_AVANT_PIED} scripts={[{ src: "/site/sourcing-automobile/app.js", module: true }]} />;
}
