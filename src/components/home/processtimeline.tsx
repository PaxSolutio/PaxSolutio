"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./ProcessTimeline.module.css";

const steps = [
  {
    number: "01",
    title: "Cahier des charges",
    description:
      "Produit, quantités, budget, spécifications et marché cible.",
  },
  {
    number: "02",
    title: "Recherche",
    description:
      "Identification des fabricants et fournisseurs adaptés.",
  },
  {
    number: "03",
    title: "Comparaison",
    description:
      "Prix, MOQ, capacités, délais et conditions comparés.",
  },
  {
    number: "04",
    title: "Échantillon",
    description:
      "Validation du produit ou du prototype lorsque nécessaire.",
  },
  {
    number: "05",
    title: "Production",
    description:
      "Suivi des échanges et de la préparation de la commande.",
  },
  {
    number: "06",
    title: "Contrôle",
    description:
      "Inspection possible avant expédition selon vos critères.",
  },
  {
    number: "07",
    title: "Logistique",
    description:
      "Collecte, consolidation et organisation du transport.",
  },
  {
    number: "08",
    title: "Acheminement",
    description:
      "Transport international jusqu’à la destination prévue.",
  },
];

export default function ProcessTimeline() {
  const [selected, setSelected] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { setEnhanced(true); }, []);
  useEffect(() => {
    const el = track.current;
    const tab = tabs.current[selected];
    if (!el || !tab) return;
    const container = el.getBoundingClientRect();
    const item = tab.getBoundingClientRect();
    // Only scroll this rail. scrollIntoView would also move the whole page.
    if (item.left < container.left + 6 || item.right > container.right - 6) {
      el.scrollTo({ left: el.scrollLeft + item.left - container.left - 6,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }, [selected, enhanced]);
  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % steps.length; break;
      case "ArrowLeft": next = (index - 1 + steps.length) % steps.length; break;
      case "Home": next = 0; break;
      case "End": next = steps.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }
  return (
    <section id="methode" aria-labelledby="methode-title" className="bg-white py-14 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* INTRODUCTION */}
        <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#176BFF]">
              Notre méthode
            </div>

            <h2 id="methode-title" className="mt-4 max-w-[720px] [overflow-wrap:anywhere] text-[36px] font-extrabold leading-[1.06] tracking-[-0.045em] text-[#071B33] sm:text-[44px] lg:text-[48px]">
              Du besoin initial
              <span className="text-[#176BFF]">
                {" "}
                à l&apos;acheminement.
              </span>
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-8 text-[#657386] lg:justify-self-end">
            Chaque projet peut suivre l&apos;ensemble du parcours ou seulement
            certaines étapes selon vos besoins, vos fournisseurs et votre
            organisation.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.toolbar} hidden={!enhanced}>
            <p className={styles.hint}>8 étapes · Sélectionnez une étape</p>
            <div className={styles.controls}>
              <button type="button" className={styles.arrow} aria-label="Méthode : étape précédente" aria-controls="methode-panels" disabled={selected===0} onClick={()=>setSelected(selected-1)}><span aria-hidden="true">←</span></button>
              <button type="button" className={styles.arrow} aria-label="Méthode : étape suivante" aria-controls="methode-panels" disabled={selected===steps.length-1} onClick={()=>setSelected(selected+1)}><span aria-hidden="true">→</span></button>
            </div>
          </div>
          <div ref={track} role="tablist" aria-label="Les huit étapes de notre méthode" aria-orientation="horizontal" className={styles.tabs} hidden={!enhanced}>
            {steps.map((step,index)=><button key={step.number} ref={el=>{tabs.current[index]=el;}} type="button" id={`methode-tab-${index}`} role="tab" aria-selected={selected===index} aria-controls={`methode-panel-${index}`} tabIndex={selected===index?0:-1} className={styles.tab} onClick={()=>setSelected(index)} onKeyDown={event=>onTabKey(event,index)}>
              <span className={styles.number}>{step.number}</span><span className={styles.title}>{step.title}</span>
            </button>)}
          </div>
          <div id="methode-panels" className={styles.panels} data-enhanced={enhanced}>
            {steps.map((step,index)=><div key={step.number} id={`methode-panel-${index}`} role={enhanced?"tabpanel":undefined} aria-labelledby={enhanced?`methode-tab-${index}`:undefined} hidden={enhanced&&selected!==index} tabIndex={enhanced?0:undefined} className={styles.panel}>
              <h3><span>{step.number}</span>{step.title}</h3><p>{step.description}</p>
            </div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
