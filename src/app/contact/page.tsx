import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { MapPin, Phone, Mail, Clock, Pill, Ambulance } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type ContactLine = string | { text: string; href: string };

type ContactCard = {
  icon: typeof MapPin;
  title: string;
  lines: ContactLine[];
};

export const metadata = createPageMetadata({
  title: "Contact Gomez Hospital Avissawella | Phone, Email & Location",
  description:
    "Contact Gomez Hospital in Avissawella for appointments, hospital services, pharmacy enquiries and 24/7 emergency or ambulance assistance.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd pageType="ContactPage" items={[{ name: "Contact", path: "/contact" }]} />
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Find hospital contact details, location and available ways to reach our team."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {(
              [
                {
                  icon: MapPin,
                  title: "Visit Us",
                  lines: [site.mainAddress],
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  lines: site.phones,
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  lines: [site.email],
                },
                {
                  icon: Clock,
                  title: "Hours",
                  lines: ["24/7 Emergency", "Open All Days"],
                },
                {
                  icon: Pill,
                  title: "Pharmacy",
                  lines: [
                    { text: site.pharmacyPhone, href: "tel:0768204915" },
                    "Ground floor · Open 24/7",
                  ],
                },
                {
                  icon: Ambulance,
                  title: "Ambulance",
                  lines: [
                    { text: site.ambulancePhone, href: `tel:${site.ambulancePhone.replace(/\s/g, "")}` },
                    "24/7 Emergency Transport",
                  ],
                },
              ] satisfies ContactCard[]
            ).map((c) => (
              <div key={c.title} className="bg-surface border border-border rounded-2xl p-6 lift">
                <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center mb-4">
                  <c.icon size={22} />
                </div>
                <h2 className="font-bold text-primary mb-2">{c.title}</h2>
                {c.lines.map((l) =>
                  typeof l === "string" ? (
                    <div key={l} className="text-sm text-muted">
                      {l}
                    </div>
                  ) : (
                    <a
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
                    >
                      <Phone size={14} className="text-accent shrink-0" />
                      {l.text}
                    </a>
                  ),
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden border border-border min-h-[400px]">
              <iframe
                title="Gomez Hospital Avissawella location map"
                src={site.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="bg-surface border border-border rounded-2xl p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-primary mb-2">Online Messages</h2>
              <p id="contact-delivery-notice" className="text-muted mb-6">
                Online message delivery is currently unavailable. This form does not send messages.
                Please call the hospital using the contact details above. Do not enter personal medical information here.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
