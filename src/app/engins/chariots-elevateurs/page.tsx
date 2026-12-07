import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MachineLandingPage from "@/components/machines/MachineLandingPage";
import { machineCategories } from "@/data/machines";

const category = machineCategories.find((item) => item.slug === "chariots-elevateurs");

export const metadata: Metadata = category
  ? {
      title: category.metaTitle,
      description: category.metaDescription,
      alternates: { canonical: category.path },
      openGraph: {
        title: `${category.metaTitle} | PaxSolutio`,
        description: category.metaDescription,
        url: category.path,
        images: [{ url: category.heroImage, alt: category.heroImageAlt }],
      },
    }
  : {};

export default function Page() {
  if (!category) {
    notFound();
  }

  return <MachineLandingPage category={category} />;
}
