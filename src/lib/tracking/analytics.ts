/*
 * Chargement des outils de mesure, uniquement après consentement.
 * Google Analytics 4 (mesure) ; pixels Meta et TikTok (publicité).
 */
import { GA_MEASUREMENT_ID, META_PIXEL_ID, TIKTOK_PIXEL_ID } from "./config";
import type { Consent } from "./consent";

type Fn = (...args: unknown[]) => void;
type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Fn;
  fbq?: Fn & { callMethod?: Fn; queue?: unknown[]; loaded?: boolean; version?: string; push?: Fn };
  _fbq?: unknown;
  ttq?: { page: Fn; track: Fn; load: Fn } & Record<string, unknown>;
  TiktokAnalyticsObject?: string;
};

const w = () => window as TrackingWindow;
const loaded = { ga: false, meta: false, tiktok: false };

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGoogle() {
  if (loaded.ga || !GA_MEASUREMENT_ID) return;
  loaded.ga = true;
  const win = w();
  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag("js", new Date());
  win.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
}

function loadMeta() {
  if (loaded.meta || !META_PIXEL_ID) return;
  loaded.meta = true;
  const win = w();
  if (!win.fbq) {
    const n = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue!.push(args);
    } as NonNullable<TrackingWindow["fbq"]>;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    win.fbq = n;
    if (!win._fbq) win._fbq = n;
    addScript("https://connect.facebook.net/en_US/fbevents.js");
  }
  win.fbq("init", META_PIXEL_ID);
}

function loadTikTok() {
  if (loaded.tiktok || !TIKTOK_PIXEL_ID || !/^[A-Z0-9]+$/.test(TIKTOK_PIXEL_ID)) return;
  loaded.tiktok = true;
  // Code d'installation officiel du pixel TikTok.
  const s = document.createElement("script");
  s.text = `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript",o.async=!0,o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load("${TIKTOK_PIXEL_ID}")}(window,document,"ttq");`;
  document.head.appendChild(s);
}

export function applyConsent(consent: Consent | null) {
  if (!consent) return;
  if (consent.mesure) loadGoogle();
  if (consent.publicite) {
    loadMeta();
    loadTikTok();
  }
}

export function trackPageView(path: string) {
  const win = w();
  if (loaded.ga && win.gtag) {
    win.gtag("event", "page_view", {
      page_location: window.location.href,
      page_path: path,
      page_title: document.title,
    });
  }
  if (loaded.meta && win.fbq) win.fbq("track", "PageView");
  if (loaded.tiktok && win.ttq) win.ttq.page();
}

/** Demande de devis envoyée avec succès. */
export function trackLead(details: { formType: string; canal?: string }) {
  if (typeof window === "undefined") return;
  const win = w();
  if (loaded.ga && win.gtag) {
    win.gtag("event", "generate_lead", { form_type: details.formType, lead_source: details.canal });
  }
  if (loaded.meta && win.fbq) win.fbq("track", "Lead", { content_category: details.formType });
  if (loaded.tiktok && win.ttq) win.ttq.track("SubmitForm", { content_type: details.formType });
}
