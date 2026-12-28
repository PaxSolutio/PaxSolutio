"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@/styles/site/commun.css";
import SiteLink from "./SiteLink";
import CallbackHost from "./CallbackHost";
import { IconArrow, IconBurger, IconClose, IconDown, IconExternal, IconPhone, IconWhatsApp } from "./icons";
import { FEATURED_OFFER, RESOURCES, SERVICES, UNIVERSES, WHATSAPP_NUMBER, isExternal } from "./site-data";

const img = (name: string) => `/site/img/${name}`;

/* Fait défiler jusqu'au formulaire de devis de la page, ou ouvre la page Contact s'il n'y en a pas. */
export function goToQuoteForm(event?: { preventDefault: () => void }) {
  const target = document.querySelector<HTMLElement>("#devis,[data-px-devis]");
  if (!target) return; // le lien garde alors son adresse /contact
  event?.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function FeaturedOffer({ className }: { className: string }) {
  return (
    <SiteLink href={FEATURED_OFFER.href} className={`px-of ${className}`}>
      <span className="px-ol">Offre du moment</span>
      <img src={img(FEATURED_OFFER.image)} alt="" loading="lazy" />
      <b>{FEATURED_OFFER.title}</b>
      <small>{FEATURED_OFFER.description}</small>
      <span className="px-op">
        {FEATURED_OFFER.price}
        <em>{FEATURED_OFFER.stock}</em>
      </span>
      <span className="px-oc">
        Découvrir l’offre <IconArrow />
      </span>
    </SiteLink>
  );
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isCurrent = (href: string) => !isExternal(href) && href !== "/" && (pathname === href || pathname.startsWith(href + "/"));

  /* Ferme les sous-menus au clic ailleurs, le panneau mobile avec Échap. */
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPanelOpen(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /* Un clic sur « Appelez-moi » ferme le panneau mobile ; la fenêtre est ouverte par CallbackHost. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("[data-px-rappel]")) setPanelOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("px-lock", panelOpen);
    return () => document.documentElement.classList.remove("px-lock");
  }, [panelOpen]);

  // Ferme le panneau mobile quand on change de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setPanelOpen(false);
    setOpenMenu(null);
  }

  const menus: [string, typeof SERVICES][] = [
    ["Services", SERVICES],
    ["Ressources", RESOURCES],
  ];

  return (
    <>
      <header className="px-h" ref={headerRef}>
        <SiteLink href="/" className="px-logo" aria-label="PaxSolutio, accueil">
          <img src={img("px-logo.png")} alt="PaxSolutio" />
        </SiteLink>
        <nav className="px-nav" aria-label="Menu principal">
          <div className={`px-it${UNIVERSES.some((u) => isCurrent(u.href)) ? " on" : ""}${openMenu === 0 ? " ouvert" : ""}`}>
            <button type="button" aria-expanded={openMenu === 0} aria-controls="px-s0" onClick={() => setOpenMenu(openMenu === 0 ? null : 0)}>
              Univers
              <IconDown />
            </button>
            <div className="px-sub px-mega" id="px-s0">
              <div className="px-mg">
                {UNIVERSES.map((u) => (
                  <SiteLink key={u.href} href={u.href} className={`px-mt${isCurrent(u.href) ? " on" : ""}`} current={isCurrent(u.href)}>
                    <img src={img(u.image)} alt="" loading="lazy" />
                    <span>
                      <b>{u.name}</b>
                      <small>{u.description}</small>
                    </span>
                  </SiteLink>
                ))}
              </div>
              <FeaturedOffer className="px-mo" />
            </div>
          </div>
          <div className="px-it">
            <SiteLink href="/offres" current={isCurrent("/offres")}>Offres</SiteLink>
          </div>
          {menus.map(([title, links], k) => {
            const i = k + 2;
            return (
              <div key={title} className={`px-it${links.some((l) => isCurrent(l.href)) ? " on" : ""}${openMenu === i ? " ouvert" : ""}`}>
                <button type="button" aria-expanded={openMenu === i} aria-controls={`px-s${i}`} onClick={() => setOpenMenu(openMenu === i ? null : i)}>
                  {title}
                  <IconDown />
                </button>
                <div className="px-sub" id={`px-s${i}`}>
                  {links.map((l) => (
                    <SiteLink key={l.href} href={l.href} className={isCurrent(l.href) ? "on" : undefined} current={isCurrent(l.href)}>
                      {l.name}
                      {isExternal(l.href) && <IconExternal />}
                      <small>{l.description}</small>
                    </SiteLink>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
        <div className="px-act">
          <a className="px-b px-wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" aria-label="Écrire sur WhatsApp">
            <IconWhatsApp />
            <span className="t">WhatsApp</span>
          </a>
          <button type="button" className="px-b px-ap" data-px-rappel aria-label="Être rappelé">
            <IconPhone />
            <span className="t">Appelez-moi</span>
          </button>
          <a className="px-b px-dv" href="/contact#devis" onClick={(e) => goToQuoteForm(e)}>
            <span className="t">Devis</span>
          </a>
          <button
            type="button"
            className="px-burg"
            aria-expanded={panelOpen}
            aria-controls="px-panel"
            aria-label={panelOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setPanelOpen((o) => !o)}
          >
            {panelOpen ? <IconClose /> : <IconBurger />}
          </button>
        </div>
      </header>

      <div className={`px-panel${panelOpen ? " ouvert" : ""}`} id="px-panel" role="dialog" aria-label="Menu" aria-hidden={!panelOpen}>
        <div className="px-pin">
          <p className="px-pl">Univers</p>
          <ol className="px-big">
            {UNIVERSES.map((u, j) => (
              <li key={u.href} style={{ ["--i" as string]: j }}>
                <SiteLink href={u.href} className={isCurrent(u.href) ? "on" : undefined} current={isCurrent(u.href)}>
                  <span className="px-no">0{j + 1}</span>
                  <img src={img(u.image)} alt="" loading="lazy" />
                  <span className="px-bt">
                    <b>{u.shortName}</b>
                    <small>{u.description}</small>
                  </span>
                  <IconArrow />
                </SiteLink>
              </li>
            ))}
          </ol>
          <div className="px-two">
            <div>
              <p className="px-pl">Services</p>
              {SERVICES.map((s) => (
                <SiteLink key={s.href} href={s.href} className="px-sm">{s.name}</SiteLink>
              ))}
            </div>
            <div>
              <p className="px-pl">Ressources</p>
              <SiteLink href="/offres" className="px-sm">Toutes les offres</SiteLink>
              {RESOURCES.map((r) => (
                <SiteLink key={r.href} href={r.href} className="px-sm">{r.name.replace(" (PDF)", "")}</SiteLink>
              ))}
              <SiteLink href="/" className="px-sm">Accueil</SiteLink>
            </div>
          </div>
          <FeaturedOffer className="px-po" />
        </div>
        <div className="px-pa">
          <a className="px-b px-wa" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener">
            <IconWhatsApp />
            <span>WhatsApp</span>
          </a>
          <button type="button" className="px-b px-ap" data-px-rappel>
            <IconPhone />
            <span>Rappel</span>
          </button>
          <a
            className="px-b px-dv"
            href="/contact#devis"
            onClick={(e) => {
              setPanelOpen(false);
              goToQuoteForm(e);
            }}
          >
            <span>Devis</span>
          </a>
        </div>
      </div>

      <CallbackHost />
    </>
  );
}
