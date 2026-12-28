import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "@/styles/site/commun.css";
import "@/styles/site/accueil.css";
import SiteFooter from "@/components/site/SiteFooter";
import CallbackHost from "@/components/site/CallbackHost";
import { ACCUEIL_APRES_PIED, ACCUEIL_AVANT_PIED } from "@/content/site/accueil";
import { getPublishedOffers, offersItemList } from "@/lib/site/published-offers";

// Les prix affichés à Google doivent refléter l'admin à chaque visite.
export const dynamic = "force-dynamic";

// Titre et description conservés à l'identique de l'ancien accueil (référencement).
export const metadata: Metadata = {
  title: "Sourcing Chine & Import International",
  description:
    "PaxSolutio accompagne les entreprises dans le sourcing en Chine : recherche de fournisseurs, négociation, contrôle qualité, import automobile et logistique internationale.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PaxSolutio | Sourcing Chine & Import International",
    description:
      "Recherche de fournisseurs, contrôle qualité, sourcing automobile et logistique internationale depuis la Chine.",
    url: "/",
  },
};

export default async function Home() {
  const offers = await getPublishedOffers();
  // Prix de l'admin, lus par les scripts de la page (section « Nos offres »).
  const prices = Object.fromEntries(
    offers.filter((o) => (o.payment_price ?? o.price_from) != null).map((o) => [o.slug, Number(o.payment_price ?? o.price_from)])
  );
  return (
    <>
      {offers.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offersItemList(offers)) }} />
      )}
      <script dangerouslySetInnerHTML={{ __html: `window.PX_PRIX=${JSON.stringify(prices).replace(/</g, "\\u003c")};` }} />
      <link rel="preload" href="/site/fonts/bricolage.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <div className="pg-site pg-accueil">
        <div id="haut" dangerouslySetInnerHTML={{ __html: ACCUEIL_AVANT_PIED }} />
        <SiteFooter />
        <div dangerouslySetInnerHTML={{ __html: ACCUEIL_APRES_PIED }} />
        <CallbackHost />
      </div>
      <Script src="/site/js/accueil.js" strategy="afterInteractive" />
    </>
  );
}
