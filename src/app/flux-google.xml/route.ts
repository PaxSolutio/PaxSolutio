import { feedXml, type FeedOffer } from "@/lib/google-feed";
import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Flux produits Google Merchant Center (RSS 2.0, espace de noms g:).
 * Merchant Center le relit chaque jour : prix, photos et disponibilité suivent
 * automatiquement le back-office (offres publiées avec un prix en euros).
 * Livraison et retours sont réglés au niveau du compte Merchant Center
 * (zone offerte 59, 62, 80, 02 ; « Pas de livraison » ailleurs).
 */

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("commercial_offers")
    .select("*")
    .eq("status", "published");

  if (error) {
    return new Response("Flux indisponible", { status: 503 });
  }

  const body = feedXml((data ?? []) as FeedOffer[]);

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
