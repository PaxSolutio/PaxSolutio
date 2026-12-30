import type { Metadata } from "next";
import "@/styles/site/fiche.css";
import SitePage from "@/components/site/SitePage";
import { OFFRES_SECTION } from "@/content/site/offres";
import { FICHE_ADMIN, FICHES_LISTE_HTML } from "@/content/site/fiches";
import { offersItemList, type PublishedOffer } from "@/lib/site/published-offers";
import { createServerSupabaseClient } from "@/lib/supabase/server";

// Les prix affichés doivent refléter l'admin à chaque visite.
export const dynamic = "force-dynamic";

// Titre et description conservés à l'identique de l'ancienne page (référencement).
export const metadata: Metadata = {
  title: "Offres & opportunités de sourcing",
  description:
    "Découvrez une sélection de produits et opportunités de sourcing proposées par PaxSolutio : construction, automobile, équipement professionnel et autres catégories.",
  alternates: {
    canonical: "/offres",
  },
};

/* eslint-disable @typescript-eslint/no-explicit-any */
async function offresPubliees(): Promise<Record<string, any>[]> {
  try {
    const { data, error } = await createServerSupabaseClient().from("commercial_offers").select("*").eq("status", "published");
    if (error) throw error;
    return data ?? [];
  } catch (e) {
    console.error("Page Offres : offres de l'admin indisponibles", e);
    return [];
  }
}

const num = (x: unknown) => (x === null || x === undefined || x === "" || Number.isNaN(Number(x)) ? null : Number(x));

export default async function OffersPage() {
  const offres = await offresPubliees();
  const parSlug = new Map(offres.map((o) => [o.slug as string, o]));

  // Prix de l'admin pour la section « Nos offres » (comme sur l'accueil)…
  const PX_PRIX = Object.fromEntries(
    offres.filter((o) => (num(o.payment_price) ?? num(o.price_from)) != null).map((o) => [o.slug, num(o.payment_price) ?? num(o.price_from)])
  );
  // … et pour la liste complète des fiches (prix et acompte de chaque version).
  const __FICHES_PRIX = Object.fromEntries(
    Object.entries(FICHE_ADMIN).map(([id, slugs]) => [
      id,
      slugs.map((s) => {
        const o = s ? parSlug.get(s) : undefined;
        if (!o) return null;
        const ac = o.payment_enabled && o.deposit_enabled && o.deposit_type === "percent" ? num(o.deposit_percent) : o.payment_enabled ? 0 : null;
        return { p: num(o.payment_price) ?? num(o.price_from), ac };
      }),
    ])
  );

  return (
    <>
      {offres.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(offersItemList(offres as PublishedOffer[])).replace(/</g, "\\u003c") }}
        />
      )}
      <link rel="preload" href="/site/fonts/bricolage.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <SitePage
        slug="fiche"
        before={OFFRES_SECTION + FICHES_LISTE_HTML}
        scripts={[{ src: "/site/js/offres.js" }, { src: "/site/fiche/app.js" }]}
        data={{ PX_PRIX, __FICHES_PRIX }}
      />
    </>
  );
}
