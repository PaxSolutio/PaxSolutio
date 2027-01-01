/* Petits morceaux de mise en page des pages Ressources du nouveau design (mêmes classes que la maquette validée),
   pour les pages dont le contenu vient de l'admin (Actualités). */
export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const SV = (p: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const WA_ICON = '<path d="M21 12a9 9 0 1 1-4.2-7.6L21 3l-1.3 4.1A9 9 0 0 1 21 12z"/>';
const TEL_ICON = '<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2"/>';

/* fil d'Ariane : "Ressources › …" ; un élément [texte, lien] est cliquable */
export function ariane(...items: (string | [string, string])[]) {
  return (
    '<div class="w"><nav class="ar" aria-label="Fil d’Ariane"><a href="/ressources">Ressources</a>' +
    items
      .map((x) => '<span aria-hidden="true">›</span>' + (Array.isArray(x) ? `<a href="${esc(x[1])}">${esc(x[0])}</a>` : `<span aria-current="page">${esc(x)}</span>`))
      .join("") +
    "</nav></div>"
  );
}

/* en-tête de page : petit titre, grand titre (HTML autorisé), phrase d'introduction */
export function entete(k: string, titreHtml: string, intro?: string) {
  return `<div class="w hd"><p class="k">${esc(k)}</p><h1 class="T">${titreHtml}</h1>${intro ? `<p class="l">${esc(intro)}</p>` : ""}</div>`;
}

/* encadré de contact de fin de page */
export function appelContact(titre: string, texte: string) {
  const wa = "https://wa.me/33743574234?text=" + encodeURIComponent("Bonjour, j’ai une question.");
  return (
    `<div class="w sec"><div class="dk g2" style="align-items:center"><div><h2 class="T" style="font-size:clamp(26px,3vw,38px)">${esc(titre)}</h2><p>${esc(texte)}</p></div>` +
    `<div><div class="row"><a class="b wa" href="${wa}" target="_blank" rel="noopener">${SV(WA_ICON)}WhatsApp</a>` +
    `<button type="button" class="b tl" data-px-rappel>${SV(TEL_ICON)}Appelez-moi</button>` +
    `<a class="b ln" href="/contact" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)">Écrire un message</a></div></div></div></div>`
  );
}

export function categorieActu(c: string) {
  return ({ actualite: "Actualité", reglementation: "Réglementation", opportunite: "Opportunité", terrain: "Terrain PaxSolutio" } as Record<string, string>)[c] || c;
}

export function dateFr(d: string | null) {
  return d ? new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(d)) : "";
}
