/*
 * Consentement aux cookies (mesure d'audience et publicité).
 * Rien n'est chargé tant que le visiteur n'a pas accepté.
 * Le choix est gardé 6 mois, puis redemandé.
 */

export type Consent = {
  mesure: boolean;
  publicite: boolean;
  date: string;
};

const KEY = "pax-consentement";
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;
export const CONSENT_EVENT = "pax-consentement-change";
export const OPEN_CONSENT_EVENT = "pax-consentement-ouvrir";

export function readConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    const age = Date.now() - new Date(c.date).getTime();
    if (!Number.isFinite(age) || age > MAX_AGE_MS) return null;
    return { mesure: Boolean(c.mesure), publicite: Boolean(c.publicite), date: c.date };
  } catch {
    return null;
  }
}

export function saveConsent(mesure: boolean, publicite: boolean) {
  const consent: Consent = { mesure, publicite, date: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    /* stockage indisponible */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return consent;
}

/** Rouvre le bandeau (lien « Gérer les cookies » du pied de page). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
