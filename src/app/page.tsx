import type { Metadata } from "next";
import CredibilitySection from "@/components/home/CredibilitySection";
import FeaturedOffersSection from "@/components/home/FeaturedOffersSection";
import SectorShowcase from "@/components/home/SectorShowcase";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import LatestNewsSection from "@/components/home/LatestNewsSection";

import Hero from "@/components/home/hero";
import TrustBar from "@/components/home/trustbar";
import ValueProposition from "@/components/home/valueProposition";
import ServicesGrid from "@/components/home/servicesgrid";
import ProcessTimeline from "@/components/home/processtimeline";
import AutomotiveSection from "@/components/home/AutomotiveSection";
import LogisticsSection from "@/components/home/LogisticsSection";
import QualitySection from "@/components/home/QualitySection";
import ProjectForm from "@/components/home/ProjectForm";
import FinalCTA from "@/components/home/FinalCTA";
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

      {/* 3. Preuves et réassurance */}
      <CredibilitySection />
      <ProofSection />

      {/* 4. Univers et services */}
      <SectorShowcase />
      <ValueProposition />
      <ServicesGrid />
      <ProcessTimeline />

      {/* 5. Formulaire remonté avant les sections détaillées */}
      <ProjectForm />

      <AutomotiveSection />
      <LogisticsSection />
      <QualitySection />

      {/* 6. Actualités déplacées en fin de page */}
      <LatestNewsSection />
      <FinalCTA />

      {/*
       * Retirés de l'accueil (fichiers conservés) :
       * - FounderVideoSection : la vidéo est désormais dans le hero ;
       * - SupplierNetwork : contenu disponible sur /fournisseurs ;
       * - BusinessClubSection : accessible via l'onglet « Le Business Club »
       *   du menu et le pied de page.
       */}

      <Footer />
    </main>
  );
}
