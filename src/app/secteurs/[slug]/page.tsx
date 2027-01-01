import type { Metadata } from "next";
import { industries } from "@/data/industries";
import { notFound } from "next/navigation";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";

/* Page du nouveau design (pages Ressources validées). Adresses, titres et descriptions Google repris de l'ancienne page. */

type Props = {
  params: Promise<{
    slug: string;
  }>;
};
export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    return {};
  }

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,

    alternates: {
      canonical: `/secteurs/${industry.slug}`,
    },

    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      url: `/secteurs/${industry.slug}`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = "secteurs/" + slug;
  if (!PRE[key]) notFound();
  return <SitePage slug="ressources" before={PRE[key]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: key }} />;
}
