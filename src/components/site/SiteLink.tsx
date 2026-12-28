import type { ReactNode } from "react";
import { isExternal } from "./site-data";

/*
 * Lien du nouveau design : site extérieur dans un nouvel onglet, page du site en chargement complet.
 * Les pages du nouveau design embarquent leurs propres scripts et styles : un chargement complet
 * évite qu'ils se mélangent d'une page à l'autre.
 */
export default function SiteLink({
  href,
  className,
  current,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  current?: boolean;
  children: ReactNode;
  style?: React.CSSProperties;
  "aria-label"?: string;
  onClick?: () => void;
}) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={className} aria-current={current ? "page" : undefined} {...rest}>
      {children}
    </a>
  );
}
