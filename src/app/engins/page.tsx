import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@/styles/site/engins.css";
import SitePage from "@/components/site/SitePage";
import { ENGINS_AVANT_PIED } from "@/content/site/engins";

// Titre et description conservés à l'identique (référencement).
export const metadata: Metadata = {
  title: "Engins de chantier & manutention en import direct",
  description:
    "Mini-pelles, chariots élévateurs, broyeurs radiocommandés et engins de manutention importés en direct, contrôlés avant départ et livrés sur votre site. Devis détaillé, interlocuteur en France.",
  alternates: { canonical: "/engins" },
  openGraph: {
    title: "Engins de chantier & manutention en import direct | PaxSolutio",
    description: "Mini-pelles, chariots élévateurs et engins de manutention importés en direct et livrés sur votre site.",
    url: "/engins",
  },
};

export default function EnginsPage() {
  return <SitePage slug="engins" before={ENGINS_AVANT_PIED} scripts={[{ src: "/site/engins/app.js", module: true }]} />;
}
