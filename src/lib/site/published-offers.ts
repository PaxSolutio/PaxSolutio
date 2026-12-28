import { createServerSupabaseClient } from "@/lib/supabase/server";

export type PublishedOffer = {
  slug: string;
  title: string;
  price_from: number | null;
  payment_price: number | null;
  currency: string | null;
  image_url: string | null;
  short_description: string | null;
};

/* Offres publiées dans l'admin (prix à jour). Renvoie une liste vide si la base ne répond pas. */
export async function getPublishedOffers(): Promise<PublishedOffer[]> {
  try {
    const { data, error } = await createServerSupabaseClient()
      .from("commercial_offers")
      .select("slug,title,price_from,payment_price,currency,image_url,short_description")
      .eq("status", "published")
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as PublishedOffer[];
  } catch (error) {
    console.error("Offres publiées indisponibles :", error);
    return [];
  }
}

/* Données structurées Google : liste des offres avec leur prix réel. */
export function offersItemList(offers: PublishedOffer[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Offres PaxSolutio",
    itemListElement: offers
      .filter((o) => (o.payment_price ?? o.price_from) != null)
      .map((o, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: o.title,
          url: `https://paxsolutio.com/offres/${o.slug}`,
          ...(o.image_url ? { image: o.image_url } : {}),
          offers: {
            "@type": "Offer",
            price: String(o.payment_price ?? o.price_from),
            priceCurrency: o.currency || "EUR",
            url: `https://paxsolutio.com/offres/${o.slug}`,
          },
        },
      })),
  };
}
