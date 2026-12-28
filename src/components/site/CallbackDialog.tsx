"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { submitLead } from "@/lib/leads/submitLead";
import { IconPhone } from "./icons";
import { PHONE_E164 } from "./site-data";

/*
 * Fenêtre « Appelez-moi ». La demande est enregistrée dans l'admin comme les autres
 * demandes (e-mail obligatoire, choix validé par Medhy le 28/12/2026).
 */
export default function CallbackDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setStatus("idle");
      setError("");
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = (f.get("email") || "").toString().trim();
    const phone = (f.get("phone") || "").toString().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Indiquez une adresse e-mail valide.");
      return;
    }
    if (phone.replace(/[^\d+]/g, "").length < 9) {
      setError("Indiquez un numéro de téléphone valide.");
      return;
    }
    const when = (f.get("when") || "").toString();
    const alerts = f.get("alerts") === "on";
    setStatus("sending");
    setError("");
    try {
      await submitLead({
        type: "general",
        name: f.get("name")?.toString(),
        email,
        phone,
        message: `Demande de rappel : ${when.toLowerCase()}`,
        sourcePage: pathname || "/",
        website: f.get("website")?.toString(),
        payload: {
          projectType: "rappel",
          moment: when,
          consentementAlertes: alerts ? "Oui (case cochée sur le site)" : "Non",
          ...(alerts ? { dateConsentement: new Date().toISOString() } : {}),
        },
      });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessayez.");
    }
  }

  return (
    <dialog
      ref={ref}
      className={`px-d${status === "done" ? " envoye" : ""}`}
      aria-labelledby="px-dt"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <form noValidate onSubmit={onSubmit} onInput={() => setError("")}>
        <h2 id="px-dt">On vous rappelle</h2>
        <p>Laissez vos coordonnées : nous vous rappelons au moment qui vous arrange.</p>
        <label htmlFor="px-n">Prénom</label>
        <input id="px-n" name="name" autoComplete="given-name" />
        <label htmlFor="px-t">Téléphone</label>
        <input id="px-t" name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        <label htmlFor="px-e2">Adresse e-mail</label>
        <input id="px-e2" name="email" type="email" autoComplete="email" required />
        <label htmlFor="px-m">Quand ?</label>
        <select id="px-m" name="when" defaultValue="Dès que possible">
          <option>Dès que possible</option>
          <option>Ce matin</option>
          <option>Cet après-midi</option>
          <option>En fin de journée</option>
        </select>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <label className="px-cb">
          <input name="alerts" type="checkbox" />
          <span>Je veux aussi recevoir les alertes arrivages et opportunités (désinscription à tout moment).</span>
        </label>
        <div className="px-err" aria-live="polite">{error}</div>
        <a className="px-tel" href={`tel:${PHONE_E164}`}>
          <IconPhone />
          Ou appeler maintenant
        </a>
        <div className="px-row">
          <button type="button" className="px-b px-x" onClick={onClose}>Annuler</button>
          <button className="px-b px-dv" disabled={status === "sending"}>{status === "sending" ? "Envoi…" : "Être rappelé"}</button>
        </div>
        <p className="px-rgpd">
          Vos coordonnées servent uniquement à vous rappeler, et aux alertes si vous les avez cochées.{" "}
          <a href="/confidentialite">Confidentialité</a>
        </p>
      </form>
      <div className="px-ok" role="status">
        <h2>C’est noté</h2>
        <p>Nous vous rappelons très vite.</p>
        <button type="button" className="px-b px-dv" onClick={onClose}>Fermer</button>
      </div>
    </dialog>
  );
}
