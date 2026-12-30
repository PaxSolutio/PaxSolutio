"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import OfferPaymentBox from "@/components/offers/OfferPaymentBox";

/* Réglages de paiement d'une version de la fiche, tels que l'admin les donne. */
export type FichePay = {
  offerId: string;
  currency: string | null;
  paymentEnabled: boolean;
  paymentPrice: number | null;
  fullPaymentEnabled: boolean;
  depositEnabled: boolean;
  depositType: "percent" | "fixed" | null;
  depositPercent: number | null;
  depositAmount: number | null;
};

/*
 * Place le vrai module de paiement (Airwallex, PayPal : composant d'origine, inchangé) dans la fiche,
 * pour la version choisie par le visiteur. Une version absente de l'admin, ou sans paiement en ligne, se commande sur devis.
 */
export default function FichePaiement({ offres, initial, apercu }: { offres: (FichePay | null)[]; initial: number; apercu: boolean }) {
  const [cible, setCible] = useState<HTMLElement | null>(null);
  const [o, setO] = useState(initial);

  useEffect(() => {
    let n = 0;
    const t = window.setInterval(() => {
      const e = document.getElementById("px-pay");
      if (e || ++n > 60) {
        window.clearInterval(t);
        if (e) setCible(e);
        const w = window as unknown as { __pxFicheOffre?: number };
        if (typeof w.__pxFicheOffre === "number") setO(w.__pxFicheOffre);
      }
    }, 100);
    const f = (e: Event) => setO((e as CustomEvent<{ o: number }>).detail.o);
    window.addEventListener("px-fiche", f);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("px-fiche", f);
    };
  }, []);

  const p = offres[o] ?? null;
  const enLigne = !!p && p.paymentEnabled && p.paymentPrice !== null && !apercu;

  useEffect(() => {
    const h = document.getElementById("t-pay");
    if (h) h.textContent = enLigne ? "Comment payer" : "Comment commander";
  }, [enLigne]);

  if (!cible) return null;

  const contenu = enLigne && p ? (
    <>
      <OfferPaymentBox
        key={p.offerId}
        offerId={p.offerId}
        currency={p.currency}
        paymentEnabled={p.paymentEnabled}
        paymentPrice={p.paymentPrice}
        fullPaymentEnabled={p.fullPaymentEnabled}
        depositEnabled={p.depositEnabled}
        depositType={p.depositType}
        depositPercent={p.depositPercent}
        depositAmount={p.depositAmount}
      />
      <ul className="pxm" aria-label="Moyens de paiement">
        <li>Carte bancaire</li>
        <li>PayPal</li>
        <li>Airwallex</li>
      </ul>
    </>
  ) : (
    <div className="pxd">
      <p>
        {apercu && p?.paymentEnabled ? (
          <>
            <b>Paiement en ligne désactivé sur la version de test.</b> Sur le site, cette offre se paie ici, en une fois ou avec
            l’acompte fixé dans l’admin.
          </>
        ) : (
          <>
            <b>{offres.length > 1 ? "Cette version" : "Cette offre"} se commande sur devis.</b> Vous recevez le prix ferme, la livraison et le délai sous 12 heures, puis
            vous validez.
          </>
        )}
      </p>
      <a className="b pay" href="#devis">
        Demander mon devis
      </a>
    </div>
  );

  return createPortal(contenu, cible);
}
