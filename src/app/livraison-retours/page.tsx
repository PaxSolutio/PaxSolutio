import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import LegalPage from "@/components/legal/LegalPage";

/**
 * Politique de livraison, de rétractation et de retour.
 * PROJET rédigé le 12 déc. 2026 : à faire relire par le comptable ou un juriste
 * avant mise en production. Les règles de livraison (zones offertes) sont
 * reprises dans src/lib/product-structured-data.ts : les modifier ensemble.
 */

export const metadata: Metadata = {
  title: "Livraison, rétractation et retours",
  description:
    "Livraison offerte dans le Nord, le Pas-de-Calais, la Somme et l'Aisne, frais sur devis ailleurs. Droit de rétractation de 14 jours pour les particuliers, garanties et retours.",
  alternates: { canonical: "/livraison-retours" },
  openGraph: {
    title: "Livraison, rétractation et retours | PaxSolutio",
    description: "Zones et frais de livraison, droit de rétractation, garanties et retours.",
    url: "/livraison-retours",
  },
};

const h2 = "text-xl font-extrabold text-[#071B33]";
const h3 = "mt-6 font-bold text-[#071B33]";

export default function DeliveryReturnsPage() {
  return (
    <main>
      <Header />

      <LegalPage title="Livraison, rétractation et retours">
        <p>
          Cette page s&apos;applique aux commandes passées sur paxsolutio.com, avec paiement en ligne ou après
          acceptation d&apos;un devis. Le vendeur est PaxSolutio, entreprise individuelle, 9 rue des entrepreneurs,
          59124 Escaudain (SIRET 92816230400010). Les conditions particulières écrites dans votre devis
          s&apos;ajoutent à cette page ; en cas de différence, le devis accepté s&apos;applique.
        </p>

        <section>
          <h2 className={h2}>1. Livraison</h2>

          <h3 className={h3}>Zones et frais</h3>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Livraison offerte</strong> dans le Nord (59), le Pas-de-Calais (62), la Somme (80) et
              l&apos;Aisne (02). Pour les rings de boxe, le montage est également offert dans ces départements.
            </li>
            <li>
              <strong>Ailleurs en France</strong> : les frais de livraison sont <strong>sur demande</strong>. Ils
              vous sont indiqués par écrit dans votre devis, avant toute commande et tout paiement.
            </li>
          </ul>

          <h3 className={h3}>Délais</h3>
          <p className="mt-3">
            Le délai est indiqué sur la fiche produit ou dans votre devis. Pour la mini-pelle 1,5 t en stock, la
            livraison a lieu sous 7 jours ouvrés après la commande confirmée, dans les départements ci-dessus. Pour
            un produit sur commande (arrivage par conteneur), le délai est précisé dans le devis. En cas de retard,
            nous vous prévenons dès que nous en avons connaissance.
          </p>

          <h3 className={h3}>À la réception</h3>
          <p className="mt-3">
            Vérifiez le matériel en présence du livreur. En cas de dommage ou d&apos;élément manquant, notez des
            réserves précises sur le bon de livraison et prévenez-nous dans les meilleurs délais, avec des photos.
            Pour la mini-pelle, la machine est démarrée et essayée devant vous : si elle ne correspond pas à la
            fiche, vous pouvez refuser la livraison, sans frais.
          </p>
        </section>

        <section>
          <h2 className={h2}>2. Droit de rétractation (particuliers)</h2>

          <p className="mt-3">
            Si vous achetez en tant que <strong>particulier</strong> (consommateur), vous disposez de{" "}
            <strong>14 jours</strong> pour vous rétracter, sans avoir à donner de motif. Ce délai court à compter du
            jour où vous, ou une personne que vous désignez, prenez physiquement possession du produit.
          </p>

          <h3 className={h3}>Comment faire</h3>
          <p className="mt-3">
            Informez-nous de votre décision avant la fin du délai, par une déclaration claire : via notre{" "}
            <Link href="/contact" className="font-semibold text-[#0d63f3]">
              page de contact
            </Link>
            , par courrier à l&apos;adresse ci-dessus, ou avec le formulaire type en bas de cette page (son usage
            n&apos;est pas obligatoire).
          </p>

          <h3 className={h3}>Retour du produit</h3>
          <p className="mt-3">
            Le produit doit nous être rendu au plus tard 14 jours après l&apos;envoi de votre décision. Nos machines
            et rings ne peuvent pas être renvoyés par la poste : nous organisons l&apos;enlèvement à votre adresse.
            Vous pouvez aussi rapporter le produit à notre dépôt d&apos;Escaudain, sans frais.{" "}
            <strong>Les frais directs de retour sont à votre charge.</strong> Ils dépendent de la zone et du
            produit :
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              dans le Nord (59), le Pas-de-Calais (62), la Somme (80) et l&apos;Aisne (02) : au maximum{" "}
              <strong>350 €</strong> ;
            </li>
            <li>
              ailleurs en France : le montant maximum estimé est indiqué dans votre devis, avant toute commande.
            </li>
          </ul>

          <h3 className={h3}>Remboursement</h3>
          <p className="mt-3">
            Nous remboursons la totalité des sommes versées, y compris les frais de livraison standard, au plus
            tard 14 jours après avoir été informés de votre décision, avec le moyen de paiement utilisé lors de la
            commande (PayPal, carte via Airwallex ou virement). Nous pouvons différer le remboursement jusqu&apos;à
            la récupération du produit.
          </p>
          <p className="mt-3">
            Votre responsabilité peut être engagée en cas de dépréciation du produit résultant de manipulations
            autres que celles nécessaires pour en vérifier la nature, les caractéristiques et le bon fonctionnement
            (par exemple une utilisation sur chantier).
          </p>

          <h3 className={h3}>Exceptions</h3>
          <p className="mt-3">
            Le droit de rétractation ne s&apos;applique pas aux produits fabriqués selon vos spécifications ou
            nettement personnalisés (par exemple un ring avec logo ou couleurs à la demande, ou une machine
            configurée spécialement pour vous). Le devis le précise le cas échéant.
          </p>
        </section>

        <section>
          <h2 className={h2}>3. Professionnels</h2>
          <p className="mt-3">
            Les achats réalisés pour les besoins d&apos;une activité professionnelle ne bénéficient pas du droit de
            rétractation. Un produit non conforme à la fiche ou au devis reste bien sûr repris, réparé ou remplacé,
            selon les garanties ci-dessous.
          </p>
        </section>

        <section>
          <h2 className={h2}>4. Garanties</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Garantie légale de conformité</strong> (particuliers) : 2 ans à compter de la livraison
              (articles L217-3 et suivants du Code de la consommation). Vous pouvez demander la réparation ou le
              remplacement du produit, sans frais.
            </li>
            <li>
              <strong>Garantie des vices cachés</strong> (articles 1641 et suivants du Code civil), pour tous les
              acheteurs : 2 ans à compter de la découverte du défaut.
            </li>
            <li>
              <strong>Garantie constructeur</strong> : 2 ans sur nos machines. Pour la mini-pelle 1,5 t, PaxSolutio
              ajoute 1 an sur le châssis, la flèche et le balancier. Ces garanties commerciales s&apos;ajoutent aux
              garanties légales, sans les remplacer.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={h2}>5. Réclamations</h2>
          <p className="mt-3">
            Pour toute réclamation, contactez-nous via la{" "}
            <Link href="/contact" className="font-semibold text-[#0d63f3]">
              page de contact
            </Link>{" "}
            ou par courrier à l&apos;adresse ci-dessus. Nous vous répondons dans les meilleurs délais.
          </p>
          {/* À COMPLÉTER : coordonnées du médiateur de la consommation (obligation légale,
              art. L612-1 du Code de la consommation) dès l'adhésion. */}
        </section>

        <section>
          <h2 className={h2}>Formulaire de rétractation</h2>
          <p className="mt-3">
            Veuillez compléter et renvoyer ce formulaire uniquement si vous souhaitez vous rétracter.
          </p>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-7">
            <p>À l&apos;attention de PaxSolutio, 9 rue des entrepreneurs, 59124 Escaudain :</p>
            <p className="mt-3">
              Je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous :
            </p>
            <p className="mt-3">Commandé le / reçu le : ……………………</p>
            <p>Produit : ……………………</p>
            <p>Nom du consommateur : ……………………</p>
            <p>Adresse du consommateur : ……………………</p>
            <p>Signature (en cas d&apos;envoi papier) : ……………………</p>
            <p>Date : ……………………</p>
          </div>
        </section>

        <p className="text-sm">Dernière mise à jour : 13 décembre 2026.</p>
      </LegalPage>

      <Footer />
    </main>
  );
}
