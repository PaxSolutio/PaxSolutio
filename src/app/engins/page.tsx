import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MachineQuoteForm from "@/components/machines/MachineQuoteForm";
import FinancingNotice from "@/components/machines/FinancingNotice";

import { machineAdvantages, machineCategories } from "@/data/machines";
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from "@/data/contact";

export const metadata: Metadata = {
  title: "Engins de chantier & manutention en import direct",
  description:
    "Mini-pelles, chariots élévateurs, broyeurs radiocommandés et engins de manutention importés en direct, contrôlés avant départ et livrés sur votre site. Devis détaillé, interlocuteur en France.",
  alternates: { canonical: "/engins" },
  openGraph: {
    title: "Engins de chantier & manutention en import direct | PaxSolutio",
    description:
      "Mini-pelles, chariots élévateurs et engins de manutention importés en direct et livrés sur votre site.",
    url: "/engins",
  },
};

const flailMowers = [
  {
    name: "Broyeur MK800-G",
    text: "Diesel, 80 cm de coupe · 4 290 €",
    href: "/offres/broyeur-radiocommande-chenilles-mk800-g",
    image: "/engins/broyeur-mk800g.webp",
  },
  {
    name: "Broyeur MK1000-T",
    text: "Version renforcée, arceau et gyrophare · 5 490 €",
    href: "/offres/broyeur-radiocommande-chenilles-mk1000-t",
    image: "/engins/broyeur-mk1000t.webp",
  },
];

const allMachineOptions = [
  ...machineCategories.flatMap((category) =>
    category.formOptions.filter((option) => option !== "Je ne sais pas encore")
  ),
  "Broyeur radiocommandé MK800-G",
  "Broyeur radiocommandé MK1000-T",
];

export default function EnginsPage() {
  return (
    <main>
      <Header />

      <section className="relative overflow-hidden bg-white pb-14 pt-[150px] lg:pb-16 lg:pt-[170px]">
        <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#FFF4E2] opacity-70 blur-[50px]" />

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F2D9AE] bg-[#FFF8EC] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#E39B2D]" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A12]">
              Catalogue engins & manutention 2026
            </span>
          </div>

          <h1 className="max-w-[900px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.05em] text-[#071B33] sm:text-[52px] lg:text-[60px]">
            Engins de chantier et de manutention,
            <span className="block text-[#176BFF]">en import direct.</span>
          </h1>

          <p className="mt-6 max-w-[680px] text-base leading-8 text-[#53677F] sm:text-[17px]">
            Sélectionnés en usine, contrôlés avant départ, livrés jusqu&apos;à
            votre site. Un devis détaillé poste par poste et un interlocuteur
            unique en France.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#devis"
              className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-7 text-sm font-extrabold !text-white transition hover:-translate-y-0.5 hover:bg-[#0F5BE0]"
            >
              Demander un devis
              <span className="ml-3 text-lg">→</span>
            </a>
            <a
              href={contactPhoneHref}
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#DDE5EF] bg-white px-7 text-sm font-extrabold text-[#071B33]"
            >
              Appeler le {contactPhoneDisplay}
            </a>
            <a
              href={contactWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#BFE8CF] bg-[#F1FBF5] px-7 text-sm font-extrabold text-[#137A3E]"
            >
              WhatsApp
            </a>
          </div>

          <FinancingNotice className="mt-8 max-w-[760px]" />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {machineCategories.map((category) => (
              <Link
                key={category.slug}
                href={category.path}
                className="group overflow-hidden rounded-[24px] border border-[#E2E8F0] border-t-4 border-t-[#E39B2D] bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,27,51,0.10)]"
              >
                <div className="flex aspect-[16/9] items-center justify-center bg-white p-6">
                  <Image
                    src={category.models[Math.min(2, category.models.length - 1)].image}
                    alt={category.shortName}
                    width={760}
                    height={512}
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#EEF2F7] p-6">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-[#071B33]">
                      {category.shortName}
                    </h2>
                    <p className="mt-1 text-sm text-[#657386]">{category.metaTitle}</p>
                  </div>
                  <span className="text-2xl text-[#176BFF] transition group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#071B33]">
              Broyeurs radiocommandés
            </h2>
            <p className="mt-2 max-w-[760px] text-base leading-7 text-[#657386]">
              Débroussaillage à distance sur talus, fossés et friches. Machines neuves en stock en
              Europe, mise en service et SAV en France.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {flailMowers.map((mower) => (
                <Link
                  key={mower.href}
                  href={mower.href}
                  className="group overflow-hidden rounded-[24px] border border-[#E2E8F0] border-t-4 border-t-[#E39B2D] bg-white transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,27,51,0.10)]"
                >
                  <div className="flex aspect-[16/9] items-center justify-center bg-white p-6">
                    <Image
                      src={mower.image}
                      alt={mower.name}
                      width={760}
                      height={512}
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-[#EEF2F7] p-6">
                    <div>
                      <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#071B33]">
                        {mower.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#657386]">{mower.text}</p>
                    </div>
                    <span className="text-2xl text-[#176BFF] transition group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E8EDF4] bg-[#F6F8FB] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {machineAdvantages.map((advantage) => (
            <div key={advantage.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="text-base font-extrabold text-[#071B33]">{advantage.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#657386]">{advantage.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="devis" className="scroll-mt-28 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[860px] px-6 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E39B2D]">
            Devis gratuit
          </p>
          <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#071B33] sm:text-[42px] lg:text-[48px]">
            Votre devis et le catalogue 2026.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#657386]">
            Réponse sous 24–48 h ouvrées, sans engagement.
          </p>
          <div className="mt-8">
            <MachineQuoteForm
              machineOptions={[...allMachineOptions, "Autre engin"]}
              sourcePage="/engins"
              category="Engins"
            />
          </div>
        </div>
      </section>

      <Footer quoteHref="#devis" />
    </main>
  );
}
