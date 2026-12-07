"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { submitLead } from "@/lib/leads/submitLead";

type MachineQuoteFormProps = {
  /** Liste des machines proposées dans le menu déroulant. */
  machineOptions: string[];
  /** Page d'origine enregistrée avec la demande (ex. /engins/mini-pelles). */
  sourcePage: string;
  /** Famille de machines, transmise dans le détail de la demande. */
  category: string;
};

const inputClass =
  "w-full rounded-xl border border-[#DDE5EE] bg-white px-4 py-4 text-sm text-[#071B33] outline-none transition placeholder:text-[#9BA8B8] focus:border-[#176BFF]";

/*
 * Formulaire court « engins » : nom, téléphone, e-mail, machine.
 * Il utilise la même route /api/leads que les autres formulaires du site
 * (type « sourcing »), sans modification de l'API ni de la base.
 */
export default function MachineQuoteForm({
  machineOptions,
  sourcePage,
  category,
}: MachineQuoteFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      await submitLead({
        type: "sourcing",
        name: form.get("name")?.toString(),
        phone: form.get("phone")?.toString(),
        email: form.get("email")?.toString() || "",
        message: form.get("message")?.toString(),
        sourcePage,
        website: form.get("website")?.toString(),
        payload: {
          projectType: "machine",
          category,
          machine: form.get("machine")?.toString(),
          deliveryCity: form.get("city")?.toString(),
        },
      });

      formElement.reset();
      setSuccess(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-4">
      {/* HONEYPOT ANTI-SPAM */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="machine-website">Website</label>
        <input
          id="machine-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-extrabold text-[#071B33]">
          Nom / Société
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Ex. Dupont Terrassement"
            className={inputClass}
          />
        </label>

        <label className="grid gap-2 text-xs font-extrabold text-[#071B33]">
          Téléphone
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="06 00 00 00 00"
            className={inputClass}
          />
        </label>

        <label className="grid gap-2 text-xs font-extrabold text-[#071B33]">
          E-mail
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="vous@entreprise.fr"
            className={inputClass}
          />
        </label>

        <label className="grid gap-2 text-xs font-extrabold text-[#071B33]">
          Machine souhaitée
          <select name="machine" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choisir…
            </option>
            {machineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-xs font-extrabold text-[#071B33]">
        Ville de livraison et précisions (facultatif)
        <textarea
          name="message"
          rows={3}
          placeholder="Ex. livraison à Valenciennes, 4 sorties hydrauliques, cabine…"
          className={inputClass}
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-7 text-sm font-extrabold !text-white transition hover:-translate-y-0.5 hover:bg-[#0F5BE0] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Envoi en cours…" : "Recevoir mon devis et le catalogue"}
        {!loading && <span className="ml-3">→</span>}
      </button>

      {success && (
        <p
          role="status"
          className="rounded-xl bg-[#ECFDF3] px-4 py-3 text-sm font-bold text-[#067647]"
        >
          Demande envoyée. Nous vous recontactons sous 24 à 48 h ouvrées.
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-[#FEF3F2] px-4 py-3 text-sm font-bold text-[#B42318]"
        >
          {error}
        </p>
      )}

      <p className="text-[11px] leading-5 text-[#8090A3]">
        Vos informations servent uniquement à répondre à votre demande. Voir
        notre{" "}
        <Link href="/confidentialite" className="underline">
          politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}
