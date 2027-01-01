import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page liens du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Liens",
  description: "Guides gratuits, devis, mini-pelles, rings de boxe et WhatsApp : tous les liens PaxSolutio.",
  alternates: { canonical: "/liens" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["liens"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "liens" }} />
    </>
  );
}
