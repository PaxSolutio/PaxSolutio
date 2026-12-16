import Image from "next/image";
import Link from "next/link";

import { googleRating, googleReviewsUrl, heroTestimonial } from "@/data/proofs";
import styles from "./Hero.module.css";

/*
 * Haut de page : une promesse claire, deux actions, une preuve.
 * - Le mot-clé « Sourcing en Chine » reste en tête du titre (référencement).
 * - Deux boutons seulement : le projet (action principale) et les produits en stock.
 * - Preuve immédiate : photo réelle d'un déchargement à Escaudain + avis Google.
 * La vidéo de présentation est déplacée juste en dessous (section #video).
 */
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="absolute left-[-180px] top-[120px] h-[500px] w-[500px] rounded-full bg-[#EAF2FF] blur-[30px]" />
      <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#E8F8FC] opacity-70 blur-[50px]" />

      <div className={styles.layout}>
        <div className="relative z-10 max-w-[760px]">
          <div className="hero-kicker mb-7 inline-flex items-center gap-3 rounded-full border border-[#DCE8F8] bg-[#F6FAFF] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#176BFF]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#48617F]">
              Interlocuteur en France · Présence en Chine
            </span>
          </div>

          <h1 className={styles.title}>
            Sourcing en Chine : on trouve l&apos;usine, on la vérifie,
            <span className="text-[#176BFF]"> on livre chez vous.</span>
          </h1>

          <p className={styles.description}>
            Vous voulez acheter en direct en Chine sans y aller ni prendre de
            risque&nbsp;? Nous trouvons et contrôlons vos fournisseurs, négocions
            les prix et organisons le transport jusqu&apos;à votre porte.
          </p>

          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#project"
              className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-7 text-sm font-extrabold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0F5BE0]"
            >
              Présenter mon projet
              <span className="ml-3 text-lg">→</span>
            </Link>

            <Link
              href="/offres"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#DDE5EF] bg-white px-7 text-sm font-extrabold text-[#071B33] transition duration-200 hover:border-[#B9C7D8] hover:bg-[#F8FAFC]"
            >
              Voir nos produits en stock
            </Link>
          </div>

          <div className="hero-credentials mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[#657386]">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-extrabold text-[#071B33] hover:text-[#176BFF]"
            >
              <span aria-hidden="true" className="tracking-[1px] text-[#E39B2D]">★★★★★</span>
              {googleRating.value} sur Google · {googleRating.count} avis
            </a>
            <span>
              Recherche fournisseur dès{" "}
              <strong className="font-extrabold text-[#071B33]">49,99&nbsp;€</strong>
            </span>
            <span>Réponse sous 48&nbsp;h</span>
            <a href="#video" className="font-extrabold text-[#176BFF]">
              ▶ Voir la vidéo (1:35)
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <div className="flex w-full max-w-[580px] flex-col gap-4">
            <figure className="relative m-0 overflow-hidden rounded-[24px] bg-[#EAF2FF] shadow-[0_24px_60px_rgba(7,27,51,0.12)]">
              <Image
                src="/livraisons/dechargement-escaudain.webp"
                alt="Déchargement d'un conteneur au chariot élévateur, avec une mini-pelle emballée, à l'entrepôt PaxSolutio d'Escaudain"
                width={1600}
                height={1200}
                priority
                sizes="(max-width: 1023px) 100vw, 580px"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 right-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#071B33]/85 px-4 py-2 text-[13px] font-bold text-white sm:bottom-4 sm:left-4">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Déchargement à notre entrepôt basé à Escaudain
              </figcaption>
            </figure>

            <figure className="m-0 rounded-[18px] border border-[#E2E8F0] bg-white px-5 py-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
              <blockquote className="m-0 text-[15px] leading-6 text-[#071B33]">
                « {heroTestimonial.quote} »
              </blockquote>
              <figcaption className="mt-2 text-[13px] font-bold text-[#657386]">
                {heroTestimonial.author} · {heroTestimonial.meta}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
