import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page logistique du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Logistique Chine-France & Transport International",
  description:
    "PaxSolutio accompagne les entreprises dans leur logistique Chine-France et internationale : fret maritime, aérien, ferroviaire et routier, consolidation et acheminement.",

  alternates: {
    canonical: "/logistique",
  },

  openGraph: {
    title: "Logistique Chine-France & Transport International | PaxSolutio",
    description:
      "Solutions de transport international depuis la Chine : fret maritime, aérien, ferroviaire et routier, consolidation et coordination logistique.",
    url: "/logistique",
  },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["transport"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "transport" }} />
    </>
  );
}
