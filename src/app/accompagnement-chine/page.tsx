import type { Metadata } from "next";
import "@/styles/site/chine.css";
import SitePage from "@/components/site/SitePage";
import { PRE } from "@/content/site/chine";

/* Page accompagnement-chine du nouveau design (pages Chine validées). Titre et description Google conservés. */
export const metadata: Metadata = {
  title: "Accompagnement sourcing en Chine : usines et Foire de Canton",
  description:
    "Va voir tes usines en Chine avec un sourceur : un départ chaque mois pour visiter les usines de ton produit, et des départs pendant la Foire de Canton. Petits groupes, sur candidature.",
  alternates: { canonical: "/accompagnement-chine" },
  openGraph: {
    title: "Accompagnement sourcing en Chine | PaxSolutio",
    description: "Visites d'usines et Foire de Canton 2027, en petit groupe, sur candidature.",
    url: "/accompagnement-chine",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Pourquoi le vol et l\u2019h\u00f4tel ne sont pas inclus ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On vend un accompagnement professionnel, pas un voyage tout compris. Tu gardes la main sur tes dates et ton budget, et on t\u2019envoie une liste d\u2019h\u00f4tels pratiques pour chaque \u00e9tape.\"}}, {\"@type\": \"Question\", \"name\": \"Faut-il une soci\u00e9t\u00e9 pour venir aux foires ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"La Canton Fair et Global Sources sont r\u00e9serv\u00e9es aux acheteurs professionnels. Un Kbis ou un \u00e9quivalent facilite l\u2019inscription ; on la pr\u00e9pare avec toi.\"}}, {\"@type\": \"Question\", \"name\": \"Quelle diff\u00e9rence entre les deux formules ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Le d\u00e9part du mois va droit aux usines de ton produit. Le d\u00e9part foires permet de comparer des dizaines de fabricants en quelques jours, puis de visiter les meilleurs.\"}}, {\"@type\": \"Question\", \"name\": \"Et si je n\u2019ach\u00e8te rien sur place ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Tu repars avec un compte rendu, des prix et des contacts v\u00e9rifi\u00e9s. La commande peut se faire plus tard, avec ou sans nous.\"}}, {\"@type\": \"Question\", \"name\": \"Et pour le visa ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Les conditions d\u2019entr\u00e9e en Chine changent r\u00e9guli\u00e8rement. On les v\u00e9rifie avec toi au moment de ta candidature.\"}}]}" }} />
      <SitePage slug="chine" before={PRE["accompagnement"]} scripts={[{ src: "/site/chine/app.js" }]} data={{ __VUE: "accompagnement" }} />
    </>
  );
}
