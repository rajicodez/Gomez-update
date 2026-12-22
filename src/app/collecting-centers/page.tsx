import Link from "next/link";
import { BreadcrumbJsonLd, JsonLd } from "@/components/JsonLd";
import { MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { collectingCenters } from "@/data/centers";
import { canonicalUrl, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Laboratory Sample Collection Centers | Gomez Hospital",
  description:
    "Find Gomez Hospital laboratory sample collection centers and contact numbers for convenient diagnostic testing services in Sri Lanka.",
  path: "/collecting-centers",
});

export default function CentersPage() {
  const listId = `${canonicalUrl("/collecting-centers")}#centers`;
  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: "Sample Collection Centers", path: "/collecting-centers" }]}
        mainEntityId={listId}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": listId,
          name: "Gomez Hospital Laboratory Sample Collection Centers",
          numberOfItems: collectingCenters.length,
          itemListElement: collectingCenters.map((center, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "MedicalClinic",
              "@id": `${canonicalUrl("/collecting-centers")}#center-${index + 1}`,
              name: center.name,
              telephone: center.phones,
              address: {
                "@type": "PostalAddress",
                streetAddress: center.address.join(" "),
                addressCountry: "LK",
              },
              parentOrganization: { "@id": `${canonicalUrl("/")}#hospital` },
            },
          })),
        }}
      />
      <PageHero
        eyebrow="Sample Collection"
        title="Collecting Centers"
        description="Gomez Laboratory Sample Collecting Center"
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {collectingCenters.map((c) => (
              <div
                key={c.name}
                className="lift bg-white border border-border rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center mb-4">
                  <MapPin size={22} />
                </div>
                <h2 className="font-bold text-primary mb-2">{c.name}</h2>
                <address className="not-italic text-sm text-muted leading-relaxed">
                  {c.address.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </address>
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  {c.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      <Phone size={15} className="text-accent" aria-hidden />
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
            <Link
              href="/services#laboratory-services"
              className="inline-flex items-center px-4 py-2 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
            >
              24/7 Main Laboratory Services &rarr;
            </Link>
            <Link
              href="/health-packages"
              className="inline-flex items-center px-4 py-2 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
            >
              Health Checkup Packages &rarr;
            </Link>
            <Link
              href="/branches/hanwella"
              className="inline-flex items-center px-4 py-2 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
            >
              Hanwella Medical Center &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
