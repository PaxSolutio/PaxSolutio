"use client";

import { useState } from "react";

/*
 * Calculateur achat / location. Aucun tarif de location n'est inventé :
 * le visiteur saisit le prix qu'on lui propose. La revente n'est pas comptée.
 */
export default function BuyVsRentCalculator({ purchasePrice }: { purchasePrice: number | null }) {
  const [price, setPrice] = useState(purchasePrice ? String(Math.round(purchasePrice)) : "");
  const [dailyRent, setDailyRent] = useState("");
  const [daysPerYear, setDaysPerYear] = useState("");

  const p = Number(price.replace(/\s/g, "").replace(",", "."));
  const r = Number(dailyRent.replace(/\s/g, "").replace(",", "."));
  const d = Number(daysPerYear.replace(/\s/g, "").replace(",", "."));
  const valid = p > 0 && r > 0;
  const breakEven = valid ? Math.ceil(p / r) : null;
  const yearlyRent = valid && d > 0 ? r * d : null;
  const years = yearlyRent ? p / yearlyRent : null;
  const euro = (n: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

  const field =
    "mt-2 w-full rounded-xl border border-[#DDE5EF] bg-white px-4 py-3 text-base font-bold text-[#071B33] outline-none focus:border-[#176BFF]";

  return (
    <div className="grid gap-8 rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-[0_14px_40px_rgba(7,27,51,0.06)] sm:p-8 lg:grid-cols-2">
      <div className="grid gap-5">
        <label className="text-sm font-bold text-[#34465D]">
          Prix d&apos;achat de la machine (€)
          <input inputMode="decimal" className={field} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Ex. 10 000" />
        </label>
        <label className="text-sm font-bold text-[#34465D]">
          Prix de location qu&apos;on vous propose, par jour (€)
          <input inputMode="decimal" className={field} value={dailyRent} onChange={(e) => setDailyRent(e.target.value)} placeholder="Votre devis de location" />
        </label>
        <label className="text-sm font-bold text-[#34465D]">
          Jours d&apos;utilisation par an
          <input inputMode="numeric" className={field} value={daysPerYear} onChange={(e) => setDaysPerYear(e.target.value)} placeholder="Ex. 40" />
        </label>
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-[#F6F8FB] p-6" aria-live="polite">
        {breakEven ? (
          <>
            <p className="text-sm font-bold text-[#53677F]">La machine est remboursée après</p>
            <p className="mt-1 text-[40px] font-extrabold tracking-[-0.04em] text-[#176BFF]">
              {breakEven} jours
            </p>
            <p className="text-sm text-[#53677F]">de location évitée.</p>
            {yearlyRent && years ? (
              <p className="mt-5 text-sm leading-7 text-[#34465D]">
                À {d} jours par an, la location vous coûterait <strong>{euro(yearlyRent)}</strong> par an.
                L&apos;achat est amorti en <strong>{years < 1 ? "moins d'un an" : `${years.toFixed(1).replace(".", ",")} ans`}</strong>.
              </p>
            ) : null}
            <p className="mt-5 text-xs leading-6 text-[#708096]">
              Calcul indicatif, hors carburant, entretien, assurance et valeur de revente.
            </p>
          </>
        ) : (
          <p className="text-sm leading-7 text-[#53677F]">
            Indiquez le prix d&apos;achat et le prix de location à la journée qu&apos;on vous propose : le
            calcul s&apos;affiche ici.
          </p>
        )}
      </div>
    </div>
  );
}
