/*
 * Origine des visiteurs : d'où vient chaque demande de devis.
 *
 * À l'arrivée sur le site, on note la source de la visite (lien marqué utm_*,
 * clic publicitaire, site référent). Elle reste dans l'onglet (sessionStorage)
 * et n'est transmise qu'avec un formulaire que le visiteur envoie lui-même.
 */

const KEY = "pax-origine";

export type LeadOrigin = {
  canal: string;
  source?: string;
  support?: string;
  campagne?: string;
  contenu?: string;
  referent?: string;
  pageArrivee?: string;
  clicPub?: string;
  date?: string;
};

const SOURCE_LABELS: [RegExp, string][] = [
  [/^(google|adwords|gads)$/i, "Google"],
  [/^(instagram|ig)$/i, "Instagram"],
  [/^(facebook|fb|meta)$/i, "Facebook"],
  [/^tiktok$/i, "TikTok"],
  [/^(leboncoin|lbc)$/i, "Leboncoin"],
  [/^(catalogue|catalog|qr|pdf)$/i, "Catalogue"],
  [/^(whatsapp|wa)$/i, "WhatsApp"],
  [/^(email|e-mail|mail|newsletter)$/i, "E-mail"],
  [/^(gbp|google-business|fiche-google|maps)$/i, "Fiche Google"],
  [/^linkedin$/i, "LinkedIn"],
  [/^youtube$/i, "YouTube"],
];

const REFERRER_LABELS: [RegExp, string][] = [
  [/(^|\.)google\./i, "Google"],
  [/(^|\.)bing\.com$/i, "Bing"],
  [/(^|\.)(duckduckgo|qwant|ecosia|yahoo)\./i, "Autre moteur"],
  [/(^|\.)instagram\.com$/i, "Instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/i, "Facebook"],
  [/(^|\.)tiktok\.com$/i, "TikTok"],
  [/(^|\.)leboncoin\.fr$/i, "Leboncoin"],
  [/(^|\.)linkedin\.com$/i, "LinkedIn"],
  [/(^|\.)youtube\.com$/i, "YouTube"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/i, "WhatsApp"],
  [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$|(^|\.)claude\.ai$|(^|\.)perplexity\.ai$/i, "Assistant IA"],
];

function clean(value: string | null | undefined, max = 120) {
  if (!value) return undefined;
  const v = value.trim().slice(0, max);
  return v || undefined;
}

function labelFor(value: string, table: [RegExp, string][]) {
  for (const [re, label] of table) if (re.test(value)) return label;
  return undefined;
}

export function detectOrigin(url: URL, referrer: string): LeadOrigin | null {
  const p = url.searchParams;
  const utmSource = clean(p.get("utm_source"));
  const support = clean(p.get("utm_medium"));
  const campagne = clean(p.get("utm_campaign"));
  const contenu = clean(p.get("utm_content"));
  const clicPub = p.get("gclid") || p.get("gbraid") || p.get("wbraid")
    ? "Google Ads"
    : p.get("fbclid")
      ? "Meta"
      : p.get("ttclid")
        ? "TikTok Ads"
        : undefined;

  let refHost: string | undefined;
  try {
    refHost = referrer ? new URL(referrer).hostname : undefined;
  } catch {
    refHost = undefined;
  }
  const internal = refHost && (refHost === url.hostname || refHost.endsWith("paxsolutio.com"));
  const referent = internal ? undefined : clean(refHost);

  if (!utmSource && !clicPub && !referent) return null;

  let canal = "Autre site";
  if (utmSource) {
    const base = labelFor(utmSource, SOURCE_LABELS) ?? utmSource;
    const paid = /^(cpc|ppc|paid|ads?|paid-social|paidsocial)$/i.test(support ?? "");
    canal = paid ? `${base} (publicité)` : base;
  } else if (clicPub) {
    canal = clicPub;
  } else if (referent) {
    const base = labelFor(referent, REFERRER_LABELS);
    canal = base === "Google" || base === "Bing" || base === "Autre moteur" ? `${base} (recherche)` : base ?? "Autre site";
  }

  return {
    canal,
    source: utmSource,
    support,
    campagne,
    contenu,
    referent,
    clicPub,
    pageArrivee: clean(url.pathname, 200),
    date: new Date().toISOString(),
  };
}

/** À appeler à chaque arrivée sur une page : garde la première origine de la visite. */
export function captureOrigin() {
  if (typeof window === "undefined") return;
  try {
    const detected = detectOrigin(new URL(window.location.href), document.referrer);
    const raw = window.sessionStorage.getItem(KEY);
    const existing = raw ? (JSON.parse(raw) as LeadOrigin) : null;
    const precise = (o: LeadOrigin | null) => Boolean(o && (o.source || o.clicPub));

    if (detected) {
      // Un lien marqué ou un clic publicitaire remplace une origine moins précise.
      if (!existing || (!precise(existing) && precise(detected))) {
        window.sessionStorage.setItem(KEY, JSON.stringify(detected));
      }
    } else if (!existing) {
      window.sessionStorage.setItem(
        KEY,
        JSON.stringify({ canal: "Direct", pageArrivee: window.location.pathname, date: new Date().toISOString() })
      );
    }
  } catch {
    /* stockage indisponible : sans conséquence */
  }
}

export function getOrigin(): LeadOrigin {
  if (typeof window === "undefined") return { canal: "Inconnu" };
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as LeadOrigin;
  } catch {
    /* ignore */
  }
  return { canal: "Inconnu" };
}
