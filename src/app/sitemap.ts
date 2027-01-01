import type { MetadataRoute } from "next";

import { industries } from "@/data/industries";
import { resources } from "@/data/resources";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { FICHE_ROUTES } from "@/content/site/fiches";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://paxsolutio.com";

  const mainRoutes = [
    {
      path: "",
      priority: 1,
      changeFrequency: "weekly" as const,
    },

    {
      path: "/engins",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/engins/mini-pelles",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/engins/chariots-elevateurs",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/offres",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },

    {
      path: "/mini-pelle-1-5-tonne-kubota",
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },

    {
      path: "/mini-pelle-neuve-pas-chere",
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },

    {
      path: "/ring-de-boxe-pour-club",
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      path: "/guides/importer-de-chine",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/guides/trouver-un-fournisseur",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/accompagnement-chine",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/guides/villes-usines-chine",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/sourcing",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/fournisseurs",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/sourcing-automobile",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/logistique",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/controle-qualite",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/developpement-produit",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },

    // Univers du nouveau site
    { path: "/deux-roues", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/innovations", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/maisons", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/amenagement", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/equipements-sportifs", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/liens", priority: 0.4, changeFrequency: "monthly" as const },

    {
      path: "/solutions",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/secteurs",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/ressources",
      priority: 0.85,
      changeFrequency: "weekly" as const,
    },

    // CMS / actualités
    {
      path: "/nouveautes",
      priority: 0.85,
      changeFrequency: "daily" as const,
    },

    {
      path: "/a-propos",
      priority: 0.65,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/contact",
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },

    {
      path: "/mentions-legales",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },

    {
      path: "/livraison-retours",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },

    {
      path: "/confidentialite",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const staticPages: MetadataRoute.Sitemap = mainRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${baseUrl}/secteurs/${industry.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const resourcePages: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: `${baseUrl}/ressources/${resource.slug}`,
    changeFrequency: "monthly",
    priority: resource.featured ? 0.8 : 0.7,
  }));

  /*
   * Publications du CMS
   *
   * Seules les publications réellement publiées
   * sont ajoutées au sitemap.
   */
  let newsPages: MetadataRoute.Sitemap = [];

  try {
    const supabase = createServerSupabaseClient();

    const { data: posts, error } = await supabase
      .from("news_posts")
      .select("slug, updated_at, published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error) {
      console.error(
        "Erreur récupération nouveautés pour sitemap :",
        error
      );
    } else {
      newsPages = (posts ?? []).map((post) => ({
        url: `${baseUrl}/nouveautes/${post.slug}`,
        lastModified:
          post.updated_at ??
          post.published_at ??
          undefined,
        changeFrequency: "weekly" as const,
        priority: 0.75,
      }));
    }
  } catch (error) {
    /*
     * Le sitemap reste disponible même si Supabase
     * rencontre momentanément un problème.
     */
    console.error(
      "Erreur génération sitemap nouveautés :",
      error
    );
  }

  /*
   * Offres commerciales publiées (fiches produits /offres/[slug]).
   * Même logique que les nouveautés : uniquement le statut « published »,
   * et le sitemap reste disponible si Supabase ne répond pas.
   */
  let offerPages: MetadataRoute.Sitemap = [];

  try {
    const supabase = createServerSupabaseClient();

    const { data: offers, error } = await supabase
      .from("commercial_offers")
      .select("slug, updated_at, featured")
      .eq("status", "published");

    if (error) {
      console.error("Erreur récupération offres pour sitemap :", error);
    } else {
      offerPages = (offers ?? [])
        .filter((offer) => Boolean(offer.slug))
        .map((offer) => ({
          url: `${baseUrl}/offres/${offer.slug}`,
          lastModified: offer.updated_at ?? undefined,
          changeFrequency: "weekly" as const,
          priority: offer.featured ? 0.85 : 0.8,
        }));
    }
  } catch (error) {
    console.error("Erreur génération sitemap offres :", error);
  }

  /* Fiches du nouveau design pas encore créées dans l'admin (ex. Pack Quai prêt, maisons) : elles existent déjà sur le site. */
  const dejaListees = new Set(offerPages.map((o) => o.url));
  const fichesSite: MetadataRoute.Sitemap = Object.keys(FICHE_ROUTES)
    .map((slug) => `${baseUrl}/offres/${slug}`)
    .filter((url) => !dejaListees.has(url))
    .map((url) => ({ url, changeFrequency: "weekly" as const, priority: 0.75 }));

  return [
    ...staticPages,
    ...offerPages,
    ...fichesSite,
    ...industryPages,
    ...resourcePages,
    ...newsPages,
  ];
}