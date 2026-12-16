import Image from "next/image";

import {
  commitments,
  deliveries,
  googleRating,
  googleReviewsUrl,
  testimonials,
} from "@/data/proofs";

/*
 * Section de réassurance. Les engagements s'affichent toujours ;
 * les photos de livraisons et les avis clients n'apparaissent
 * qu'une fois renseignés dans src/data/proofs.ts.
 */
export default function ProofSection() {
  return (
    <section id="avis" className="scroll-mt-28 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#176BFF]">
          Nos engagements
        </p>

        <h2 className="mt-3 max-w-[760px] font-extrabold leading-[1.1] tracking-[-0.045em] text-[#071B33] text-[34px] sm:text-[42px] lg:text-[48px]">
          Acheter en direct, sans prendre de risque.
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {commitments.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-[#FBFCFE] p-4 sm:p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#176BFF] text-xs font-black text-white">
                ✓
              </span>
              <h3 className="mt-4 text-base font-extrabold text-[#071B33]">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-5 text-[#657386] sm:text-sm sm:leading-6">{item.text}</p>
            </div>
          ))}
        </div>

        {deliveries.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-extrabold tracking-[-0.03em] text-[#071B33]">
              Nos dernières livraisons
            </h3>
            <div className="-mx-6 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
              {deliveries.map((delivery) => (
                <figure key={delivery.image} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white sm:w-auto">
                  <Image
                    src={delivery.image}
                    alt={delivery.title}
                    width={800}
                    height={600}
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                  <figcaption className="p-4 text-sm">
                    <span className="font-extrabold text-[#071B33]">{delivery.title}</span>
                    <span className="block text-[#708096]">{delivery.place}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {testimonials.length > 0 && (
          <p className="mt-10 flex flex-wrap items-center gap-2 text-base font-extrabold text-[#071B33]">
            <span aria-hidden="true" className="tracking-[1px] text-[#E39B2D]">★★★★★</span>
            {googleRating.value} sur Google · {googleRating.count} avis
          </p>
        )}

        {testimonials.length > 0 && (
          <div className="-mx-6 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.quote} className="w-[82%] shrink-0 snap-start rounded-2xl bg-[#F3F6FA] p-6 sm:w-auto">
                <p className="text-sm leading-7 text-[#34465D]">« {testimonial.quote} »</p>
                <footer className="mt-4 text-sm font-extrabold text-[#071B33]">
                  {testimonial.author}
                  {testimonial.company && (
                    <span className="block font-semibold text-[#708096]">{testimonial.company}</span>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        )}

        {googleReviewsUrl && (
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex text-sm font-extrabold text-[#176BFF]"
          >
            Voir tous nos avis sur Google →
          </a>
        )}
      </div>
    </section>
  );
}
