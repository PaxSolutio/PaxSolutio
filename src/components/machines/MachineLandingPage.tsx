import Image from "next/image";
import Link from "next/link";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MachineQuoteForm from "./MachineQuoteForm";
import FinancingNotice from "./FinancingNotice";

import {
  machineAdvantages,
  machineSteps,
  type MachineCategory,
} from "@/data/machines";
import {
  contactPhoneDisplay,
  contactPhoneHref,
  contactWhatsAppHref,
} from "@/data/contact";

/*
 * Page d'arrivée d'une famille d'engins (mini-pelles, chariots…).
 * Conçue pour les campagnes Google Ads / LinkedIn : promesse claire en
 * haut de page, appels à l'action visibles, formulaire court en bas.
 */
export default function MachineLandingPage({
  category,
}: {
  category: MachineCategory;
}) {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: category.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white pb-14 pt-[150px] lg:pb-20 lg:pt-[170px]">
        <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#FFF4E2] opacity-70 blur-[50px]" />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div>
            <nav aria-label="Fil d'Ariane" className="mb-6 text-xs font-bold text-[#8090A3]">
              <Link href="/" className="hover:text-[#176BFF]">Accueil</Link>
              <span className="mx-2">/</span>
              <Link href="/engins" className="hover:text-[#176BFF]">Engins</Link>
              <span className="mx-2">/</span>
              <span className="text-[#071B33]">{category.shortName}</span>
            </nav>

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F2D9AE] bg-[#FFF8EC] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#E39B2D]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A12]">
                {category.kicker}
              </span>
            </div>

            <h1 className="text-[38px] font-extrabold leading-[1.04] tracking-[-0.05em] text-[#071B33] sm:text-[50px] lg:text-[58px]">
              {category.title}
              <span className="block text-[#176BFF]">{category.highlight}</span>
            </h1>

            <p className="mt-6 max-w-[600px] text-base leading-8 text-[#53677F] sm:text-[17px]">
              {category.intro}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {category.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm font-semibold text-[#34465D]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176BFF] text-[10px] font-black text-white">
                    ✓
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-lg bg-[#E39B2D] px-4 py-2 text-sm font-black uppercase tracking-[0.04em] text-[#16181C]">
                {category.priceLabel || "Prix sur devis"}
              </span>
              <span className="text-sm font-semibold text-[#657386]">
                Devis détaillé : machine, transport, douane, livraison.
              </span>
            </div>

            <FinancingNotice className="mt-6 max-w-[600px]" />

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
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#DDE5EF] bg-white px-7 text-sm font-extrabold text-[#071B33] transition hover:border-[#B9C7D8]"
              >
                Appeler le {contactPhoneDisplay}
              </a>

              <a
                href={contactWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#BFE8CF] bg-[#F1FBF5] px-7 text-sm font-extrabold text-[#137A3E] transition hover:border-[#8FD5AC]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[30px] border border-[#E2E8F0] bg-[#F3F6FA] shadow-[0_30px_70px_rgba(7,27,51,0.14)]">
              <Image
                src={category.heroImage}
                alt={category.heroImageAlt}
                width={category.heroImageWidth}
                height={category.heroImageHeight}
                priority
                sizes="(max-width: 1023px) 100vw, 600px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* GAMME */}
      <section className="border-t border-[#E8EDF4] bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[34px] font-extrabold tracking-[-0.045em] text-[#071B33] sm:text-[42px] lg:text-[48px]">
              {category.modelsTitle}
            </h2>
            <a href="#devis" className="text-sm font-extrabold text-[#176BFF]">
              Recevoir le catalogue complet →
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
            {category.models.map((model) => (
              <article
                key={model.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#E39B2D] bg-white"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-white p-4">
                  <Image
                    src={model.image}
                    alt={model.name}
                    width={760}
                    height={512}
                    sizes="(max-width: 640px) 100vw, 300px"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#071B33]">
                    {model.name}
                  </h3>

                  <dl className="mt-4 grid gap-2 text-sm">
                    {model.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-3">
                        <dt className="text-[#708096]">{spec.label}</dt>
                        <dd className="text-right font-bold text-[#071B33]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href="#devis"
                    className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#176BFF] px-4 text-xs font-extrabold text-[#176BFF] transition hover:bg-[#F2F7FF]"
                  >
                    Demander un devis
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-bold text-[#071B33]">
              {category.optionsTitle} :
            </span>
            {category.options.map((option) => (
              <span
                key={option}
                className="rounded-lg bg-[#071B33] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.06em] text-white"
              >
                {option}
              </span>
            ))}
          </div>

          {category.relatedOffer && (
            <Link
              href={category.relatedOffer.href}
              className="mt-8 inline-flex text-sm font-extrabold text-[#176BFF]"
            >
              {category.relatedOffer.label} →
            </Link>
          )}
        </div>
      </section>

      {/* POURQUOI PAXSOLUTIO */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E39B2D]">
            Pourquoi PaxSolutio
          </p>
          <h2 className="mt-3 max-w-[760px] text-[34px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#071B33] sm:text-[42px] lg:text-[48px]">
            Le prix de l&apos;import direct, la sécurité d&apos;un distributeur.
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {machineAdvantages.map((advantage, index) => (
              <div key={advantage.title} className="rounded-2xl border border-[#E2E8F0] bg-[#FBFCFE] p-6">
                <span className="text-xs font-black text-[#176BFF]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-[#071B33]">
                  {advantage.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#657386]">{advantage.text}</p>
              </div>
            ))}
          </div>

          <ol className="mt-12 grid gap-4 border-t border-[#E8EDF4] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {machineSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071B33] text-sm font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#071B33]">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#657386]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DEVIS */}
      <section id="devis" className="scroll-mt-28 bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="overflow-hidden rounded-[32px] border border-[#E1E8F0] bg-white shadow-[0_25px_80px_rgba(7,27,51,0.06)]">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-[#071B33] p-8 text-white sm:p-10">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#75A8FF]">
                  Devis gratuit
                </p>
                <h2 className="mt-4 text-[34px] font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-[42px] lg:text-[48px]">
                  Votre devis et le catalogue 2026.
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  Indiquez la machine qui vous intéresse : nous revenons vers vous
                  avec un devis détaillé et le catalogue complet.
                </p>

                <ul className="mt-8 space-y-3 text-sm font-bold text-white/85">
                  <li>✓ Étude sans engagement</li>
                  <li>✓ Réponse sous 24–48 h ouvrées</li>
                  <li>✓ Interlocuteur basé dans les Hauts-de-France</li>
                </ul>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#75A8FF]">
                    Contact direct
                  </p>
                  <a href={contactPhoneHref} className="mt-2 block text-lg font-extrabold !text-white">
                    {contactPhoneDisplay}
                  </a>
                  <a
                    href={contactWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#176BFF] px-4 text-xs font-extrabold !text-white"
                  >
                    Échanger sur WhatsApp →
                  </a>
                </div>
              </div>

              <div className="p-7 sm:p-10">
                <MachineQuoteForm
                  machineOptions={category.formOptions}
                  sourcePage={category.path}
                  category={category.shortName}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <h2 className="text-[34px] font-extrabold tracking-[-0.045em] text-[#071B33] sm:text-[42px] lg:text-[48px]">
            Questions fréquentes
          </h2>
          <div className="mt-8 divide-y divide-[#E8EDF4] border-y border-[#E8EDF4]">
            {category.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-[#071B33]">
                  {item.question}
                  <span className="text-[#176BFF] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-[#657386]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer quoteHref="#devis" />
    </main>
  );
}
