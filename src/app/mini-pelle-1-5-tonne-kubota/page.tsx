import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/ressources";
import { getKeywordPage } from "@/data/keywordPages";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/* Page d'atterrissage Google du nouveau design. Titre et description conservés ; prix lus en direct dans l'admin. */
export const dynamic = "force-dynamic";

const page = getKeywordPage("/mini-pelle-1-5-tonne-kubota");

export const metadata: Metadata = page
  ? {
      title: page.metaTitle,
      description: page.metaDescription,
      alternates: { canonical: page.path },
      openGraph: {
        title: `${page.metaTitle} | PaxSolutio`,
        description: page.metaDescription,
        url: page.path,
        images: [{ url: page.heroImage.src, alt: page.heroImage.alt }],
      },
    }
  : {};

async function prixAdmin(): Promise<Record<string, number>> {
  try {
    const { data, error } = await createServerSupabaseClient().from("commercial_offers").select("slug,payment_price,price_from").eq("status", "published").in("slug", ["minipelle-compacte-1t5", "ring-de-boxe-escamotable"]);
    if (error) throw error;
    return Object.fromEntries((data ?? []).map((o) => [o.slug, Number(o.payment_price ?? o.price_from)]).filter(([, p]) => Number.isFinite(p) && (p as number) > 0));
  } catch (e) {
    console.error("Page d'atterrissage : prix de l'admin indisponibles", e);
    return {};
  }
}

export default async function Page() {
  const __MC_PRIX = await prixAdmin();
  // Données pour Google, comme l'ancienne page : questions fréquentes (affichées sur la page) et fil d'Ariane
  const structuredData = page ? [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: page.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://paxsolutio.com" },
      { "@type": "ListItem", position: 2, name: page.breadcrumb, item: `https://paxsolutio.com${page.path}` },
    ] },
  ] : null;
  return (
    <>
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />}
      <SitePage slug="ressources" before={PRE["mini-pelle-1-5-tonne-kubota"]} scripts={[{ src: "/site/ressources/app.js" }]} data={{ __VUE: "mini-pelle-1-5-tonne-kubota", __MC_PRIX }} />
    </>
  );
}
