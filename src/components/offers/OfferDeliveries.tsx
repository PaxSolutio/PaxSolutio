import Image from "next/image";

import type { DeliveryMedia } from "@/data/deliveries";

/*
 * Section « Nos livraisons » : photos et vidéos réelles de la machine.
 * Les vidéos ne se chargent qu'à la lecture (preload="none").
 */
export default function OfferDeliveries({ media }: { media: DeliveryMedia[] }) {
    if (!media.length) {
        return null;
    }

    return (
        <section id="livraisons" className="mt-16 scroll-mt-24">
            <div className="grid items-start gap-10 lg:grid-cols-[0.55fr_1.45fr]">
                <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0d63f3]">
                        Preuves en images
                    </div>

                    <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#06101d]">
                        Nos livraisons
                    </h2>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                        Photos et courtes vidéos de nos machines, prises dans notre entrepôt et
                        lors de leur remise aux clients.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    {media.map((item) => (
                        <figure
                            key={item.src}
                            className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]"
                        >
                            <div
                                className={`relative aspect-[3/4] ${
                                    item.type === "render"
                                        ? "bg-[#767980]"
                                        : "bg-slate-100"
                                }`}
                            >
                                {item.type === "video" ? (
                                    <video
                                        src={item.src}
                                        poster={item.poster}
                                        controls
                                        loop
                                        muted
                                        playsInline
                                        preload="none"
                                        className="h-full w-full object-cover"
                                        aria-label={item.caption}
                                    />
                                ) : (
                                    <Image
                                        src={item.src}
                                        alt={item.caption}
                                        fill
                                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 100vw"
                                        className={
                                            item.width > item.height
                                                ? "object-contain"
                                                : "object-cover"
                                        }
                                    />
                                )}
                            </div>

                            <figcaption className="px-4 py-3">
                                <div className="text-sm font-semibold leading-5 text-[#06101d]">
                                    {item.caption}
                                </div>
                                <div className="mt-1 text-xs text-slate-500">
                                    {item.type === "video"
                                        ? "Vidéo"
                                        : item.type === "render"
                                          ? "Rendu 3D, non contractuel"
                                          : "Photo"}
                                    {item.date ? ` · ${item.date}` : ""}
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
