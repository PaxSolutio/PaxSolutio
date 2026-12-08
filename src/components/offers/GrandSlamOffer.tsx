import type { GrandSlamOffer as GrandSlamOfferData, GrandSlamPillar } from "@/data/grandSlam";

/*
 * Bloc « offre grand chelem » : 4 engagements chiffrés + stock réel.
 * Affiché sur la fiche et sur les pages mini-pelle.
 */

function PillarIcon({ icon }: { icon: GrandSlamPillar["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true,
  };
  switch (icon) {
    case "bucket":
      return (
        <svg {...common}>
          <path d="M4 7h16l-2.5 9a3 3 0 0 1-2.9 2.2H9.4A3 3 0 0 1 6.5 16L4 7Z" />
          <path d="M8 18.2V21M12 18.2V21M16 18.2V21" />
        </svg>
      );
    case "truck":
      return (
        <svg {...common}>
          <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7" />
          <circle cx="7" cy="17.5" r="1.8" />
          <circle cx="17.5" cy="17.5" r="1.8" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.6 2.9 8 7 10 4.1-2 7-5.4 7-10V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12.5 2.8 2.8L16.5 9.5" />
        </svg>
      );
  }
}

function formatDate(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export default function GrandSlamOffer({
  offer,
  quoteHref = "#demande-devis",
}: {
  offer: GrandSlamOfferData;
  quoteHref?: string;
}) {
  const { stock } = offer;
  const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

  return (
    <section id="offre-complete" className="scroll-mt-24 overflow-hidden rounded-[30px] bg-[#071B33] text-white shadow-[0_25px_70px_rgba(7,27,51,0.18)]">
      <div className="p-7 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#75A8FF]">{offer.kicker}</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-[38px]">{offer.title}</h2>
          </div>
          <div className="rounded-2xl border border-[#E39B2D]/40 bg-[#E39B2D]/10 px-5 py-3">
            <p className="text-sm font-extrabold text-[#FFC977]">
              {stock.available > 0
                ? `${plural(stock.available, "machine")} ${stock.available > 1 ? "disponibles" : "disponible"} tout de suite`
                : "Stock actuel épuisé"}
            </p>
            {stock.nextQuantity > 0 && (
              <p className="mt-1 text-xs font-semibold text-white/70">
                Arrivage de {stock.nextArrival} : {plural(stock.nextQuantity, "machine")}, réservables dès maintenant
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offer.pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176BFF] text-white">
                <PillarIcon icon={pillar.icon} />
              </div>
              <h3 className="mt-4 text-base font-extrabold">{pillar.title}</h3>
              {pillar.value && <p className="mt-1 text-sm font-extrabold text-[#75A8FF]">{pillar.value}</p>}
              <p className="mt-3 text-sm leading-6 text-white/70">{pillar.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="max-w-[720px] text-xs leading-5 text-white/55">
            {offer.conditions} Stock mis à jour le {formatDate(stock.updatedAt)}.
          </p>
          <a
            href={quoteHref}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#176BFF] px-6 text-sm font-extrabold !text-white transition hover:bg-[#0F5BE0]"
          >
            Réserver ma machine →
          </a>
        </div>
      </div>
    </section>
  );
}
