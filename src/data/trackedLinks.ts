/*
 * Liens marqués (utm) à utiliser hors du site : bios, annonces, catalogue.
 * Chaque demande envoyée après un clic sur l'un d'eux est rattachée à sa source.
 */
const BASE = "https://paxsolutio.com";

function link(path: string, source: string, medium: string, campaign: string) {
  const u = new URL(path, BASE);
  u.searchParams.set("utm_source", source);
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", campaign);
  return u.toString();
}

export const trackedLinks: { usage: string; url: string }[] = [
  { usage: "Bio Instagram : mini-pelle", url: link("/mini-pelle-1-5-tonne-kubota", "instagram", "bio", "bio") },
  { usage: "Bio Instagram : ring", url: link("/ring-de-boxe-pour-club", "instagram", "bio", "bio") },
  { usage: "Bio Instagram : site", url: link("/", "instagram", "bio", "bio") },
  { usage: "Bio TikTok", url: link("/mini-pelle-1-5-tonne-kubota", "tiktok", "bio", "bio") },
  { usage: "Page Facebook", url: link("/", "facebook", "profil", "profil") },
  { usage: "Annonces Leboncoin : mini-pelle", url: link("/offres/minipelle-compacte-1t5", "leboncoin", "annonce", "minipelle-1t5") },
  { usage: "Annonces Leboncoin : autres machines", url: link("/offres", "leboncoin", "annonce", "engins") },
  { usage: "Fiche Google (site web)", url: link("/", "gbp", "fiche", "fiche-google") },
  { usage: "Catalogue PDF : QR site", url: link("/", "catalogue", "qr", "catalogue-2026") },
  { usage: "Catalogue PDF : QR fiche mini-pelle", url: link("/offres/minipelle-compacte-1t5", "catalogue", "qr", "catalogue-2026") },
  { usage: "Signature e-mail", url: link("/", "email", "signature", "signature") },
  { usage: "WhatsApp (messages, statut)", url: link("/", "whatsapp", "message", "whatsapp") },
];
