import "@/styles/site/fiche.css";
import SitePage from "./SitePage";
import FichePaiement, { type FichePay } from "./FichePaiement";
import { FICHE_ADMIN, FICHE_HTML, FICHE_META } from "@/content/site/fiches";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isReadOnlyPreview } from "@/lib/preview-safety";
import { buildProductStructuredData } from "@/lib/product-structured-data";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Offre = Record<string, any>;

const num = (x: unknown) => (x === null || x === undefined || x === "" || Number.isNaN(Number(x)) ? null : Number(x));
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* Les offres de l'admin derrière une fiche (publiées seulement), dans l'ordre des versions de la fiche. */
export async function offresDeLaFiche(id: string): Promise<(Offre | null)[]> {
  const slugs = FICHE_ADMIN[id] ?? [];
  const voulus = slugs.filter(Boolean) as string[];
  if (!voulus.length) return slugs.map(() => null);
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.from("commercial_offers").select("*").in("slug", voulus).eq("status", "published");
    if (error) throw error;
    return slugs.map((s) => (s ? (data ?? []).find((o) => o.slug === s) ?? null : null));
  } catch (e) {
    // Base injoignable : la fiche s'affiche quand même, sans paiement en ligne (commande sur devis).
    console.error("Fiche produit : lecture des offres impossible", e);
    return slugs.map(() => null);
  }
}

/* ?version= : un numéro (0, 1…) ou un mot du nom de la version (pack, mk1000-t…). */
export function versionDemandee(id: string, version: string | undefined, defaut: number) {
  const noms = FICHE_META[id]?.offres ?? [];
  if (!version) return defaut;
  if (/^\d+$/.test(version)) return Math.min(Number(version), Math.max(0, noms.length - 1));
  const i = noms.findIndex((n) => norm(n).includes(norm(version)));
  return i >= 0 ? i : defaut;
}

export default async function FicheProduit({ id, v }: { id: string; v: number }) {
  const offres = await offresDeLaFiche(id);
  const apercu = isReadOnlyPreview();

  // Prix et acomptes de l'admin pour chaque version (la maquette ne sert que de texte de repli).
  const prix = offres.map((o) => {
    if (!o) return null;
    const p = num(o.payment_price) ?? num(o.price_from);
    const ac = o.payment_enabled && o.deposit_enabled && o.deposit_type === "percent" ? num(o.deposit_percent) : o.payment_enabled ? 0 : null;
    return { p, ac };
  });
  const pay: (FichePay | null)[] = offres.map((o) =>
    o
      ? {
          offerId: String(o.id),
          currency: o.currency ?? "EUR",
          paymentEnabled: o.payment_enabled === true,
          paymentPrice: num(o.payment_price),
          fullPaymentEnabled: o.full_payment_enabled === true,
          depositEnabled: o.deposit_enabled === true,
          depositType: o.deposit_type ?? null,
          depositPercent: num(o.deposit_percent),
          depositAmount: num(o.deposit_amount),
        }
      : null
  );

  // Données produit pour Google : celles de l'offre de l'admin affichée.
  const principale = offres[v] ?? offres.find(Boolean) ?? null;
  const images = principale ? ([principale.image_url, ...(Array.isArray(principale.gallery_urls) ? principale.gallery_urls : [])].filter(Boolean) as string[]) : [];
  const ld = principale ? buildProductStructuredData(principale as any, images) : null;

  return (
    <>
      {ld ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /> : null}
      <SitePage
        slug="fiche"
        before={FICHE_HTML[id]}
        scripts={[{ src: "/site/fiche/app.js" }]}
        data={{
          __FICHE: {
            id,
            v,
            prix,
            ids: offres.map((o) => (o ? String(o.id) : null)),
            slugs: offres.map((o) => (o ? o.slug : null)),
          },
        }}
      />
      <FichePaiement offres={pay} initial={v} apercu={apercu} />
    </>
  );
}
