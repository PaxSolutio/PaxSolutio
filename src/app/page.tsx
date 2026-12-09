import type { Metadata } from "next";
import CredibilitySection from "@/components/home/CredibilitySection";
import FeaturedOffersSection from "@/components/home/FeaturedOffersSection";
import SectorShowcase from "@/components/home/SectorShowcase";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import LatestNewsSection from "@/components/home/LatestNewsSection";

import Hero from "@/components/home/hero";
import TrustBar from "@/components/home/trustbar";
import ServicesGrid from "@/components/home/servicesgrid";
import ProcessTimeline from "@/components/home/processtimeline";
import ProjectForm from "@/components/home/ProjectForm";
import ProofSection from "@/components/home/ProofSection";

// The catalogue must reflect current published prices on every request.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sourcing Chine & Import International",
  description:
    "PaxSolutio accompagne les entreprises dans le sourcing en Chine : recherche de fournisseurs, négociation, contrôle qualité, import automobile et logistique internationale.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "PaxSolutio | Sourcing Chine & Import International",
    description:
      "Recherche de fournisseurs, contrôle qualité, sourcing automobile et logistique internationale depuis la Chine.",
    url: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Header />

      {/* 1. Promesse, vidéo et accès rapides (dont Engins) */}
      <Hero />
      <TrustBar />

      {/* 2. Offres commerciales (vitrine inchangée) */}
      <FeaturedOffersSection />

      {/* 3. Preuves et réassurance (chiffres en bandeau compact) */}
      <CredibilitySection compact />
      <ProofSection />

      {/* 4. Univers et services */}
      <SectorShowcase />
      <ServicesGrid />
      <ProcessTimeline />

      {/* 5. Formulaire remonté avant les sections détaillées */}
      <ProjectForm />

      {/* 6. Actualités déplacées en fin de page */}
      <LatestNewsSection />

      {/*
       * Retirés de l'accueil (fichiers conservés) :
       * - FounderVideoSection : la vidéo est désormais dans le hero ;
       * - SupplierNetwork : contenu disponible sur /fournisseurs ;
       * - BusinessClubSection : accessible via l'onglet « Le Business Club »
       *   du menu et le pied de page ;
       * - ValueProposition : redondante avec ServicesGrid ;
       * - AutomotiveSection, LogisticsSection, QualitySection : pages dédiées
       *   (/sourcing-automobile, /logistique, /controle-qualite) et cartes des services ;
       * - FinalCTA : le formulaire de projet joue ce rôle.
       */}

      <Footer />
    </main>
  );
}
