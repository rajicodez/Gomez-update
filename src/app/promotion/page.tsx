import { BreadcrumbJsonLd, JsonLd } from "@/components/JsonLd";
import { PromotionGroups } from "@/components/PromotionGroups";
import { SeasonalPromotions } from "@/components/SeasonalPromotions";
import {
  getPromotionPageSeo,
  isSeasonalCampaignActive,
  seasonalCampaign,
} from "@/data/seasonal-promotions";
import { canonicalUrl, createPageMetadata, siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { title, description } = getPromotionPageSeo();
  return createPageMetadata({
    title,
    description,
    path: "/promotion",
  });
}

export default function PromotionPage() {
  const now = new Date();
  const seasonalActive = isSeasonalCampaignActive(seasonalCampaign, now);
  const promotionUrl = canonicalUrl("/promotion");
  const seasonalCatalogId = `${promotionUrl}#seasonal-offers`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: "Promotions & Discounts", path: "/promotion" }]}
        mainEntityId={seasonalActive ? seasonalCatalogId : undefined}
      />
      {seasonalActive && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            "@id": seasonalCatalogId,
            name: seasonalCampaign.title,
            description: seasonalCampaign.description,
            url: `${promotionUrl}#seasonal-discounts`,
            itemListElement: seasonalCampaign.offers.map((offer) => ({
              "@type": "Offer",
              "@id": `${promotionUrl}#${offer.id}`,
              name: `${offer.title} – ${offer.discount}`,
              description: offer.description,
              url: `${promotionUrl}#${offer.id}`,
              validFrom: seasonalCampaign.startsAt,
              validThrough: seasonalCampaign.endsAtInclusive,
              offeredBy: { "@id": `${canonicalUrl("/")}#hospital` },
              itemOffered: {
                "@type": "Service",
                name: offer.title,
                description: offer.description,
                url: new URL(offer.href, siteUrl).toString(),
                provider: { "@id": `${canonicalUrl("/")}#hospital` },
              },
            })),
          }}
        />
      )}

      <section className="pt-28 lg:pt-32 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-3">
            Exclusive Offers
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-primary leading-tight">
            Promotions &
            <br />
            Discounts
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-600 text-base lg:text-lg leading-relaxed">
            Explore our current discounts across laboratory, pharmacy and channeling services.
          </p>
        </div>
      </section>

      {seasonalActive && <SeasonalPromotions campaign={seasonalCampaign} />}

      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="sr-only">Discounts by service</h2>
          <PromotionGroups headingLevel="h2" />
        </div>
      </section>
    </>
  );
}
