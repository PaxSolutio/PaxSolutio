import type { Metadata } from "next";
import Link from "next/link";

import { contactWhatsAppHref } from "@/data/contact";

/*
 * Page de liens pour les bios (TikTok, Instagram, Facebook).
 * Un seul lien en bio, plusieurs boutons ici. Le suivi de l'origine
 * continue de fonctionner : venir de /liens?utm_source=tiktok puis
 * demander un devis est bien compté « TikTok ».
 */
export const metadata: Metadata = {
  title: "Liens",
  description: "Guides gratuits, devis, mini-pelles, rings de boxe et WhatsApp : tous les liens PaxSolutio.",
  alternates: { canonical: "/liens" },
  robots: { index: false, follow: true },
};

const links: { href: string; label: string; sub: string; icon: string; external?: boolean; highlight?: boolean }[] = [
  { href: "/guides/importer-de-chine", label: "Guide gratuit : de l’usine à ta porte", sub: "Importer de Chine en 8 étapes", icon: "📘", highlight: true },
  { href: "/guides/trouver-un-fournisseur", label: "Guide gratuit : trouver ton fournisseur", sub: "Où cherche un sourceur, comment il trie", icon: "🔎" },
  { href: "/guides/villes-usines-chine", label: "Guide gratuit : la carte des villes-usines", sub: "Quel produit, quelle ville, quel salon", icon: "🗺️" },
  { href: "/accompagnement-chine", label: "Accompagnement en Chine : candidater", sub: "Usines et Foire de Canton 2027, petits groupes", icon: "✈️" },
  { href: "/contact", label: "Demander un devis", sub: "Décris ton projet en 2 minutes", icon: "📦" },
  { href: "/mini-pelle-1-5-tonne-kubota", label: "Mini-pelle 1,5 t Kubota", sub: "Prix, vidéos, livraison offerte jusqu’à 150 km", icon: "🚜" },
  { href: "/ring-de-boxe-pour-club", label: "Ring de boxe pour club", sub: "Escamotable, monté en 1 h environ", icon: "🥊" },
  { href: contactWhatsAppHref, label: "Nous écrire sur WhatsApp", sub: "+33 7 43 57 42 34", icon: "💬", external: true },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-[#071B33] px-5 py-12 text-white">
      <div className="mx-auto max-w-[480px]">
        <div className="text-center">
          <p className="text-[30px] font-extrabold tracking-[-0.03em]">
            PAX<span className="text-[#176BFF]">SOLUTIO</span>
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            On trouve, vérifie et importe tes produits de Chine, de l’usine à ta porte. Basés à Escaudain (59), présents en
            Chine.
          </p>
        </div>
        <ul className="mt-9 space-y-3">
          {links.map((link) => {
            const cls = `flex items-center gap-4 rounded-2xl border px-5 py-4 transition hover:-translate-y-0.5 ${
              link.highlight ? "border-[#176BFF] bg-[#176BFF]" : "border-white/12 bg-white/[0.06] hover:bg-white/[0.1]"
            }`;
            const inner = (
              <>
                <span className="text-2xl" aria-hidden="true">{link.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold !text-white">{link.label}</span>
                  <span className={`block text-xs ${link.highlight ? "text-white/85" : "text-white/60"}`}>{link.sub}</span>
                </span>
                <span className="ml-auto text-lg text-white/70" aria-hidden="true">→</span>
              </>
            );
            return (
              <li key={link.href}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                ) : (
                  <Link href={link.href} className={cls}>{inner}</Link>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-center text-xs text-white/45">
          <Link href="/" className="!text-white/60 underline">paxsolutio.com</Link>
        </p>
      </div>
    </main>
  );
}
