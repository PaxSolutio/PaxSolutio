import type { Metadata } from "next";
import { notFound } from "next/navigation";

import KeywordLandingPage from "@/components/keyword/KeywordLandingPage";
import { getKeywordPage } from "@/data/keywordPages";

// Prix et caractéristiques lus en direct dans la fiche du back-office.
export const dynamic = "force-dynamic";

const page = getKeywordPage("/mini-pelle-1-5-tonne-kubota");

export const metadata: Metadata = page
  ? {
      title: page.metaTitle,
      description: page.metaDescription,
      alternates: { canonical: page.path },
      openGraph: {
        title: `${page.metaTitle} | PaxSolutio`,
        description: page.metaDescription,
        url: page.path,
        images: [{ url: page.heroImage.src, alt: page.heroImage.alt }],
      },
    }
  : {};

export default function Page() {
  if (!page) {
    notFound();
  }

  return <KeywordLandingPage page={page} />;
}
