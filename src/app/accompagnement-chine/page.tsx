import type { Metadata } from "next";
import Link from "next/link";

import ApplicationForm from "@/components/accompagnement/ApplicationForm";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/header";

export const metadata: Metadata = {
  title: "Accompagnement sourcing en Chine : usines et Foire de Canton",
  description:
    "Va voir tes usines en Chine avec un sourceur : un départ chaque mois pour visiter les usines de ton produit, et des départs pendant la Foire de Canton. Petits groupes, sur candidature.",
  alternates: { canonical: "/accompagnement-chine" },
  openGraph: {
    title: "Accompagnement sourcing en Chine | PaxSolutio",
    description: "Visites d'usines et Foire de Canton 2027, en petit groupe, sur candidature.",
    url: "/accompagnement-chine",
  },
};

const MONTHS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];
const FAIR_MONTHS = new Set([3, 9]);

const formules = [
  {
    key: "mois",
    title: "Sourcing du mois",
    sub: "Un départ chaque mois, centré sur ton produit.",
    accent: false,
    items: [
      "Sélection des usines avant le départ, à partir de ton cahier des charges",
      "Visites d'usines dans les bonnes zones industrielles (machines, sport, mobilité…)",
      "Marchés de gros quand ils servent ton projet",
      "Négociation sur place, en chinois",
      "Rencontre avec un transitaire pour chiffrer le transport jusqu'à chez toi",
      "Compte rendu écrit : usines vues, prix, risques, prochaine étape",
    ],
    meta: [
      ["Durée", "4 à 6 jours sur place"],
      ["Groupe", "4 projets maximum par départ"],
      ["Quand", "Chaque mois, dates fixées avec toi"],
      ["Tarif", "Sur devis, selon le nombre d'usines et de villes"],
    ],
  },
  {
    key: "foire",
    title: "Foires + sourcing",
    sub: "Uniquement pendant les foires d'avril et d'octobre.",
    accent: true,
    items: [
      "Canton Fair : la phase qui correspond à ton produit",
      "Global Sources à Hong Kong quand elle tombe dans la même fenêtre",
      "Inscription acheteur et badge préparés avec toi",
      "Liste des stands à voir, triée avant le départ",
      "Visites des usines repérées sur la foire, dans les jours qui suivent",
      "Rencontre transitaire et chiffrage du transport",
    ],
    meta: [
      ["Durée", "7 à 10 jours sur place"],
      ["Groupe", "6 personnes maximum par départ"],
      ["Quand", "Avril et octobre 2027"],
      ["Tarif", "Sur devis, selon la phase et les usines"],
    ],
  },
];

const departs = [
  {
    title: "Départ A · machines, véhicules, électronique",
    sub: "Mini-pelles, engins, scooters électriques, outillage.",
    steps: [
      ["11–14 avr.", "Global Sources, Hong Kong (phase 1)", "Électronique grand public et composants"],
      ["15–19 avr.", "Canton Fair, phase 1 (Guangzhou)", "Machines, véhicules, électronique, outillage"],
      ["20–22 avr.", "Usines repérées sur la foire", "Visites, échantillons, négociation"],
      ["23 avr.", "Transitaire et bilan", "Chiffrage du transport, plan de commande"],
    ],
  },
  {
    title: "Départ B · maison, sport, loisirs",
    sub: "Tatamis, rings, équipement sportif, matériaux, mobilier.",
    steps: [
      ["23–27 avr.", "Canton Fair, phase 2", "Maison, matériaux de construction, mobilier"],
      ["28–30 avr.", "Usines entre les deux phases", "Visites, échantillons, négociation"],
      ["1–5 mai", "Canton Fair, phase 3", "Sport et loisirs, textile, santé"],
      ["6 mai", "Transitaire et bilan", "Chiffrage du transport, plan de commande"],
    ],
  },
];

const faq = [
  ["Pourquoi le vol et l'hôtel ne sont pas inclus ?", "On vend un accompagnement professionnel, pas un voyage tout compris. Tu gardes la main sur tes dates et ton budget, et on t'envoie une liste d'hôtels pratiques pour chaque étape."],
  ["Faut-il une société pour venir aux foires ?", "La Canton Fair et Global Sources sont réservées aux acheteurs professionnels. Un Kbis ou un équivalent facilite l'inscription ; on la prépare avec toi."],
  ["Quelle différence entre les deux formules ?", "Le départ du mois va droit aux usines de ton produit. Le départ foires permet de comparer des dizaines de fabricants en quelques jours, puis de visiter les meilleurs."],
  ["Et si je n'achète rien sur place ?", "Tu repars avec un compte rendu, des prix et des contacts vérifiés. La commande peut se faire plus tard, avec ou sans nous."],
  ["Et pour le visa ?", "Les conditions d'entrée en Chine changent régulièrement. On les vérifie avec toi au moment de ta candidature."],
];

const h2 = "text-[30px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#071B33] sm:text-[40px]";

export default function AccompagnementChinePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <main>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* HERO + frise 2027 */}
      <section className="bg-[#071B33] pt-[140px] text-white lg:pt-[160px]">
        <div className="mx-auto grid max-w-[1240px] items-end gap-10 px-6 lg:grid-cols-[1.25fr_1fr] lg:px-10">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFC977]">Accompagnement sourcing · Chine 2027</p>
            <h1 className="mt-4 text-[36px] font-extrabold leading-[1.04] tracking-[-0.05em] sm:text-[52px]">
              Va voir tes usines en Chine, avec quelqu&apos;un qui sait où regarder
            </h1>
          </div>
          <div>
            <p className="text-[17px] leading-8 text-white/80">
              Deux façons de partir : un départ chaque mois pour visiter les usines de ton produit, et un départ pendant les
              grandes foires d&apos;avril et d&apos;octobre. Petits groupes, sur candidature.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#candidature" className="inline-flex min-h-13 items-center rounded-xl bg-[#176BFF] px-6 py-3.5 text-sm font-extrabold !text-white transition hover:bg-[#0F5BE0]">
                Déposer ma candidature →
              </a>
              <a href="#formules" style={{ color: "#fff" }} className="inline-flex min-h-13 items-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-extrabold transition hover:border-white">
                Voir les formules
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1240px] px-6 pt-12 lg:px-10" aria-label="Calendrier des départs 2027">
          <div className="grid h-auto grid-cols-6 items-end gap-1.5 sm:h-[170px] sm:grid-cols-12">
            {MONTHS.map((m, i) => {
              const fair = FAIR_MONTHS.has(i);
              return (
                <div
                  key={m}
                  className={`flex h-[84px] flex-col justify-end rounded-t-[3px] px-1.5 pb-2 ${fair ? "text-[#16181C] sm:h-full" : "text-white sm:h-[58%]"}`}
                  style={{
                    background: fair
                      ? "repeating-linear-gradient(90deg,#D18A1F 0 3px,#E39B2D 3px 11px)"
                      : "repeating-linear-gradient(90deg,#0F5BE0 0 3px,#176BFF 3px 11px)",
                  }}
                >
                  <b className="text-[13px] font-extrabold leading-tight">{m}</b>
                  <small className={`mt-0.5 text-[11px] leading-tight ${fair ? "" : "hidden sm:block"}`}>
                    {fair ? "Canton Fair + Global Sources" : "Usines"}
                  </small>
                </div>
              );
            })}
          </div>
          <div className="h-3 bg-black/40" />
          <div className="flex flex-wrap gap-x-6 gap-y-2 py-5 text-sm text-white/75">
            <span><i className="mr-2 inline-block h-3.5 w-3.5 rounded-sm bg-[#176BFF] align-[-2px]" />Départ sourcing du mois</span>
            <span><i className="mr-2 inline-block h-3.5 w-3.5 rounded-sm bg-[#E39B2D] align-[-2px]" />Départ foires + sourcing</span>
          </div>
        </div>
      </section>

      {/* FORMULES */}
      <section id="formules" className="scroll-mt-24 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <h2 className={h2}>Deux formules, selon ton calendrier</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {formules.map((f) => (
              <article key={f.key} className="flex flex-col overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white">
                <div className={`px-7 py-6 ${f.accent ? "bg-[#E39B2D] text-[#16181C]" : "bg-[#071B33] text-white"}`}>
                  <h3 className="text-[22px] font-extrabold tracking-[-0.03em]">{f.title}</h3>
                  <p className="mt-1 text-sm opacity-85">{f.sub}</p>
                </div>
                <div className="flex flex-1 flex-col gap-5 px-7 py-6">
                  <ul className="space-y-2.5">
                    {f.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[15px] text-[#34465D]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176BFF] text-[10px] font-black text-white">✓</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1.5 border-t border-[#E8EDF4] pt-4 text-sm">
                    {f.meta.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="text-[#708096]">{k}</dt>
                        <dd className="font-semibold text-[#071B33]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href="#candidature" className="mt-auto inline-flex min-h-12 self-start items-center rounded-xl bg-[#176BFF] px-5 text-sm font-extrabold !text-white">
                    Candidater à ce départ →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOIRES */}
      <section id="foires" className="bg-[#071B33] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <h2 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-[40px]">Les départs foires du printemps 2027</h2>
          <p className="mt-3 text-white/65">Chaque phase de la Canton Fair montre d&apos;autres exposants : on part pendant celle de ton produit.</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {departs.map((d) => (
              <div key={d.title}>
                <h3 className="text-[20px] font-extrabold text-[#FFC977]">{d.title}</h3>
                <p className="mt-1 text-sm text-white/70">{d.sub}</p>
                <div className="mt-4">
                  {d.steps.map(([date, t, s]) => (
                    <div key={t} className="grid grid-cols-[6.5em_1fr] gap-4 border-t border-white/10 py-3">
                      <time className="text-[17px] font-extrabold">{date}</time>
                      <div><b className="block">{t}</b><span className="text-sm text-white/60">{s}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 border-l-[3px] border-[#E39B2D] pl-3 text-sm text-white/65">
            Dates prévues par les organisateurs, à confirmer sur leurs sites officiels avant de réserver. Les départs
            d&apos;octobre 2027 seront publiés dès l&apos;annonce des dates d&apos;automne.
          </p>
        </div>
      </section>

      {/* DÉROULÉ */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <h2 className={h2}>Comment ça se passe</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Candidature", "Tu décris ton produit, tes quantités et ton budget."],
              ["Appel", "On vérifie ensemble que le voyage vaut le coup pour ton projet."],
              ["Préparation", "Usines présélectionnées, rendez-vous, inscription aux foires."],
              ["Sur place", "Visites, négociation, transitaire, puis compte rendu écrit."],
            ].map(([t, s], i) => (
              <li key={t} className="rounded-2xl bg-[#F6F8FB] p-6">
                <b className="block text-lg font-extrabold text-[#071B33]"><span className="text-[#176BFF]">{i + 1}.</span> {t}</b>
                <p className="mt-2 text-sm leading-6 text-[#53677F]">{s}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-extrabold text-[#071B33]">Ce que l&apos;accompagnement comprend</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-[#34465D]">
                <li>La préparation et la sélection des fournisseurs</li>
                <li>L&apos;accompagnement sur place et la traduction</li>
                <li>La négociation et le compte rendu</li>
                <li>La mise en relation avec un transitaire</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#071B33]">Ce que tu réserves toi-même</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-[#34465D]">
                <li>Ton vol et ton hôtel, dans une liste d&apos;hôtels qu&apos;on te conseille près des foires et des usines</li>
                <li>Ton visa ou tes formalités d&apos;entrée</li>
                <li>Tes repas et tes déplacements personnels</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm text-[#53677F]">
            Pour préparer ton voyage, lis aussi notre guide gratuit{" "}
            <Link href="/guides/villes-usines-chine" className="font-bold text-[#176BFF]">la carte des villes-usines de Chine</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white pb-16 lg:pb-20">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <h2 className={h2}>Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-[#E8EDF4] border-y border-[#E8EDF4]">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-[#071B33]">
                  {q}<span className="text-[#176BFF] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-[#657386]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CANDIDATURE */}
      <section id="candidature" className="scroll-mt-24 bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <h2 className={h2}>Déposer ma candidature</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#53677F]">
              Deux minutes pour décrire ton projet. On te rappelle sous 48 h ouvrées pour vérifier ensemble que le voyage vaut
              le coup, avant tout engagement.
            </p>
            <p className="mt-4 text-sm text-[#708096]">Accompagnement professionnel, hors transport et hébergement.</p>
          </div>
          <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-[0_25px_70px_rgba(7,27,51,0.08)] sm:p-8">
            <ApplicationForm />
          </div>
        </div>
      </section>

      <Footer quoteHref="#candidature" />
    </main>
  );
}
