/*
 * Identifiants publics de mesure (visibles dans le code du site, ce ne sont pas des secrets).
 * Laisser une chaîne vide désactive l'outil.
 */
export const GA_MEASUREMENT_ID = "G-0ETF37TF3K";
export const META_PIXEL_ID = "2376219966468114";
/** À renseigner quand le pixel TikTok sera créé (Ads Manager → Outils → Événements). */
export const TIKTOK_PIXEL_ID = "";

/** Pages où aucun outil de mesure ni bandeau n'est chargé. */
export const TRACKING_EXCLUDED_PREFIXES = ["/admin", "/suivi", "/api"];

export function isTrackingExcluded(pathname: string | null | undefined) {
  if (!pathname) return false;
  return TRACKING_EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}
