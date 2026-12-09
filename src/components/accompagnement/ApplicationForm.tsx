"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { submitLead } from "@/lib/leads/submitLead";

const DEPARTS: Record<string, string[]> = {
  mois: [
    "Janvier 2027", "Février 2027", "Mars 2027", "Mai 2027", "Juin 2027", "Juillet 2027",
    "Septembre 2027", "Novembre 2027", "Décembre 2027", "Pas encore de date",
  ],
  foire: [
    "Avril 2027 · départ A (machines, véhicules, électronique)",
    "Avril–mai 2027 · départ B (maison, sport, loisirs)",
    "Octobre 2027 (dates à confirmer)",
  ],
};

const FORMULES: Record<string, string> = { mois: "Sourcing du mois", foire: "Foires + sourcing" };

/* Candidature à l'accompagnement sourcing en Chine, envoyée dans les leads (projectType « accompagnement-chine »). */
export default function ApplicationForm() {
  const pathname = usePathname();
  const [formule, setFormule] = useState("foire");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => f.get(k)?.toString().trim() ?? "";
    setStatus("sending");
    setError("");
    try {
      await submitLead({
        type: "sourcing",
        name: get("nom"),
        company: get("societe") || undefined,
        email: get("email"),
        phone: get("telephone") || undefined,
        message: get("projet") || `Candidature ${FORMULES[formule]}`,
        sourcePage: pathname,
        website: get("website"),
        payload: {
          projectType: "accompagnement-chine",
          formule: FORMULES[formule],
          depart: get("depart"),
          produit: get("produit"),
          quantite: get("quantite"),
          budget: get("budget"),
          statut: get("statut"),
          motCle: get("motcle").toUpperCase() || undefined,
        },
      });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Une erreur est survenue. Réessayez.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-[#BFE8CF] bg-[#F1FBF5] p-8">
        <p className="text-xl font-extrabold text-[#071B33]">Candidature reçue, merci !</p>
        <p className="mt-3 text-[15px] leading-7 text-[#34465D]">
          On revient vers toi sous 48 h ouvrées pour un appel : on vérifie ensemble que le voyage vaut le coup pour ton
          projet, avant tout engagement.
        </p>
      </div>
    );
  }

  const field =
    "mt-2 w-full rounded-xl border border-[#DDE5EF] bg-white px-4 py-3 text-base text-[#071B33] outline-none focus:border-[#176BFF]";
  const label = "text-sm font-bold text-[#34465D]";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Prénom et nom *<input name="nom" required autoComplete="name" className={field} /></label>
        <label className={label}>Société<input name="societe" autoComplete="organization" className={field} /></label>
        <label className={label}>E-mail *<input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className={label}>WhatsApp / téléphone<input name="telephone" type="tel" autoComplete="tel" className={field} /></label>
        <label className={label}>
          Formule *
          <select name="formule" value={formule} onChange={(e) => setFormule(e.target.value)} className={field}>
            <option value="foire">Foires + sourcing</option>
            <option value="mois">Sourcing du mois</option>
          </select>
        </label>
        <label className={label}>
          Départ souhaité
          <select name="depart" key={formule} className={field}>
            {DEPARTS[formule].map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
      </div>
      <label className={label}>Produit recherché *<input name="produit" required placeholder="ex. mini-pelle 1,8 t, tatamis 4 cm" className={field} /></label>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className={label}>Quantité visée<input name="quantite" placeholder="ex. 1 conteneur 40 pieds" className={field} /></label>
        <label className={label}>
          Budget marchandise
          <select name="budget" className={field}>
            <option>Moins de 10 000 €</option><option>10 000 à 30 000 €</option><option>30 000 à 100 000 €</option><option>Plus de 100 000 €</option>
          </select>
        </label>
        <label className={label}>
          Statut
          <select name="statut" className={field}>
            <option>Société (Kbis)</option><option>Auto-entrepreneur</option><option>En création</option><option>Particulier</option>
          </select>
        </label>
      </div>
      <label className={label}>Mot-clé commenté (si tu viens d&apos;une vidéo)<input name="motcle" placeholder="ex. VOYAGE" className={field} /></label>
      <label className={label}>Ton projet en quelques lignes<textarea name="projet" rows={4} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-6 text-base font-extrabold !text-white transition hover:bg-[#0F5BE0] disabled:opacity-60">
        {status === "sending" ? "Envoi…" : "Envoyer ma candidature"}
      </button>
      {status === "error" && <p className="text-sm font-semibold text-red-600">{error}</p>}
      <p className="text-xs leading-5 text-[#8090A3]">
        Tes réponses servent uniquement à étudier ta candidature. Voir notre <a href="/confidentialite" className="underline">politique de confidentialité</a>.
      </p>
    </form>
  );
}
