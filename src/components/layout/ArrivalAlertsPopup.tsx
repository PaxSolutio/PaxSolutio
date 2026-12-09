"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { submitLead } from "@/lib/leads/submitLead";

/*
 * Fenêtre « Alertes arrivages & opportunités ».
 *
 * Règles d'affichage (pensées pour ne pas gêner la visite ni le SEO) :
 * - jamais à l'arrivée sur la page ;
 * - ordinateur : quand la souris quitte la fenêtre par le haut (intention de
 *   sortie), ou après 40 s ET la moitié de la page parcourue ;
 * - mobile : petit bandeau au-dessus de la barre de contact, après la moitié
 *   de la page parcourue ou 40 s ; le formulaire ne s'ouvre qu'au toucher ;
 * - une seule fois par visite ; plus du tout pendant 30 jours après fermeture ;
 *   plus jamais après inscription ou après une demande de devis ;
 * - jamais sur le back-office, le suivi, les pages légales, contact,
 *   fournisseurs et les fiches d'offre (paiement en cours possible).
 *
 * L'inscription passe par la route /api/leads existante (type « general »),
 * sans changement d'API ni de base de données.
 */

const STORAGE_KEY = "pax-alertes-arrivages";
const LEAD_SENT_KEY = "pax-lead-envoye";
const SESSION_KEY = "pax-alertes-vu";
const DISMISS_DAYS = 30;
const DELAY_MS = 40_000;

/* Visuel de la colonne gauche (ordinateur) : photo de chantier ou produits du catalogue. */
const VISUAL: "chantier" | "produits" = "chantier";

const EXCLUDED_PREFIXES = [
  "/admin",
  "/suivi",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/fournisseurs",
  "/guides",
  "/liens",
  "/accompagnement-chine",
  "/offres/",
];

const INTERESTS = [
  "Mini-pelles",
  "Chariots élévateurs",
  "Autres engins & machines",
];

type StoredState = { state: "dismissed" | "subscribed"; at: number };

function readStorage(storage: "local" | "session", key: string) {
  try {
    const store = storage === "local" ? window.localStorage : window.sessionStorage;
    return store.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: "local" | "session", key: string, value: string) {
  try {
    const store = storage === "local" ? window.localStorage : window.sessionStorage;
    store.setItem(key, value);
  } catch {
    /* stockage indisponible : la fenêtre pourra simplement réapparaître */
  }
}

function isAllowedToShow() {
  if (readStorage("session", SESSION_KEY)) return false;
  if (readStorage("local", LEAD_SENT_KEY)) return false;

  const raw = readStorage("local", STORAGE_KEY);
  if (!raw) return true;

  try {
    const saved = JSON.parse(raw) as StoredState;
    if (saved.state === "subscribed") return false;
    return Date.now() - saved.at > DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return true;
  }
}

function isTypingInForm() {
  const active = document.activeElement;
  return (
    active instanceof HTMLInputElement ||
    active instanceof HTMLTextAreaElement ||
    active instanceof HTMLSelectElement
  );
}

const inputClass =
  "w-full rounded-xl border border-[#DDE5EE] bg-white px-4 py-3.5 text-sm text-[#071B33] outline-none transition placeholder:text-[#9BA8B8] focus:border-[#176BFF]";

export default function ArrivalAlertsPopup() {
  const pathname = usePathname() || "/";
  const excluded = EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  const [mode, setMode] = useState<"hidden" | "teaser" | "open">("hidden");
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const shownRef = useRef(false);

  const show = useCallback((target: "teaser" | "open") => {
    if (shownRef.current || isTypingInForm() || !isAllowedToShow()) return;
    shownRef.current = true;
    writeStorage("session", SESSION_KEY, "1");
    setMode(target);
  }, []);

  /* Déclencheurs */
  useEffect(() => {
    if (excluded || !isAllowedToShow()) return;

    const isDesktop = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
    const startedAt = Date.now();
    let scrolledHalf = false;

    const scrollRatio = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? window.scrollY / max : 0;
    };

    const onScroll = () => {
      if (scrollRatio() >= 0.5) scrolledHalf = true;
      if (scrolledHalf && (!isDesktop || Date.now() - startedAt >= DELAY_MS)) {
        show(isDesktop ? "open" : "teaser");
      }
    };

    const onMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget && event.clientY <= 0 && Date.now() - startedAt > 5_000) {
        show("open");
      }
    };

    const timer = window.setTimeout(() => {
      if (!isDesktop || scrolledHalf) show(isDesktop ? "open" : "teaser");
    }, DELAY_MS);

    window.addEventListener("scroll", onScroll, { passive: true });
    if (isDesktop) document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [excluded, show]);

  const close = useCallback(() => {
    if (!success) {
      writeStorage("local", STORAGE_KEY, JSON.stringify({ state: "dismissed", at: Date.now() }));
    }
    setMode("hidden");
  }, [success]);

  /* Échap pour fermer, focus sur l'e-mail à l'ouverture */
  useEffect(() => {
    if (mode !== "open") return;
    if (window.matchMedia("(pointer: fine)").matches) {
      emailRef.current?.focus({ preventScroll: true });
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mode, close]);

  function toggleInterest(value: string) {
    setInterests((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setLoading(true);
    setError("");

    try {
      await submitLead({
        type: "general",
        email: form.get("email")?.toString() || "",
        phone: form.get("phone")?.toString(),
        message: "Inscription aux alertes arrivages & opportunités",
        sourcePage: pathname,
        website: form.get("website")?.toString(),
        payload: {
          projectType: "alertes-arrivages",
          interets: interests.length ? interests.join(", ") : "Tous les engins",
          consentementAlertes: "Oui (case cochée sur le site)",
          dateConsentement: new Date().toISOString(),
        },
      });

      writeStorage("local", STORAGE_KEY, JSON.stringify({ state: "subscribed", at: Date.now() }));
      setSuccess(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Une erreur est survenue."
      );
    } finally {
      setLoading(false);
    }
  }

  if (excluded || mode === "hidden") return null;

  /* Bandeau mobile, au-dessus de la barre Appeler / WhatsApp / Devis */
  if (mode === "teaser") {
    return (
      <div className="fixed inset-x-3 bottom-[calc(84px+env(safe-area-inset-bottom))] z-[85] md:hidden">
        <div className="flex items-center gap-3 rounded-2xl border border-[#F2C27A] bg-[#FFF8EC] p-3 pr-2 shadow-[0_12px_32px_rgba(7,27,51,0.18)]">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#C77700]" aria-hidden="true">
            <BellIcon />
          </span>
          <button
            type="button"
            onClick={() => setMode("open")}
            className="min-w-0 flex-1 text-left"
          >
            <span className="block text-[14px] font-extrabold leading-tight text-[#071B33]">
              Alertes arrivages engins
            </span>
            <span className="block text-[12px] leading-snug text-[#5B6B7F]">
              Soyez prévenu des prochaines machines disponibles
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMode("open")}
            className="shrink-0 rounded-xl bg-[#176BFF] px-3 py-2.5 text-[12px] font-extrabold text-white"
          >
            M&apos;inscrire
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#5B6B7F]"
          >
            <CloseIcon />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-[#071B33]/55 backdrop-blur-[2px] md:items-center md:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="alertes-titre"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[26px] bg-white shadow-[0_30px_80px_rgba(7,27,51,0.35)] md:max-w-[880px] md:rounded-[26px]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Fermer"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#071B33] shadow-sm transition hover:bg-[#F2F5F9]"
        >
          <CloseIcon />
        </button>

        <div className="grid md:grid-cols-[0.95fr_1.05fr]">
          {/* Visuel */}
          {VISUAL === "chantier" ? (
            <div className="relative hidden overflow-hidden bg-[#071B33] md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sectors/construction.webp"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/95 via-[#071B33]/10 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-8 text-white">
                <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#FFF8EC] px-3 py-1.5 text-[12px] font-extrabold text-[#C77700]">
                  <BellIcon small /> Alertes PaxSolutio
                </span>
                <p className="text-[22px] font-extrabold leading-tight">
                  Mini-pelles, chariots élévateurs et machines importées.
                </p>
              </div>
            </div>
          ) : (
            <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF8EC] via-[#FFF4E2] to-[#FDE7C2] p-8 md:flex">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] font-extrabold text-[#C77700] shadow-sm">
                <BellIcon small /> Alertes PaxSolutio
              </span>
              <div className="relative my-4 flex flex-1 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/engins/mini-pelle-2t.webp"
                  alt=""
                  className="relative z-[1] w-[78%] -translate-x-[12%] mix-blend-multiply"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/engins/chariot-electrique.webp"
                  alt=""
                  className="absolute bottom-0 right-[-6%] w-[62%] mix-blend-multiply"
                />
              </div>
              <p className="text-[21px] font-extrabold leading-tight text-[#071B33]">
                Mini-pelles, chariots élévateurs et machines importées.
              </p>
            </div>
          )}

          {/* Contenu */}
          <div className="p-6 sm:p-8">
            {success ? (
              <div className="py-6 text-center md:py-14">
                <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#EAF7EF] text-[#137A3E]">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                <h2 id="alertes-titre" className="text-[24px] font-extrabold text-[#071B33]">
                  C&apos;est noté !
                </h2>
                <p className="mx-auto mt-3 max-w-[340px] text-[15px] leading-relaxed text-[#5B6B7F]">
                  Vous recevrez nos prochains arrivages et opportunités par e-mail.
                  Un projet précis dès maintenant ?
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/engins"
                    onClick={() => setMode("hidden")}
                    className="rounded-xl bg-[#176BFF] px-5 py-3 text-sm font-extrabold !text-white"
                  >
                    Voir les engins
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMode("hidden")}
                    className="rounded-xl border border-[#DDE5EE] px-5 py-3 text-sm font-extrabold text-[#071B33]"
                  >
                    Continuer la visite
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#C77700]">
                  Alertes arrivages & opportunités
                </p>
                <h2
                  id="alertes-titre"
                  className="mt-2 pr-8 text-[26px] font-extrabold leading-tight text-[#071B33] sm:text-[30px]"
                >
                  Soyez prévenu des prochains arrivages
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5B6B7F]">
                  Recevez en priorité nos nouvelles machines disponibles et les
                  opportunités du moment, directement par e-mail.
                </p>

                <form onSubmit={handleSubmit} className="relative mt-5 grid gap-3">
                  {/* HONEYPOT ANTI-SPAM */}
                  <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="alertes-website">Website</label>
                    <input id="alertes-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <fieldset>
                    <legend className="mb-2 text-[13px] font-bold text-[#071B33]">
                      Ce qui vous intéresse <span className="font-medium text-[#8796A8]">(facultatif)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {INTERESTS.map((item) => {
                        const active = interests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleInterest(item)}
                            className={`rounded-full border px-3.5 py-2 text-[13px] font-bold transition ${
                              active
                                ? "border-[#176BFF] bg-[#EEF4FF] text-[#176BFF]"
                                : "border-[#DDE5EE] bg-white text-[#3A4B60] hover:border-[#B9C8DA]"
                            }`}
                          >
                            {active ? "✓ " : ""}
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <label className="sr-only" htmlFor="alertes-email">Adresse e-mail</label>
                  <input
                    ref={emailRef}
                    id="alertes-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="Votre adresse e-mail *"
                    className={inputClass}
                  />

                  <label className="sr-only" htmlFor="alertes-phone">Téléphone</label>
                  <input
                    id="alertes-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Téléphone (facultatif)"
                    className={inputClass}
                  />

                  <label className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#5B6B7F]">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#176BFF]"
                    />
                    <span>
                      J&apos;accepte de recevoir par e-mail les alertes arrivages et
                      opportunités de PaxSolutio. Désinscription possible à tout moment.{" "}
                      <Link href="/confidentialite" className="underline" target="_blank">
                        Politique de confidentialité
                      </Link>
                    </span>
                  </label>

                  {error ? (
                    <p className="rounded-xl bg-[#FFF1F1] px-4 py-3 text-sm font-semibold text-[#B42318]" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-1 rounded-xl bg-[#176BFF] px-5 py-4 text-[15px] font-extrabold text-white transition hover:bg-[#0F5BE0] disabled:opacity-60"
                  >
                    {loading ? "Inscription…" : "Recevoir les alertes"}
                  </button>

                  <button
                    type="button"
                    onClick={close}
                    className="text-[13px] font-semibold text-[#8796A8] underline-offset-2 hover:underline"
                  >
                    Non merci
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BellIcon({ small = false }: { small?: boolean }) {
  const size = small ? 14 : 20;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
