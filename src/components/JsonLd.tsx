import { canonicalUrl } from "@/lib/seo";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function BreadcrumbJsonLd({ items, pageType = "WebPage", mainEntityId }: {
  items: { name: string; path: string }[];
  pageType?: "WebPage" | "AboutPage" | "ContactPage";
  mainEntityId?: string;
}) {
  const page = items[items.length - 1];
  const url = canonicalUrl(page.path);
  return <><JsonLd data={{
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem", position: index + 1,
      name: item.name, item: canonicalUrl(item.path),
    })),
  }} /><JsonLd data={{
    "@context": "https://schema.org", "@type": pageType,
    "@id": url + "#webpage", url, name: page.name, inLanguage: "en",
    isPartOf: { "@id": canonicalUrl("/") + "#website" },
    publisher: { "@id": canonicalUrl("/") + "#hospital" },
    breadcrumb: { "@id": url + "#breadcrumb" },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
  }} /></>;
}
