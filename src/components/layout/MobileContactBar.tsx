import Link from "next/link";
import {
  contactPhoneHref,
  contactWhatsAppHref,
} from "@/data/contact";

type MobileContactBarProps = {
  /** Cible du bouton « Devis » (ancre du formulaire de la page). */
  quoteHref?: string;
};

/*
 * Barre de contact fixe affichée uniquement sur mobile et tablette
 * (moins de 768 px). Elle reste accessible pendant tout le défilement
 * et ne remplace aucun élément existant.
 */
export default function MobileContactBar({
  quoteHref = "/#project",
}: MobileContactBarProps) {
  return (
    <>
      {/* Espace réservé pour que la barre ne masque pas le bas de page */}
      <div aria-hidden="true" className="h-[76px] bg-[#071B33] md:hidden" />

      <nav
        aria-label="Contact rapide"
        className="fixed inset-x-0 bottom-0 z-[80] border-t border-[#DCE5EF] bg-white/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_30px_rgba(7,27,51,0.10)] backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-[520px] grid-cols-3 gap-2">
          <a
            href={contactPhoneHref}
            className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl border border-[#DCE5EF] bg-white text-[12px] font-extrabold text-[#071B33]"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>
            Appeler
          </a>

          <a
            href={contactWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl border border-[#BFE8CF] bg-[#F1FBF5] text-[12px] font-extrabold text-[#137A3E]"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.9-1-.9.8a3.6 3.6 0 0 1-2.4-2.4l.8-.9-1-1.9z"/></svg>
            WhatsApp
          </a>

          <Link
            href={quoteHref}
            className="flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#176BFF] text-[12px] font-extrabold !text-white"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>
            Devis
          </Link>
        </div>
      </nav>
    </>
  );
}
