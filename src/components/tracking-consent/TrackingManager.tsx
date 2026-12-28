"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { applyConsent, trackPageView } from "@/lib/tracking/analytics";
import { captureOrigin } from "@/lib/tracking/attribution";
import { isTrackingExcluded, TIKTOK_PIXEL_ID } from "@/lib/tracking/config";
import {
  CONSENT_EVENT,
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  type Consent,
} from "@/lib/tracking/consent";

/*
 * Origine des visites + bandeau cookies + outils de mesure.
 * - L'origine (lien marqué, site référent) est notée à chaque arrivée.
 * - Google Analytics et les pixels ne se chargent qu'après accord.
 * - Refuser est aussi simple qu'accepter (recommandation CNIL).
 */
export default function TrackingManager() {
  const pathname = usePathname();
  const excluded = isTrackingExcluded(pathname);
  const [consent, setConsent] = useState<Consent | null>(null);
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [mesure, setMesure] = useState(true);
  const [publicite, setPublicite] = useState(true);

  // Première lecture du choix enregistré.
  useEffect(() => {
    if (excluded) return;
    // Lu après le premier rendu (le stockage n'existe pas côté serveur).
    const id = window.setTimeout(() => {
      const saved = readConsent();
      setConsent(saved);
      applyConsent(saved);
      if (!saved) setOpen(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [excluded]);

  // Réouverture depuis « Gérer les cookies ».
  useEffect(() => {
    const onOpen = () => {
      const saved = readConsent();
      setMesure(saved?.mesure ?? true);
      setPublicite(saved?.publicite ?? true);
      setCustom(true);
      setOpen(true);
    };
    const onChange = (e: Event) => setConsent((e as CustomEvent<Consent>).detail);
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  // Origine de la visite + page vue à chaque changement de page.
  useEffect(() => {
    if (excluded) return;
    captureOrigin();
    if (consent) {
      const id = window.setTimeout(() => trackPageView(pathname ?? "/"), 300);
      return () => window.clearTimeout(id);
    }
  }, [pathname, consent, excluded]);

  const choose = (m: boolean, p: boolean) => {
    const saved = saveConsent(m, p);
    setConsent(saved);
    applyConsent(saved);
    setOpen(false);
    setCustom(false);
  };

  if (excluded || !open) return null;

  const btn =
    "inline-flex min-h-11 flex-1 items-center justify-center rounded-xl px-4 text-sm font-extrabold transition";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="pax-cookies-titre"
      className="fixed inset-x-3 bottom-3 z-[2000] mx-auto max-w-[560px] rounded-2xl border border-[#DDE5EF] bg-white p-5 shadow-[0_20px_60px_rgba(7,27,51,0.22)] sm:bottom-5 sm:left-5 sm:right-auto sm:mx-0"
    >
      <p id="pax-cookies-titre" className="text-base font-extrabold text-[#071B33]">
        Cookies et mesure d&apos;audience
      </p>
      <p className="mt-2 text-sm leading-6 text-[#53677F]">
        Avec votre accord, nous mesurons la fréquentation du site (Google Analytics) et l&apos;efficacité de nos
        publicités ({TIKTOK_PIXEL_ID ? "Meta, TikTok" : "Meta"}). Vous pouvez changer d&apos;avis à tout moment via « Gérer les cookies » en bas de
        page.{" "}
        <Link href="/confidentialite#cookies" className="font-bold text-[#176BFF] underline">
          En savoir plus
        </Link>
      </p>

      {custom && (
        <div className="mt-4 space-y-3 rounded-xl bg-[#F6F8FB] p-4">
          <label className="flex items-start gap-3 text-sm text-[#34465D]">
            <input
              type="checkbox"
              checked={mesure}
              onChange={(e) => setMesure(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#176BFF]"
            />
            <span>
              <strong className="text-[#071B33]">Mesure d&apos;audience</strong> : pages vues et demandes envoyées,
              pour améliorer le site (Google Analytics).
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-[#34465D]">
            <input
              type="checkbox"
              checked={publicite}
              onChange={(e) => setPublicite(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#176BFF]"
            />
            <span>
              <strong className="text-[#071B33]">Publicité</strong> : mesurer les résultats de nos publicités sur
              {TIKTOK_PIXEL_ID ? "Facebook, Instagram et TikTok (pixels Meta et TikTok)." : "Facebook et Instagram (pixel Meta)."}
            </span>
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={() => choose(false, false)} className={`${btn} border border-[#DDE5EF] bg-white text-[#071B33] hover:border-[#B9C7D8]`}>
          Tout refuser
        </button>
        {custom ? (
          <button type="button" onClick={() => choose(mesure, publicite)} className={`${btn} border border-[#DDE5EF] bg-white text-[#071B33] hover:border-[#B9C7D8]`}>
            Enregistrer mes choix
          </button>
        ) : (
          <button type="button" onClick={() => setCustom(true)} className={`${btn} border border-[#DDE5EF] bg-white text-[#071B33] hover:border-[#B9C7D8]`}>
            Personnaliser
          </button>
        )}
        <button type="button" onClick={() => choose(true, true)} className={`${btn} bg-[#176BFF] !text-white hover:bg-[#0F5BE0]`}>
          Tout accepter
        </button>
      </div>
    </div>
  );
}
