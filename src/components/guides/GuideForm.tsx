"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { submitLead } from "@/lib/leads/submitLead";

/*
 * Guide gratuit contre un prénom et un e-mail.
 * La case « Alertes arrivages » est séparée et décochée par défaut (RGPD).
 */
export default function GuideForm({ slug, title, pdf }: { slug: string; title: string; pdf: string }) {
  const pathname = usePathname();
  const storageKey = `pax-guide-${slug}`;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Déjà reçu sur cet appareil : on affiche directement le téléchargement.
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(storageKey)) setStatus("done");
      } catch {
        /* ignore */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, [storageKey]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const alertes = form.get("alertes") === "on";
    setStatus("sending");
    setError("");
    try {
      await submitLead({
        type: "general",
        name: form.get("prenom")?.toString(),
        email: form.get("email")?.toString() || "",
        message: `Téléchargement du guide « ${title} »`,
        sourcePage: pathname,
        website: form.get("website")?.toString(),
        payload: {
          projectType: "guide",
          guide: title,
          consentementAlertes: alertes ? "Oui (case cochée sur le site)" : "Non",
          ...(alertes ? { dateConsentement: new Date().toISOString() } : {}),
        },
      });
      try {
        window.localStorage.setItem(storageKey, new Date().toISOString());
      } catch {
        /* ignore */
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessayez.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-[#BFE8CF] bg-[#F1FBF5] p-6">
        <p className="text-lg font-extrabold text-[#071B33]">Votre guide est prêt.</p>
        <p className="mt-2 text-sm leading-6 text-[#34465D]">Bonne lecture ! Gardez-le, il se relit à chaque projet.</p>
        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          download
          className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-xl bg-[#176BFF] px-6 text-base font-extrabold !text-white transition hover:bg-[#0F5BE0]"
        >
          Télécharger le guide (PDF)
        </a>
      </div>
    );
  }

  const field =
    "mt-2 w-full rounded-xl border border-[#DDE5EF] bg-white px-4 py-3 text-base text-[#071B33] outline-none focus:border-[#176BFF]";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="text-sm font-bold text-[#34465D]">
        Prénom
        <input name="prenom" required autoComplete="given-name" className={field} />
      </label>
      <label className="text-sm font-bold text-[#34465D]">
        Adresse e-mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      {/* Champ anti-spam, invisible. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm leading-6 text-[#53677F]">
        <input name="alertes" type="checkbox" className="mt-1 h-4 w-4 accent-[#176BFF]" />
        <span>
          Je veux aussi recevoir les <strong className="text-[#071B33]">alertes arrivages &amp; opportunités</strong> de
          PaxSolutio (désinscription à tout moment).
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-6 text-base font-extrabold !text-white transition hover:bg-[#0F5BE0] disabled:opacity-60"
      >
        {status === "sending" ? "Envoi…" : "Recevoir le guide gratuit"}
      </button>
      {status === "error" && <p className="text-sm font-semibold text-red-600">{error}</p>}
      <p className="text-xs leading-5 text-[#8090A3]">
        Votre e-mail sert à vous remettre le guide et, si vous l&apos;avez coché, à vous envoyer nos alertes. Voir notre{" "}
        <a href="/confidentialite" className="underline">politique de confidentialité</a>.
      </p>
    </form>
  );
}
