import type { Metadata } from "next";
import "@fontsource/sofia-sans-condensed/latin-600.css";
import "@fontsource/sofia-sans-condensed/latin-700.css";
import "@fontsource/sofia-sans-condensed/latin-800.css";
import "@fontsource/sofia-sans-extra-condensed/latin-700-italic.css";
import "@fontsource/sofia-sans-extra-condensed/latin-800-italic.css";
import "@fontsource/sofia-sans-extra-condensed/latin-900-italic.css";
import "@fontsource/sofia-sans/latin-300.css";
import "@fontsource/sofia-sans/latin-400.css";
import "@fontsource/sofia-sans/latin-500.css";
import "@fontsource/sofia-sans/latin-600.css";
import "@fontsource/sofia-sans/latin-700.css";
import "@/styles/site/deux-roues.css";
import SitePage from "@/components/site/SitePage";
import { DEUX_ROUES_AVANT_PIED } from "@/content/site/deux-roues";

export const metadata: Metadata = {
  title: "Deux-roues électriques : scooters et motos TAILG, Surron, Talaria",
  description: "TAILG, Surron, Talaria : neuf deux-roues électriques à comparer. Choisissez le modèle et la couleur, puis demandez votre prix.",
  alternates: { canonical: "/deux-roues" },
  openGraph: {
    title: "Deux-roues électriques : scooters et motos TAILG, Surron, Talaria | PaxSolutio",
    description: "TAILG, Surron, Talaria : neuf deux-roues électriques à comparer. Choisissez le modèle et la couleur, puis demandez votre prix.",
    url: "/deux-roues",
  },
};

export default function DeuxRouesPage() {
  return <SitePage slug="deux-roues" before={DEUX_ROUES_AVANT_PIED} scripts={[{ src: "/site/deux-roues/app.js", module: true }]} />;
}
