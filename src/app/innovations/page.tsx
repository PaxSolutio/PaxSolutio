import type { Metadata } from "next";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@/styles/site/innovations.css";
import SitePage from "@/components/site/SitePage";
import { INNOVATIONS_AVANT_PIED } from "@/content/site/innovations";

export const metadata: Metadata = {
  title: "Machines innovantes pour le chantier, l’atelier et le terrain",
  description: "Neuf machines innovantes importées par PaxSolutio pour gagner du temps sur le chantier, à l’atelier et sur le terrain. Tarif revendeur dès deux machines.",
  alternates: { canonical: "/innovations" },
  openGraph: {
    title: "Machines innovantes pour le chantier, l’atelier et le terrain | PaxSolutio",
    description: "Neuf machines innovantes importées par PaxSolutio pour gagner du temps sur le chantier, à l’atelier et sur le terrain. Tarif revendeur dès deux machines.",
    url: "/innovations",
  },
};

export default function InnovationsPage() {
  return <SitePage slug="innovations" before={INNOVATIONS_AVANT_PIED} scripts={[{ src: "/site/innovations/app.js", module: true }]} />;
}
