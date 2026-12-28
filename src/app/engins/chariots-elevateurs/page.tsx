import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@/styles/site/engins.css";
import SitePage from "@/components/site/SitePage";
import { ENGINS_AVANT_PIED } from "@/content/site/engins";
import { machineCategories } from "@/data/machines";

/* Adresse conservée pour le référencement : même titre qu'avant, la page Engins s'ouvre sur la bonne section. */
const category = machineCategories.find((item) => item.slug === "chariots-elevateurs");

export const metadata: Metadata = category
  ? {
      title: category.metaTitle,
      description: category.metaDescription,
      alternates: { canonical: category.path },
      openGraph: {
        title: `${category.metaTitle} | PaxSolutio`,
        description: category.metaDescription,
        url: category.path,
        images: [{ url: category.heroImage, alt: category.heroImageAlt }],
      },
    }
  : {};

export default function Page() {
  return (
    <SitePage slug="engins" before={ENGINS_AVANT_PIED} scripts={[{ src: "/site/engins/app.js", module: true }]} scrollTo="manutention" />
  );
}
