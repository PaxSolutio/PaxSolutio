/*
 * Données du menu et du pied de page du nouveau design.
 * Reprises de la maquette validée (px-commun), avec les vraies adresses du site.
 */

export const WHATSAPP_NUMBER = "33743574234";
export const PHONE_E164 = "+33743574234";
export const BUSINESS_CLUB_URL = "https://psbusinessclub.fr/";

export type UniverseLink = {
  href: string;
  name: string;
  description: string;
  image: string;
  shortName: string;
};

export type MenuLink = { href: string; name: string; description: string };

export const UNIVERSES: UniverseLink[] = [
  { href: "/engins", name: "Engins et manutention", description: "Mini-pelles, chariots, chargeuses", image: "px-u-engins.jpg", shortName: "Engins" },
  { href: "/deux-roues", name: "Deux-roues", description: "Scooters, Surron, Talaria", image: "px-u-deux-roues.jpg", shortName: "Deux-roues" },
  { href: "/maisons", name: "Maisons", description: "Capsules et maisons pliables", image: "px-u-maisons.jpg", shortName: "Maisons" },
  { href: "/innovations", name: "Innovations", description: "Débroussailleuse, robots, monte-escalier", image: "px-u-innovations.jpg", shortName: "Innovations" },
  { href: "/amenagement", name: "Meubles et aménagement", description: "Canapés en stock", image: "px-u-meubles.jpg", shortName: "Meubles" },
  { href: "/equipements-sportifs", name: "Équipements sportifs", description: "Ring de boxe et clubs", image: "px-u-sport.jpg", shortName: "Sport" },
];

export const SERVICES: MenuLink[] = [
  { href: "/sourcing", name: "Sourcing en Chine", description: "Étude dès 49,99 €, tous secteurs" },
  { href: "/sourcing-automobile", name: "Sourcing véhicule", description: "Votre véhicule depuis la Chine" },
  { href: "/fournisseurs", name: "Recherche de fournisseurs", description: "Usines vérifiées, devis comparés" },
  { href: "/controle-qualite", name: "Contrôle qualité", description: "Audit usine, inspection avant départ" },
  { href: "/developpement-produit", name: "Développement produit", description: "OEM, ODM et marque propre" },
  { href: "/accompagnement-chine", name: "Accompagnement Chine", description: "Foires et visites d’usines" },
  { href: "/logistique", name: "Transport", description: "Groupage, conteneur, livraison" },
  { href: BUSINESS_CLUB_URL, name: "Business Club", description: "Le réseau PSBC" },
];

export const RESOURCES: MenuLink[] = [
  { href: "/guides", name: "Guides gratuits (PDF)", description: "Importer, fournisseurs, villes-usines" },
  { href: "/ressources", name: "Articles", description: "Coûts, incoterms, fournisseurs" },
  { href: "/nouveautes", name: "Actualités", description: "Nouveautés et opportunités" },
  { href: "/suivi", name: "Suivi de mon projet", description: "Votre commande, étape par étape" },
  { href: "/a-propos", name: "À propos", description: "Qui est PaxSolutio" },
];

export const FOOTER_COLUMNS: { title: string; links: { href: string; name: string }[] }[] = [
  { title: "Univers", links: UNIVERSES.map(({ href, name }) => ({ href, name })) },
  { title: "Services", links: SERVICES.map(({ href, name }) => ({ href, name })) },
  { title: "Ressources", links: RESOURCES.map(({ href, name }) => ({ href, name })) },
  {
    title: "PaxSolutio",
    links: [
      { href: "/offres", name: "Toutes les offres" },
      { href: "/contact", name: "Contact" },
      { href: "/livraison-retours", name: "Livraison et retours" },
      { href: "/liens", name: "Nos réseaux" },
    ],
  },
];

/* Mise en avant du menu. À relier à l'offre « à la une » de l'admin quand le Pack existera en base. */
export const FEATURED_OFFER = {
  title: "Pack Prêt-à-creuser",
  description: "Mini-pelle 1,5 t Kubota, 3 godets, livraison",
  price: "7 799 €",
  stock: "2 en stock · 6 en janvier",
  href: "/offres/minipelle-compacte-1t5?version=pack",
  image: "px-offre.webp",
};

export const isExternal = (href: string) => /^https?:\/\//.test(href);
