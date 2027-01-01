import type { ReactNode } from "react";
import Script from "next/script";
import "@fontsource-variable/inter";
import "@/styles/site/commun.css";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

/*
 * Page du nouveau design : menu commun, contenu repris de la maquette validée, pied de page commun.
 * Le contenu est rendu côté serveur (lisible par Google), puis les scripts de la page prennent le relais.
 */
export default function SitePage({
  slug,
  before,
  after = "",
  scripts = [],
  fonts = [],
  scrollTo,
  data,
  children,
}: {
  slug: string;
  before: string;
  after?: string;
  scripts?: { src: string; module?: boolean }[];
  fonts?: string[];
  scrollTo?: string;
  data?: Record<string, unknown>;
  /* contenu React placé après « before », avant le pied de page (ex. article d'actualité) */
  children?: ReactNode;
}) {
  return (
    <>
      {fonts.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      {data && (
        <script
          dangerouslySetInnerHTML={{
            __html: Object.entries(data)
              .map(([k, v]) => `window.${k}=${JSON.stringify(v).replace(/</g, "\\u003c")};`)
              .join(""),
          }}
        />
      )}
      <div className={`pg-site pg-${slug}`}>
        <SiteHeader />
        <div dangerouslySetInnerHTML={{ __html: before }} />
        {children}
        <SiteFooter />
        {after && <div dangerouslySetInnerHTML={{ __html: after }} />}
      </div>
      {scripts.map((s) => (
        <Script key={s.src} src={s.src} strategy="afterInteractive" type={s.module ? "module" : undefined} />
      ))}
      {scrollTo && (
        <Script id={`aller-${scrollTo}`} strategy="afterInteractive">
          {`(function(){var n=0,t=setInterval(function(){var e=document.getElementById(${JSON.stringify(scrollTo)});if(e||++n>40){clearInterval(t);if(e&&!location.hash){var o=window.innerWidth>=900?150:76;window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-o);}}},100);})();`}
        </Script>
      )}
    </>
  );
}
