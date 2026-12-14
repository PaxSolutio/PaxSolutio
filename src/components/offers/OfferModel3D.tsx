"use client";

import Script from "next/script";
import { createElement, useState } from "react";

import type { OfferModel3D as Model } from "@/data/models3d";

/*
 * Visualiseur 3D (<model-viewer>, Google) : le client fait tourner la machine
 * et touche les pastilles pour lire les informations. Le script et le modèle
 * ne se chargent qu'à l'approche de la section (loading="lazy").
 */
const MODEL_VIEWER_SRC =
    "https://ajax.googleapis.com/ajax/libs/model-viewer/4.1.0/model-viewer.min.js";

export default function OfferModel3D({ model }: { model: Model }) {
    const [active, setActive] = useState<string | null>(null);
    const current = model.hotspots.find((h) => h.id === active) ?? null;

    const hotspots = model.hotspots.map((h, i) =>
        createElement(
            "button",
            {
                key: h.id,
                slot: `hotspot-${h.id}`,
                type: "button",
                "data-position": h.position,
                "data-normal": h.normal,
                "data-visibility-attribute": "visible",
                "aria-label": h.title,
                onClick: () => setActive(active === h.id ? null : h.id),
                className: `pax-hotspot${active === h.id ? " is-active" : ""}`,
            },
            String(i + 1)
        )
    );

    return (
        <section id="vue-3d" className="mt-16 scroll-mt-24">
            <Script type="module" src={MODEL_VIEWER_SRC} strategy="lazyOnload" />
            <style>{`
                model-viewer.pax-mv{display:block;width:100%;height:clamp(380px,48vw,640px);
                    background:#fff;--poster-color:#fff}
                .pax-hotspot{width:30px;height:30px;border-radius:999px;border:2px solid #fff;
                    background:#0d63f3;color:#fff;font-weight:800;font-size:13px;cursor:pointer;
                    box-shadow:0 4px 14px rgba(13,99,243,.45);transition:transform .15s,opacity .2s}
                .pax-hotspot:not([data-visible]){opacity:.25}
                .pax-hotspot:hover,.pax-hotspot.is-active{transform:scale(1.18);background:#E39B2D}
            `}</style>

            <div className="grid items-start gap-10 lg:grid-cols-[0.55fr_1.45fr]">
                <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0d63f3]">
                        Vue 3D
                    </div>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#06101d]">
                        Faites-la tourner
                    </h2>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                        Glissez pour tourner, pincez ou faites défiler pour zoomer. Touchez les
                        pastilles numérotées pour le détail de chaque élément.
                    </p>

                    <ol className="mt-6 space-y-2">
                        {model.hotspots.map((h, i) => (
                            <li key={h.id}>
                                <button
                                    type="button"
                                    onClick={() => setActive(active === h.id ? null : h.id)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                                        active === h.id
                                            ? "bg-[#FFF4E2] text-[#06101d]"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d63f3] text-xs font-bold text-white">
                                        {i + 1}
                                    </span>
                                    <span className="font-semibold">{h.title}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
                    {createElement(
                        "model-viewer",
                        {
                            src: model.src,
                            poster: model.poster,
                            alt: model.alt,
                            loading: "lazy",
                            "camera-controls": true,
                            "auto-rotate": active ? undefined : true,
                            "auto-rotate-delay": "2500",
                            "rotation-per-second": "18deg",
                            "camera-orbit": "35deg 72deg 105%",
                            "field-of-view": "28deg",
                            "min-camera-orbit": "auto auto 60%",
                            "interaction-prompt": "auto",
                            "touch-action": "pan-y",
                            "shadow-intensity": "1",
                            exposure: "1",
                            "tone-mapping": "neutral",
                            "environment-image": "neutral",
                            className: "pax-mv",
                        },
                        ...hotspots
                    )}

                    {current ? (
                        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur md:inset-x-auto md:right-4 md:max-w-sm">
                            <div className="flex items-start justify-between gap-3">
                                <div className="text-sm font-extrabold text-[#06101d]">{current.title}</div>
                                <button
                                    type="button"
                                    onClick={() => setActive(null)}
                                    aria-label="Fermer"
                                    className="text-lg leading-none text-slate-400 hover:text-slate-700"
                                >
                                    ×
                                </button>
                            </div>
                            <p className="mt-1 text-sm leading-6 text-slate-600">{current.text}</p>
                        </div>
                    ) : null}

                    <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
                        Modèle 3D indicatif : formes et proportions approximatives. Voir les photos
                        réelles de la machine.
                    </p>
                </div>
            </div>
        </section>
    );
}
