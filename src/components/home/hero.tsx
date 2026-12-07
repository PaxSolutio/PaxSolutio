import Link from "next/link";
import HeroQuickLinks from "./HeroQuickLinks";
import HeroVideo from "./HeroVideo";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="absolute left-[-180px] top-[120px] h-[500px] w-[500px] rounded-full bg-[#EAF2FF] blur-[30px]" />
      <div className="absolute right-[-200px] top-[-140px] h-[600px] w-[600px] rounded-full bg-[#E8F8FC] opacity-70 blur-[50px]" />

      <div className={styles.layout}>
        <div className="relative z-10 max-w-[760px]">
          <div className="hero-kicker mb-7 inline-flex items-center gap-3 rounded-full border border-[#DCE8F8] bg-[#F6FAFF] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#176BFF]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#48617F]">
              Sourcing Chine • Contrôle qualité • Logistique internationale
            </span>
          </div>

          <h1 className={styles.title}>
            Votre sourcing en Chine,
            <br />
            du fournisseur à
            <span className="text-[#176BFF]"> la livraison.</span>
          </h1>

          <p className={styles.description}>
            Du sourcing en Chine à votre livraison : recherche de fournisseurs,
            engins de chantier et de manutention, contrôle qualité, import
            automobile et transport international.
          </p>

          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#project"
              className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#176BFF] px-7 text-sm font-extrabold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0F5BE0]"
            >
              Présenter mon projet
              <span className="ml-3 text-lg">→</span>
            </Link>

            <Link
              href="#solutions"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#DDE5EF] bg-white px-7 text-sm font-extrabold text-[#071B33] transition duration-200 hover:border-[#B9C7D8] hover:bg-[#F8FAFC]"
            >
              Découvrir nos solutions
            </Link>
          </div>

          <HeroQuickLinks />

          <div className="hero-credentials mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#657386]">
            <span>✓ Sourcing B2B</span>
            <span>✓ Engins & manutention</span>
            <span>✓ Automobile</span>
            <span>✓ Private Label</span>
            <span>✓ Import international</span>
          </div>
        </div>

        <div className={styles.media}>
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}