import { commercialPrice } from "@/lib/commercial-pricing";
import { googleFeedExcludedSlugs } from "@/data/productAvailability";
import {
  SITE_URL,
  absoluteUrl,
  availabilityFor,
  onOrderDate,
} from "@/lib/product-structured-data";

/** Construction du flux produits Google Merchant Center (voir /flux-google.xml). */

function xml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Texte brut : sans HTML ni mise en forme Markdown (titres, gras, listes). */
function plain(text: string) {
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/(\*\*|__|\*|_|`)/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

export type FeedOffer = {
  slug: string;
  title: string;
  subtitle?: string | null;
  short_description?: string | null;
  description?: string | null;
  seo_description?: string | null;
  image_url?: string | null;
  gallery_urls?: unknown;
  category?: string | null;
  price_from?: number | null;
  currency?: string | null;
};

export function itemXml(offer: FeedOffer) {
  const price = commercialPrice(offer);
  if (price.amount === null || !offer.image_url) return null;
  if (googleFeedExcludedSlugs.includes(offer.slug)) return null;

  const gallery = Array.isArray(offer.gallery_urls)
    ? (offer.gallery_urls.filter((u) => typeof u === "string" && u) as string[])
    : [];
  // Le prix vient du champ catalogue : on retire tout montant écrit dans le texte.
  const description = plain(
    (offer.description || offer.short_description || offer.seo_description || offer.subtitle || offer.title)
      .replace(/(?:[ÀàAa] partir de\s*)?\d[\d\s\u00a0\u202f.,]*\s*(?:€|\bEUR\b)(?:\s*(?:TTC|HT))?/giu, ""),
  ).slice(0, 5000) || offer.title;
  const inStock = availabilityFor(offer.slug) === "en-stock";

  const fields = [
    `<g:id>${xml(offer.slug)}</g:id>`,
    `<g:title>${xml(offer.title.slice(0, 150))}</g:title>`,
    `<g:description>${xml(description)}</g:description>`,
    `<g:link>${xml(`${SITE_URL}/offres/${offer.slug}`)}</g:link>`,
    `<g:image_link>${xml(absoluteUrl(offer.image_url))}</g:image_link>`,
    ...gallery.slice(0, 10).map((u) => `<g:additional_image_link>${xml(absoluteUrl(u))}</g:additional_image_link>`),
    `<g:availability>${inStock ? "in_stock" : "backorder"}</g:availability>`,
    ...(inStock ? [] : [`<g:availability_date>${onOrderDate()}T00:00+01:00</g:availability_date>`]),
    `<g:price>${price.amount.toFixed(2)} EUR</g:price>`,
    `<g:condition>new</g:condition>`,
    `<g:identifier_exists>no</g:identifier_exists>`,
    ...(offer.category ? [`<g:product_type>${xml(offer.category)}</g:product_type>`] : []),
  ];

  return `<item>\n${fields.map((f) => `  ${f}`).join("\n")}\n</item>`;
}

export function feedXml(offers: FeedOffer[]) {
  const items = offers.map(itemXml).filter(Boolean);
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>PaxSolutio</title>
<link>${SITE_URL}</link>
<description>Produits PaxSolutio</description>
${items.join("\n")}
</channel>
</rss>
`;
}
