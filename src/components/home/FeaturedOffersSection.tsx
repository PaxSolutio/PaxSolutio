import Link from "next/link";
import CommercialOfferCard from "@/components/offers/CommercialOfferCard";
import {createServerSupabaseClient} from "@/lib/supabase/server";
import {commercialPrice} from "@/lib/commercial-pricing";
import styles from "./FeaturedOffersSection.module.css";

/*
 * Produits phares en tête du showroom (plan du 8 déc. 2026) : la mini-pelle
 * et le ring d'abord, puis le chariot. Les autres offres « Homepage » restent
 * sur la page d'accueil, plus bas, dans une liste compacte.
 */
const PRIORITY_SLUGS = ["minipelle-compacte-1t5","ring-de-boxe-escamotable","chariot-elevateur-2-tonnes"];
const MAIN_COUNT = 3;
export default async function FeaturedOffersSection(){
  const {data:offers,error}=await createServerSupabaseClient().from("commercial_offers")
    .select("id,title,slug,subtitle,short_description,category,image_url,gallery_urls,price_from,currency,price_label,conditions,selling_points,specifications,cta_type,featured")
    .eq("status","published").or(`homepage.eq.true,slug.in.(${PRIORITY_SLUGS.join(",")})`)
    .order("featured",{ascending:false}).order("published_at",{ascending:false,nullsFirst:false}).limit(12);
  const rank=(slug:string)=>{const i=PRIORITY_SLUGS.indexOf(slug);return i===-1?PRIORITY_SLUGS.length:i;};
  const sorted=[...(offers??[])].sort((a,b)=>rank(a.slug)-rank(b.slug));
  const main=sorted.slice(0,MAIN_COUNT);
  const others=sorted.slice(MAIN_COUNT);
  return <section id="offres" className={styles.section} aria-labelledby="showroom-title">
    <div className={styles.container}>
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}><span aria-hidden="true"/>LE SHOWROOM PAXSOLUTIO</p><h2 id="showroom-title">Des produits.<br/><span>Des projets concrets.</span></h2></div>
        <div className={styles.intro}><p>Une sélection de produits et d’équipements à découvrir. Configuration, sourcing et transport : construisons une offre adaptée à votre projet.</p><Link href="/offres">Explorer toutes les offres <span aria-hidden="true">↗</span></Link></div>
      </div>
      {!error&&main.length?<div className={styles.grid}>{main.map((offer,index)=><CommercialOfferCard key={offer.id} offer={offer} variant={index===0?"featured":"secondary"}/>)}</div>:<div className={styles.empty}><p>Notre sélection est momentanément indisponible.</p><Link href="/#project">Parlons de votre recherche <span aria-hidden="true">↗</span></Link></div>}
      {!error&&others.length?<div className={styles.others} aria-label="Autres offres">
        <span className={styles.othersTitle}>Également disponibles</span>
        <ul>{others.map((offer)=>{const price=commercialPrice(offer);return <li key={offer.id}><Link href={`/offres/${offer.slug}`}><span className={styles.otherName}>{offer.title}</span><span className={styles.otherMeta}>{offer.category?`${offer.category} · `:""}{price.amount!==null?`${price.label.toLowerCase()} ${price.text}`:price.text}</span><span aria-hidden="true" className={styles.otherArrow}>↗</span></Link></li>;})}</ul>
      </div>:null}
      <div className={styles.note}><span>VOTRE PROJET, VOTRE CONFIGURATION</span><p>Prix, fiscalité, disponibilité et conditions logistiques sont précisés avant toute commande.</p></div>
    </div>
  </section>;
}
