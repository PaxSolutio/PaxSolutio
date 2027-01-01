import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page mentions-legales du nouveau design (pages Ressources et information validées). Titre et description Google conservés. */
export const metadata: Metadata = {
    title: "Mentions légales",
    description:
        "Mentions légales du site PaxSolutio : informations sur l'éditeur, l'hébergement, la propriété intellectuelle et les responsabilités.",

    alternates: {
        canonical: "/mentions-legales",
    },

    openGraph: {
        title: "Mentions légales | PaxSolutio",
        description:
            "Informations légales relatives au site PaxSolutio.",
        url: "/mentions-legales",
    },
};

export default function Page() {
  return (
    <>
      <SitePage slug="ressources" before={PRE["mentions-legales"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "mentions-legales" }} />
    </>
  );
}
