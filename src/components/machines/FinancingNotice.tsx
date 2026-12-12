/*
 * Encart « Payez en 3 à 12 fois » des pages engins.
 *
 * Depuis le 20 novembre 2026, le paiement fractionné relève du crédit à la
 * consommation : toute mise en avant doit porter la mention
 * « Attention ! Un crédit coûte de l'argent et doit être remboursé. », et la
 * publicité ne peut pas insister sur la facilité d'obtenir le crédit.
 * Ne pas ajouter de mensualité ni de taux ici sans l'exemple représentatif
 * complet fourni par le partenaire de financement.
 */
export const creditWarning =
  "Attention ! Un crédit coûte de l'argent et doit être remboursé.";

export default function FinancingNotice({
  href = "#devis",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label="Paiement en plusieurs fois"
      className={`rounded-2xl border border-[#CFE0FF] bg-[#F2F7FF] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 ${className}`}
    >
      <div>
        <p className="text-base font-extrabold tracking-[-0.02em] text-[#071B33]">
          Payez en 3 à 12 fois
        </p>
        <p className="mt-1 max-w-[560px] text-sm leading-6 text-[#53677F]">
          Étalez le règlement de votre machine avec notre partenaire de
          financement, sous réserve d&apos;acceptation de votre dossier.
        </p>
        <p className="mt-2 text-xs font-semibold text-[#657386]">{creditWarning}</p>
      </div>
      <a
        href={href}
        className="mt-4 inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-[#176BFF] bg-white px-5 text-xs font-extrabold text-[#176BFF] transition hover:bg-[#E8F0FF] sm:mt-0"
      >
        Demander une simulation
      </a>
    </aside>
  );
}
