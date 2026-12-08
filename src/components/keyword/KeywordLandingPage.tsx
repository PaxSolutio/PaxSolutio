import Image from "next/image";
import Link from "next/link";

import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MachineQuoteForm from "@/components/machines/MachineQuoteForm";
import OfferDeliveries from "@/components/offers/OfferDeliveries";
import BuyVsRentCalculator from "./BuyVsRentCalculator";
import GrandSlamOffer from "@/components/offers/GrandSlamOffer";
import { grandSlamBySlug } from "@/data/grandSlam";

import { contactPhoneDisplay, contactPhoneHref, contactWhatsAppHref } from "@/data/contact";
import { deliveryMediaBySlug } from "@/data/deliveries";
import { googleReviewsUrl, testimonials } from "@/data/proofs";
import { keywordPages, miniPelleComparison, ringSizes, type KeywordPage } from "@/data/keywordPages";
import { commercialPrice } from "@/lib/commercial-pricing";
import { orderSpecifications } from "@/lib/offer-specs";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type OfferData = {
  slug: string;
  price_from: number | null;
  currency: string | null;
  price_label: string | null;
  specifications: Record<string, unknown> | null;
};

/** Lit le prix et les caractéristiques de la fiche publiée ; jamais bloquant. */
async function getOffer(slug: string): Promise<OfferData | null> {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("commercial_offers")
      .select("slug, price_from, currency, price_label, specifications")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) return null;
    return (data as OfferData | null) ?? null;
  } catch {
    return null;
  }
}

const h2 = "text-[30px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#071B33] sm:text-[38px]";

export default async function KeywordLandingPage({ page }: { page: KeywordPage }) {
  const offer = await getOffer(page.offerSlug);
  const price = commercialPrice(offer ?? {});
  const offerHref = `/offres/${page.offerSlug}`;
  const specs =
    offer?.specifications && typeof offer.specifications === "object"
      ? orderSpecifications(offer.specifications).slice(0, 10)
      : [];
  const media = deliveryMediaBySlug[page.offerSlug] ?? [];
  const grandSlam = grandSlamBySlug[page.offerSlug];
  const related = keywordPages.filter((item) => item.path !== page.path);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://paxsolutio.com" },
        { "@type": "ListItem", position: 2, name: page.breadcrumb, item: `https://paxsolutio.com${page.path}` },
      ],
    },
  ];

  return (
    <main>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-white pb-14 pt-[150px] lg:pb-20 lg:pt-[170px]">
        <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#FFF4E2] opacity-70 blur-[50px]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <nav aria-label="Fil d'Ariane" className="mb-6 text-xs font-bold text-[#8090A3]">
              <Link href="/" className="hover:text-[#176BFF]">Accueil</Link>
              <span className="mx-2">/</span>
              <span className="text-[#071B33]">{page.breadcrumb}</span>
            </nav>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F2D9AE] bg-[#FFF8EC] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#E39B2D]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A12]">{page.kicker}</span>
            </div>
            <h1 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#071B33] sm:text-[48px] lg:text-[54px]">
              {page.title}
              <span className="block text-[#176BFF]">{page.highlight}</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-base leading-8 text-[#53677F] sm:text-[17px]">{page.intro}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {page.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm font-semibold text-[#34465D]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176BFF] text-[10px] font-black text-white">✓</span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F9FBFD] p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                {price.amount !== null && (
                  <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#708096]">{price.label}</span>
                )}
                <span className="text-[32px] font-extrabold tracking-[-0.04em] text-[#071B33]">{price.text}</span>
                {price.tax && <span className="text-xs font-semibold text-[#708096]">{price.tax}</span>}
              </div>
              <p className="mt-2 text-sm leading-6 text-[#53677F]">{page.priceNote}</p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#devis" className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-7 text-sm font-extrabold !text-white transition hover:-translate-y-0.5 hover:bg-[#0F5BE0]">
                Demander un devis<span className="ml-3 text-lg">→</span>
              </a>
              <a href={contactPhoneHref} className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#DDE5EF] bg-white px-7 text-sm font-extrabold text-[#071B33] transition hover:border-[#B9C7D8]">
                Appeler le {contactPhoneDisplay}
              </a>
              <a href={contactWhatsAppHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#BFE8CF] bg-[#F1FBF5] px-7 text-sm font-extrabold text-[#137A3E] transition hover:border-[#8FD5AC]">
                WhatsApp
              </a>
            </div>
            <Link href={offerHref} className="mt-5 inline-flex text-sm font-extrabold text-[#176BFF]">
              {page.offerLinkLabel} →
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="overflow-hidden rounded-[30px] border border-[#E2E8F0] bg-white shadow-[0_30px_70px_rgba(7,27,51,0.14)]">
              <Image
                src={page.heroImage.src}
                alt={page.heroImage.alt}
                width={page.heroImage.width}
                height={page.heroImage.height}
                priority
                sizes="(max-width: 1023px) 100vw, 480px"
                className="h-auto max-h-[560px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {grandSlam && (
        <section className="bg-white pb-16 lg:pb-20">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <GrandSlamOffer offer={grandSlam} quoteHref="#devis" />
          </div>
        </section>
      )}

      {/* CONTENU */}
      <section className="border-t border-[#E8EDF4] bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-6 lg:grid-cols-2 lg:px-10">
          {page.sections.map((section) => (
            <article key={section.title} className="rounded-[24px] border border-[#E2E8F0] bg-white p-7 sm:p-9">
              <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.03em] text-[#071B33] sm:text-[28px]">{section.title}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="mt-4 text-[15px] leading-7 text-[#53677F]">{text}</p>
              ))}
              {section.list && (
                <ul className="mt-5 space-y-2.5">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 text-sm font-semibold text-[#34465D]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E39B2D]" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* BLOC SPÉCIFIQUE */}
      {page.extra === "buy-vs-rent" && (
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
            <h2 className={h2}>Acheter ou louer : faites le calcul</h2>
            <p className="mt-4 max-w-[720px] text-[15px] leading-7 text-[#53677F]">
              Entrez le prix de location qu&apos;on vous propose et votre nombre de jours de chantier par an.
            </p>
            <div className="mt-8">
              <BuyVsRentCalculator purchasePrice={price.amount} />
            </div>
          </div>
        </section>
      )}

      {page.extra === "compare-mini-pelles" && (
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
            <h2 className={h2}>1 t, 1,5 t ou 2 t : laquelle choisir ?</h2>
            <div className="mt-8 overflow-x-auto rounded-[20px] border border-[#E2E8F0]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-[#071B33] text-white">
                  <tr>
                    {["Modèle", "Poids", "Prof. de fouille", "Moteur", "Poste"].map((h) => (
                      <th key={h} className="px-5 py-4 text-xs font-extrabold uppercase tracking-[0.08em]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {miniPelleComparison.map((row) => (
                    <tr key={row.model} className={row.highlight ? "bg-[#FFF8EC] font-bold" : "border-t border-[#E8EDF4]"}>
                      <td className="px-5 py-4 font-extrabold text-[#071B33]">{row.model}</td>
                      <td className="px-5 py-4 text-[#34465D]">{row.weight}</td>
                      <td className="px-5 py-4 text-[#34465D]">{row.depth}</td>
                      <td className="px-5 py-4 text-[#34465D]">{row.engine}</td>
                      <td className="px-5 py-4 text-[#34465D]">{row.cab}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link href="/engins/mini-pelles" className="mt-6 inline-flex text-sm font-extrabold text-[#176BFF]">
              Voir toute notre gamme de mini-pelles →
            </Link>
          </div>
        </section>
      )}

      {page.extra === "ring-sizes" && (
        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
            <h2 className={h2}>Trois tailles de ring</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {ringSizes.map((ring) => {
                const isCatalogue = ring.price === "catalogue";
                return (
                  <div key={ring.size} className={`rounded-[22px] border p-6 ${isCatalogue ? "border-[#176BFF] bg-[#F2F7FF]" : "border-[#E2E8F0] bg-white"}`}>
                    <p className="text-[28px] font-extrabold tracking-[-0.04em] text-[#071B33]">{ring.size}</p>
                    <p className="mt-2 text-sm text-[#53677F]">{ring.use}</p>
                    <p className="mt-4 text-sm font-extrabold text-[#176BFF]">{isCatalogue ? price.text : ring.price}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CARACTÉRISTIQUES (lues dans la fiche) */}
      {specs.length > 0 && (
        <section className="bg-[#F6F8FB] py-16 lg:py-20">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
            <h2 className={h2}>Caractéristiques principales</h2>
            <dl className="mt-8 grid overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white md:grid-cols-2">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-[#EEF2F7] px-6 py-4">
                  <dt className="text-sm text-[#708096]">{label}</dt>
                  <dd className="text-right text-sm font-bold text-[#071B33]">{String(value)}</dd>
                </div>
              ))}
            </dl>
            <Link href={offerHref} className="mt-6 inline-flex text-sm font-extrabold text-[#176BFF]">
              Toutes les caractéristiques sur la fiche →
            </Link>
          </div>
        </section>
      )}

      {/* LIVRAISONS */}
      {media.length > 0 && (
        <section className="bg-white pb-6 pt-2 lg:pb-10">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
            <OfferDeliveries media={media} />
          </div>
        </section>
      )}

      {/* AVIS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <h2 className={h2}>Ce que disent nos clients</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.author} className="rounded-[22px] border border-[#E2E8F0] bg-[#F9FBFD] p-6">
                <p className="text-[#E39B2D]" aria-label="5 étoiles sur 5">★★★★★</p>
                <blockquote className="mt-3 text-[15px] leading-7 text-[#34465D]">« {item.quote} »</blockquote>
                <figcaption className="mt-4 text-sm font-extrabold text-[#071B33]">
                  {item.author}
                  {item.company && <span className="block text-xs font-semibold text-[#708096]">{item.company}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex text-sm font-extrabold text-[#176BFF]">
            Voir tous nos avis sur Google →
          </a>
        </div>
      </section>

      {/* DEVIS */}
      <section id="devis" className="scroll-mt-28 bg-[#F6F8FB] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="overflow-hidden rounded-[32px] border border-[#E1E8F0] bg-white shadow-[0_25px_80px_rgba(7,27,51,0.06)]">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-[#071B33] p-8 text-white sm:p-10">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#75A8FF]">Devis gratuit</p>
                <h2 className="mt-4 text-[32px] font-extrabold leading-[1.1] tracking-[-0.045em] sm:text-[40px]">
                  Recevez votre devis détaillé.
                </h2>
                <ul className="mt-8 space-y-3 text-sm font-bold text-white/85">
                  <li>✓ Étude sans engagement</li>
                  <li>✓ Réponse sous 24–48 h ouvrées</li>
                  <li>✓ Interlocuteur basé à Escaudain (59)</li>
                </ul>
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#75A8FF]">Contact direct</p>
                  <a href={contactPhoneHref} className="mt-2 block text-lg font-extrabold !text-white">{contactPhoneDisplay}</a>
                  <a href={contactWhatsAppHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#176BFF] px-4 text-xs font-extrabold !text-white">
                    Échanger sur WhatsApp →
                  </a>
                </div>
              </div>
              <div className="p-7 sm:p-10">
                <MachineQuoteForm machineOptions={page.quote.machineOptions} sourcePage={page.path} category={page.quote.category} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[900px] px-6 lg:px-10">
          <h2 className={h2}>Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-[#E8EDF4] border-y border-[#E8EDF4]">
            {page.faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-extrabold text-[#071B33]">
                  {item.question}
                  <span className="text-[#176BFF] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-[#657386]">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#8090A3]">À lire aussi</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="inline-flex rounded-xl border border-[#DDE5EF] px-4 py-2.5 text-sm font-extrabold text-[#071B33] transition hover:border-[#176BFF] hover:text-[#176BFF]">
                    {item.breadcrumb}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer quoteHref="#devis" />
    </main>
  );
}
