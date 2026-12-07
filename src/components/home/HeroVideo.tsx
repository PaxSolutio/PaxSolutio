"use client";

import { useState } from "react";

/*
 * Vidéo de présentation affichée dans le hero, à la place de l'ancien
 * schéma « Sourcer → Vérifier → Expédier → Livrer ».
 * La vidéo n'est chargée qu'au clic (aucun lancement automatique au
 * chargement de la page) pour préserver la vitesse d'affichage.
 */
export default function HeroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[360px]">
      <div
        className="relative w-full overflow-hidden rounded-[30px] bg-[#071B33] shadow-[0_30px_70px_rgba(7,27,51,0.22)]"
        style={{ aspectRatio: "9 / 16" }}
      >
        {!playing ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- même miniature que la section vidéo existante */}
            <img
              src="/videos/paxsolutio-video-cover.webp"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/95 via-[#071B33]/25 to-[#071B33]/20" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Présentation
              </span>

              <span className="text-xs font-bold text-white/70">01:35</span>
            </div>

            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Lire la vidéo de présentation de PaxSolutio"
              className="group absolute left-1/2 top-[40%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#176BFF] text-xl text-white shadow-[0_14px_45px_rgba(23,107,255,.5)] transition duration-300 group-hover:scale-105">
                ▶
              </span>

              <span className="text-sm font-extrabold text-white">
                Voir la vidéo
              </span>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-[19px] font-black leading-[1.08] tracking-[-0.035em] text-white sm:text-[24px]">
                Plus qu&apos;un intermédiaire.
                <span className="block text-[#75A8FF]">
                  Une présence sur le terrain.
                </span>
              </p>

              <p className="mt-3 hidden text-sm leading-6 text-white/65 sm:block">
                Sourcing, contrôle qualité et logistique, de la Chine
                jusqu&apos;à votre site.
              </p>
            </div>
          </>
        ) : (
          <video
            src="/videos/paxsolutio-presentation.mp4"
            className="absolute inset-0 h-full w-full bg-black object-cover"
            controls
            autoPlay
            playsInline
            preload="metadata"
          >
            Votre navigateur ne permet pas la lecture de cette vidéo.
          </video>
        )}
      </div>
    </div>
  );
}
