import type { Metadata } from "next";
import "@fontsource/urbanist/latin-300.css";
import "@fontsource/urbanist/latin-400.css";
import "@fontsource/urbanist/latin-500.css";
import "@fontsource/urbanist/latin-600.css";
import "@/styles/site/maisons.css";
import SitePage from "@/components/site/SitePage";
import { MAISONS_AVANT_PIED } from "@/content/site/maisons";

export const metadata: Metadata = {
  title: "Maisons modulaires et capsules livrées sur votre terrain",
  description: "Capsules et maisons extensibles fabriquées en usine, sourcées, transportées et livrées sur votre terrain partout en France. Choisissez la maison, la façade et le plan.",
  alternates: { canonical: "/maisons" },
  openGraph: {
    title: "Maisons modulaires et capsules livrées sur votre terrain | PaxSolutio",
    description: "Capsules et maisons extensibles fabriquées en usine, sourcées, transportées et livrées sur votre terrain partout en France. Choisissez la maison, la façade et le plan.",
    url: "/maisons",
  },
};

export default function MaisonsPage() {
  return <SitePage slug="maisons" before={MAISONS_AVANT_PIED} scripts={[{ src: "/site/maisons/app.js", module: true }]} />;
}
