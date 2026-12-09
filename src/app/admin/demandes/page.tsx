import { requireAdminPage } from "@/lib/admin-access";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { trackedLinks } from "@/data/trackedLinks";

export const dynamic = "force-dynamic";

type LeadRow = {
  id: string;
  type: string;
  name: string | null;
  company: string | null;
  source_page: string | null;
  payload: Record<string, unknown> | null;
  created_at: string;
};

type Origin = { canal?: string; campagne?: string; pageArrivee?: string; referent?: string };

function originOf(lead: LeadRow): Origin {
  const o = lead.payload?.origine;
  return o && typeof o === "object" ? (o as Origin) : {};
}

const monthKey = (iso: string) => iso.slice(0, 7);
const monthLabel = (key: string) =>
  new Date(`${key}-15T12:00:00`).toLocaleDateString("fr-FR", { month: "short", year: "2-digit" });

export default async function AdminLeadsPage() {
  await requireAdminPage();

  const since = new Date();
  since.setMonth(since.getMonth() - 5, 1);
  since.setHours(0, 0, 0, 0);

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("leads")
    .select("id, type, name, company, source_page, payload, created_at")
    .gte("created_at", since.toISOString())
    .order("created_at", { ascending: false })
    .limit(1000);

  const leads = (data ?? []) as LeadRow[];

  const months: string[] = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(since);
    d.setMonth(since.getMonth() + i);
    months.push(d.toISOString().slice(0, 7));
  }

  const table = new Map<string, Record<string, number>>();
  for (const lead of leads) {
    const canal = originOf(lead).canal ?? "Non renseigné";
    const row = table.get(canal) ?? {};
    const m = monthKey(lead.created_at);
    row[m] = (row[m] ?? 0) + 1;
    table.set(canal, row);
  }
  const rows = [...table.entries()]
    .map(([canal, counts]) => ({ canal, counts, total: Object.values(counts).reduce((a, b) => a + b, 0) }))
    .sort((a, b) => b.total - a.total);

  const cell = "px-4 py-3 text-sm";

  return (
    <main className="min-h-screen bg-[#06101d] px-5 py-8 text-white lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="border-b border-white/10 pb-6">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">Suivi des demandes</div>
          <h1 className="mt-2 text-3xl font-semibold">D&apos;où viennent les demandes</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
            Chaque formulaire envoyé depuis le site garde l&apos;origine de la visite : lien marqué (bio, annonce,
            catalogue), clic publicitaire ou site référent. « Non renseigné » = demandes reçues avant la mise en place
            du suivi.
          </p>
        </div>

        {error && (
          <p className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
            Impossible de lire les demandes : {error.message}
          </p>
        )}

        <section className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#081321]">
          <h2 className="border-b border-white/10 px-5 py-4 text-sm font-semibold">Demandes par origine, 6 derniers mois</h2>
          <table className="w-full min-w-[720px] text-left">
            <thead className="text-xs uppercase tracking-[0.1em] text-slate-500">
              <tr>
                <th className={cell}>Origine</th>
                {months.map((m) => (
                  <th key={m} className={`${cell} text-right`}>{monthLabel(m)}</th>
                ))}
                <th className={`${cell} text-right`}>Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr><td className={`${cell} text-slate-400`} colSpan={months.length + 2}>Aucune demande sur la période.</td></tr>
              )}
              {rows.map((r) => (
                <tr key={r.canal} className="border-t border-white/5">
                  <td className={`${cell} font-semibold`}>{r.canal}</td>
                  {months.map((m) => (
                    <td key={m} className={`${cell} text-right text-slate-300`}>{r.counts[m] ?? "·"}</td>
                  ))}
                  <td className={`${cell} text-right font-semibold text-blue-300`}>{r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#081321]">
          <h2 className="border-b border-white/10 px-5 py-4 text-sm font-semibold">Dernières demandes</h2>
          <table className="w-full min-w-[900px] text-left">
            <thead className="text-xs uppercase tracking-[0.1em] text-slate-500">
              <tr>
                <th className={cell}>Date</th>
                <th className={cell}>Contact</th>
                <th className={cell}>Demande</th>
                <th className={cell}>Origine</th>
                <th className={cell}>Campagne / référent</th>
                <th className={cell}>Page d&apos;arrivée</th>
              </tr>
            </thead>
            <tbody>
              {leads.slice(0, 100).map((lead) => {
                const o = originOf(lead);
                const kind = (lead.payload?.projectType as string | undefined) ?? lead.type;
                return (
                  <tr key={lead.id} className="border-t border-white/5 align-top">
                    <td className={`${cell} whitespace-nowrap text-slate-400`}>
                      {new Date(lead.created_at).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "2-digit" })}
                    </td>
                    <td className={cell}>{[lead.name, lead.company].filter(Boolean).join(" · ") || "—"}</td>
                    <td className={`${cell} text-slate-300`}>{kind}<span className="block text-xs text-slate-500">{lead.source_page}</span></td>
                    <td className={`${cell} font-semibold`}>{o.canal ?? "Non renseigné"}</td>
                    <td className={`${cell} text-slate-300`}>{o.campagne ?? o.referent ?? "—"}</td>
                    <td className={`${cell} text-slate-400`}>{o.pageArrivee ?? "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#081321] p-5">
          <h2 className="text-sm font-semibold">Liens à utiliser hors du site</h2>
          <p className="mt-1 text-xs text-slate-500">
            Mettez ces liens dans vos bios, annonces et documents : chaque demande qui en vient sera reconnue.
          </p>
          <ul className="mt-4 space-y-3">
            {trackedLinks.map((l) => (
              <li key={l.usage} className="text-sm">
                <span className="text-slate-400">{l.usage}</span>
                <code className="mt-1 block select-all break-all rounded-lg bg-black/30 px-3 py-2 text-xs text-blue-200">{l.url}</code>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
