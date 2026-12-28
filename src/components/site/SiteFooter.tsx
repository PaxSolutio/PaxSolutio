import SiteLink from "./SiteLink";
import { IconPhone } from "./icons";
import { FOOTER_COLUMNS } from "./site-data";

/* Pied de page du nouveau design. Le bouton « Appelez-moi » est géré par SiteHeader (data-px-rappel). */
export default function SiteFooter() {
  return (
    <footer className="px-f">
      <div className="px-fg">
        <div>
          <img src="/site/img/px-logo.png" alt="PaxSolutio" />
          <p className="px-sl">Du fournisseur à la livraison.</p>
          <p>
            Import, sourcing et distribution depuis la Chine.
            <br />9 rue des entrepreneurs, 59124 Escaudain
          </p>
          <button type="button" className="px-b px-ap px-fr" data-px-rappel>
            <IconPhone />
            <span>Appelez-moi</span>
          </button>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <SiteLink href={l.href}>{l.name}</SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="px-fb">
        <span>© {new Date().getFullYear()} PaxSolutio</span>
        <SiteLink href="/mentions-legales">Mentions légales</SiteLink>
        <SiteLink href="/confidentialite">Confidentialité</SiteLink>
        <span>TVA non applicable, art. 293 B du CGI</span>
        <span>Les marques citées appartiennent à leurs propriétaires.</span>
      </div>
    </footer>
  );
}
