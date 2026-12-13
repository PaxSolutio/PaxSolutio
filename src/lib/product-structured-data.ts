import { commercialPrice, type CommercialPriceInput } from "@/lib/commercial-pricing";
import { grandSlamBySlug } from "@/data/grandSlam";
import { ON_ORDER_MAX_DAYS, productAvailabilityBySlug } from "@/data/productAvailability";

/**
 * Données produit (schema.org Product) des fiches /offres/[slug], lues par
 * Google pour l'onglet Shopping et les fiches produit gratuites.
 *
 * Règles (décision propriétaire, 12 déc. 2026) :
 * - livraison offerte dans le Nord (59), le Pas-de-Calais (62), la Somme (80)
 *   et l'Aisne (02) ; ailleurs, frais sur devis : on ne déclare donc à Google
 *   que la zone offerte, sans inventer de tarif pour le reste ;
 * - politique de retour : page /livraison-retours (rétractation 14 jours pour
 *   les particuliers) ;
 * - disponibilité : sur commande (60 jours maximum) par défaut, en stock selon
 *   l'offre complète ou src/data/productAvailability.ts ;
 * - Merchant Center : diffusion limitée à la zone offerte (« Pas de livraison »
 *   ailleurs), les forfaits hors zone restant internes aux devis.
 */

export const SITE_URL = "https://paxsolutio.com";
export const FREE_SHIPPING_DEPARTMENTS = ["59", "62", "80", "02"] as const;
export const RETURN_POLICY_PATH = "/livraison-retours";
export const WITHDRAWAL_DAYS = 14;

type ProductOfferInput = CommercialPriceInput & {
  slug: string;
  title: string;
  seo_description?: string | null;
  short_description?: string | null;
  subtitle?: string | null;
  category?: string | null;
};

export function absoluteUrl(url: string) {
  return url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

export function availabilityFor(slug: string): "en-stock" | "sur-commande" {
  const stock = grandSlamBySlug[slug]?.stock;
  if (stock) return stock.available > 0 ? "en-stock" : "sur-commande";
  return productAvailabilityBySlug[slug]?.statut ?? "sur-commande";
}

/** Date au plus tard d'un produit sur commande (aujourd'hui + 60 jours). */
export function onOrderDate(now = new Date()) {
  const d = new Date(now);
  d.setDate(d.getDate() + ON_ORDER_MAX_DAYS);
  return d.toISOString().slice(0, 10);
}

export function buildProductStructuredData(offer: ProductOfferInput, images: string[]) {
  const price = commercialPrice(offer);
  // Sans prix public en euros, la fiche est « sur devis » : pas d'annonce produit.
  if (price.amount === null || images.length === 0) return null;

  const url = `${SITE_URL}/offres/${offer.slug}`;
  const inStock = availabilityFor(offer.slug) === "en-stock";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: offer.title,
    description: offer.seo_description || offer.short_description || offer.subtitle || offer.title,
    image: images.map(absoluteUrl),
    sku: offer.slug,
    ...(offer.category ? { category: offer.category } : {}),
    offers: {
      "@type": "Offer",
      url,
      price: price.amount.toFixed(2),
      priceCurrency: "EUR",
      itemCondition: "https://schema.org/NewCondition",
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/BackOrder",
      ...(inStock ? {} : { availabilityStarts: onOrderDate() }),
      seller: { "@type": "Organization", name: "PaxSolutio", url: SITE_URL },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "EUR" },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "FR",
          postalCodePrefix: [...FREE_SHIPPING_DEPARTMENTS],
        },
        // Délai garanti seulement pour une machine en stock (7 jours ouvrés).
        ...(inStock
          ? {
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 2, unitCode: "DAY" },
                transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 5, unitCode: "DAY" },
              },
            }
          : {}),
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "FR",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: WITHDRAWAL_DAYS,
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
        merchantReturnLink: `${SITE_URL}${RETURN_POLICY_PATH}`,
      },
    },
  };
}
