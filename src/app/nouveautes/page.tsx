import type { Metadata } from "next";
import "@/styles/site/ressources.css";
import SitePage from "@/components/site/SitePage";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { appelContact, ariane, categorieActu, dateFr, entete, esc } from "@/lib/site/ressources-html";

/* Actualités du nouveau design : les articles restent publiés depuis l'admin (table news_posts). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Nouveautés Sourcing, Import & Opportunités",
  description:
    "Découvrez les actualités PaxSolutio, opportunités de sourcing, informations réglementaires, nouveautés produits et contenus terrain depuis la Chine.",
  alternates: {
    canonical: "/nouveautes",
  },
  openGraph: {
    title: "Nouveautés Sourcing, Import & Opportunités | PaxSolutio",
    description: "Actualités, opportunités, réglementation import et contenus terrain PaxSolutio.",
    url: "/nouveautes",
    type: "website",
  },
};

type NewsPost = {
  slug: string;
  title: string;
  excerpt: string | null;
  category: string;
  image_url: string | null;
  price_label: string | null;
  published_at: string | null;
};

async function getPosts(): Promise<NewsPost[]> {
  const { data, error } = await createServerSupabaseClient()
    .from("news_posts")
    .select("slug, title, excerpt, category, featured, image_url, price_label, published_at")
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false });
  if (error) console.error("Erreur récupération publications :", error);
  return (data ?? []) as NewsPost[];
}

export default async function NewsPage() {
  const posts = await getPosts();
  const cartes = posts
    .map(
      (p) =>
        `<a class="c" href="/nouveautes/${encodeURIComponent(p.slug)}">` +
        (p.image_url ? `<img src="${esc(p.image_url)}" alt="" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin-bottom:6px">` : "") +
        `<span class="tg">${esc(categorieActu(p.category))}</span>` +
        (p.published_at ? `<p style="font-size:13px">${esc(dateFr(p.published_at))}</p>` : "") +
        `<h2>${esc(p.title)}</h2>${p.excerpt ? `<p>${esc(p.excerpt)}</p>` : ""}${p.price_label ? `<p><b>${esc(p.price_label)}</b></p>` : ""}<span class="m">Lire l’article →</span></a>`
    )
    .join("");
  const vide =
    '<div class="c" style="background:transparent;border-style:dashed"><span class="tg">Bientôt</span><h2>Premiers articles en préparation</h2><p>Réglementation, marchés, livraisons et visites d’usines : revenez bientôt.</p></div>';
  const html =
    ariane("Actualités") +
    entete("Actualités", "Ce qui bouge <em>dans l’import</em>", "Nouveaux produits, réglementation, marchés et nouvelles du terrain.") +
    `<div class="w"><div class="grid">${cartes || vide}</div></div>` +
    appelContact("Un projet d’import ?", "Décrivez-le en deux minutes, réponse sous 12 heures.");
  return <SitePage slug="ressources" before={html} />;
}
