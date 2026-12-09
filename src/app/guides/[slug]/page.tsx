import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/header";
import GuideForm from "@/components/guides/GuideForm";
import { getGuide, guides } from "@/data/guides";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${guide.metaTitle} | PaxSolutio`,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const other = guides.filter((g) => g.slug !== guide.slug);

  return (
    <main>
      <Header />
      <section className="relative overflow-hidden bg-white pb-16 pt-[150px] lg:pb-24 lg:pt-[170px]">
        <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#EAF2FF] opacity-80 blur-[50px]" />
        <div className="relative mx-auto grid max-w-[1180px] items-start gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F2D9AE] bg-[#FFF8EC] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#E39B2D]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A12]">
                Guide gratuit · PDF de {guide.pages} pages
              </span>
            </div>
            <h1 className="text-[36px] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#071B33] sm:text-[50px]">
              {guide.title}
            </h1>
            <p className="mt-5 max-w-[600px] text-base leading-8 text-[#53677F] sm:text-[18px]">{guide.subtitle}</p>
            <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-[#8090A3]">Dans ce guide</p>
            <ul className="mt-4 space-y-3">
              {guide.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15px] font-semibold text-[#34465D]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#176BFF] text-[10px] font-black text-white">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            {guide.slug === "villes-usines-chine" && (
              <Link href="/accompagnement-chine" className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-[#F2D9AE] bg-[#FFF8EC] px-5 py-4 text-sm font-bold text-[#8A5A12]">
                ✈️ Envie d&apos;y aller ? Nos départs usines et Foire de Canton 2027
                <span aria-hidden="true">→</span>
              </Link>
            )}
            <p className="mt-8 text-sm leading-7 text-[#53677F]">
              Écrit par l&apos;équipe PaxSolutio, basée à Escaudain (59) et présente en Chine : la méthode que nous
              suivons pour chaque projet de nos clients.
            </p>
          </div>
          <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-[0_25px_70px_rgba(7,27,51,0.10)] sm:p-8 lg:sticky lg:top-32">
            <p className="text-xl font-extrabold tracking-[-0.03em] text-[#071B33]">Recevez le guide gratuitement</p>
            <p className="mb-6 mt-2 text-sm text-[#53677F]">Téléchargement immédiat après envoi.</p>
            <GuideForm slug={guide.slug} title={guide.title} pdf={guide.pdf} />
          </div>
        </div>
      </section>
      {other.length > 0 && (
        <section className="border-t border-[#E8EDF4] bg-[#F6F8FB] py-12">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-6 lg:px-10">
            <p className="text-sm font-bold text-[#34465D]">Autre guide gratuit</p>
            {other.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="text-sm font-extrabold text-[#176BFF]">
                {g.title} →
              </Link>
            ))}
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-xl bg-[#071B33] px-5 text-sm font-extrabold !text-white">
              Ou décrivez directement votre projet →
            </Link>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
