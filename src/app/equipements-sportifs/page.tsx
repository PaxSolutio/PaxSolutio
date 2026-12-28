import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-500.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-500.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-700.css";
import "@/styles/site/equipements-sportifs.css";
import SitePage from "@/components/site/SitePage";
import { EQUIPEMENTS_SPORTIFS_AVANT_PIED } from "@/content/site/equipements-sportifs";

export const metadata: Metadata = {
  title: "Ring de boxe escamotable, octogone et station RIG",
  description: "Ring de boxe et octogone escamotables sur roulettes, station RIG modulaire : rendu 3D à vos couleurs, fabrication suivie, livraison et montage offerts jusqu’à 150 km.",
  alternates: { canonical: "/equipements-sportifs" },
  openGraph: {
    title: "Ring de boxe escamotable, octogone et station RIG | PaxSolutio",
    description: "Ring de boxe et octogone escamotables sur roulettes, station RIG modulaire : rendu 3D à vos couleurs, fabrication suivie, livraison et montage offerts jusqu’à 150 km.",
    url: "/equipements-sportifs",
  },
};

export default function EquipementsSportifsPage() {
  return <SitePage slug="equipements-sportifs" before={EQUIPEMENTS_SPORTIFS_AVANT_PIED} scripts={[{ src: "/site/equipements-sportifs/app.js", module: true }]} />;
}
