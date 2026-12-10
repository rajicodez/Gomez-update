import { Hero } from "@/components/home/Hero";
import { QuickActions } from "@/components/home/QuickActions";
import { About } from "@/components/home/About";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { PromotionsPreview } from "@/components/home/PromotionsPreview";

import { WhyUs } from "@/components/home/WhyUs";

import { PackagesPreview } from "@/components/home/PackagesPreview";
import { BranchesPreview } from "@/components/home/BranchesPreview";
import { Recognitions } from "@/components/home/Recognitions";
import { canonicalUrl, createPageMetadata, defaultTitle, defaultDescription } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export const metadata = createPageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage",
        "@id": canonicalUrl("/") + "#webpage", url: canonicalUrl("/"),
        name: defaultTitle, description: defaultDescription, inLanguage: "en",
        isPartOf: { "@id": canonicalUrl("/") + "#website" },
        publisher: { "@id": canonicalUrl("/") + "#hospital" },
      }} />
      <Hero />
      <QuickActions />
      <About />
      <ServicesPreview />
      <PackagesPreview />
      <BranchesPreview />
      <PromotionsPreview />

      <WhyUs />
      <Recognitions />
    </>
  );
}
