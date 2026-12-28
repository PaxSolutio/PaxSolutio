import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-sans/latin-400.css";
import "@fontsource/instrument-sans/latin-500.css";
import "@fontsource/instrument-sans/latin-600.css";
import "@/styles/site/amenagement.css";
import SitePage from "@/components/site/SitePage";
import { AMENAGEMENT_AVANT_PIED } from "@/content/site/amenagement";

export const metadata: Metadata = {
  title: "Canapés en stock près de Valenciennes, livraison offerte",
  description: "Canapés d’angle, trois places et modèles design en stock près de Denain et Valenciennes. À voir en 3D et en photos réelles. Livraison offerte jusqu’à 150 km.",
  alternates: { canonical: "/amenagement" },
  openGraph: {
    title: "Canapés en stock près de Valenciennes, livraison offerte | PaxSolutio",
    description: "Canapés d’angle, trois places et modèles design en stock près de Denain et Valenciennes. À voir en 3D et en photos réelles. Livraison offerte jusqu’à 150 km.",
    url: "/amenagement",
  },
};

export default function AmenagementPage() {
  return <SitePage slug="amenagement" before={AMENAGEMENT_AVANT_PIED} scripts={[{ src: "/site/amenagement/app.js", module: true }]} />;
}
