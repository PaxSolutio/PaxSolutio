import type { Metadata } from "next";
import { getGuide, guides } from "@/data/guides";
import { notFound } from "next/navigation";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page du nouveau design (pages Ressources validées). Adresses, titres et descriptions Google repris de l'ancienne page. */
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${guide.metaTitle} | PaxSolutio`,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = "guides/" + slug;
  if (!PRE[key]) notFound();
  return <SitePage slug="ressources" before={PRE[key]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: key }} />;
}
