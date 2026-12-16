import HeroVideo from "./HeroVideo";

/*
 * « Comment ça marche » en 4 étapes, avec la vidéo de présentation
 * (déplacée depuis le haut de page). Remplace le bandeau TrustBar sur l'accueil.
 */
const steps = [
  {
    title: "Vous décrivez",
    text: "Votre produit, vos quantités, votre budget. Un échange suffit pour cadrer le besoin.",
  },
  {
    title: "On trouve l'usine",
    text: "Nous identifions et comparons plusieurs fabricants, puis négocions prix et conditions.",
  },
  {
    title: "On contrôle",
    text: "Vérification du fournisseur et inspection de la marchandise avant le départ.",
  },
  {
    title: "On livre",
    text: "Transport, douane et livraison jusqu'à votre porte, avec un devis poste par poste.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="video" className="scroll-mt-28 border-y border-[#E8EDF4] bg-[#FBFCFE] py-12 lg:py-16">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-6 lg:grid-cols-[1fr_360px] lg:gap-16 lg:px-10">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#176BFF]">
            Comment ça marche
          </p>
          <h2 className="mt-3 max-w-[640px] text-[30px] font-extrabold leading-[1.1] tracking-[-0.04em] text-[#071B33] sm:text-[38px]">
            Quatre étapes, un seul interlocuteur.
          </h2>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#176BFF] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-extrabold text-[#071B33]">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#657386]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <HeroVideo />
      </div>
    </section>
  );
}
