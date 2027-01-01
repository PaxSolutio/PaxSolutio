import type { Metadata } from "next";
import { resources } from "@/data/resources";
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
  return resources.map((resource) => ({
    slug: resource.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const resource = resources.find((item) => item.slug === slug);

  if (!resource) {
    return {};
  }

  return {
    title: resource.metaTitle || resource.title,

    description: resource.metaDescription || resource.excerpt,

    alternates: {
      canonical: `/ressources/${resource.slug}`,
    },

    openGraph: {
      title: resource.title,
      description: resource.metaDescription || resource.excerpt,
      url: `/ressources/${resource.slug}`,
      type: "article",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const key = "articles/" + slug;
  if (!PRE[key]) notFound();
  const resource = resources.find((item) => item.slug === slug);
  const articleSchema = resource ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.metaDescription || resource.excerpt,
    author: { "@type": "Organization", name: "PaxSolutio" },
    publisher: { "@type": "Organization", name: "PaxSolutio" },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://paxsolutio.com/ressources/${resource.slug}` },
  } : null;
  return <>{articleSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />}<SitePage slug="ressources" before={PRE[key]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: key }} /></>;
}
