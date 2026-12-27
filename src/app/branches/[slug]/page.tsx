import { BreadcrumbJsonLd, JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  MapPin, Phone, Clock, FlaskConical,
  Activity, HeartPulse, ScanLine, TestTubes, Pill, Eye, Ambulance, Hospital, Stethoscope, FileText, Brain, Users, Home, Shield
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BranchDoctorTable } from "@/components/BranchDoctorTable";
import { branches } from "@/data/branches";
import { getDoctorSlug } from "@/data/doctors";
import { isEligibleBranchDoctorProfile } from "@/lib/doctor-profiles";
import { canonicalUrl, createPageMetadata } from "@/lib/seo";

const hanwellaServices = [
  { name: "Emergency Treatment Unit (ETU)", icon: Activity },
  { name: "Outpatient Department (OPD)", hours: "8:00 AM – 11:00 PM", icon: Stethoscope },
  { name: "X-Ray Services", hours: "8:00 AM – 8:00 PM", icon: ScanLine },
  { name: "Laboratory Services", hours: "7:00 AM – 8:00 PM", icon: TestTubes },
  { name: "Pharmacy Services", hours: "7:00 AM – 11:00 PM", icon: Pill },
  { name: "Specialist Doctor Consultation Services", icon: Users },
  { name: "Psychological Counselling", icon: Brain },
  { name: "Homeopathy Clinic", icon: Hospital },
  { name: "Physiotherapy Services", icon: Activity },
  { name: "Family Planning Services", icon: Users },
  { name: "Wound Care / Treatment Unit", icon: Activity },
  { name: "Home Nursing Service", icon: Home },
  { name: "Ultrasound Scanning", icon: ScanLine },
  { name: "Echocardiography", icon: HeartPulse },
  { name: "ECG Services", icon: Activity },
  { name: "Eye Examination", icon: Eye },
  { name: "Ambulance Service", icon: Ambulance },
  { name: "Optical / Spectacles Services", icon: Eye },
  { name: "Health Protection Services", icon: Shield },
  { name: "Mobile Medical Camps", icon: Hospital },
  { name: "Medical Examination Certificates", icon: FileText },
];

export function generateStaticParams() {
  return branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  if (!branch) notFound();
  return createPageMetadata({
    title: `${branch.shortName} Medical Center & Doctor Channeling | Gomez Hospital`,
    description: `Find visiting specialists and doctor channeling at Gomez Hospital's ${branch.shortName} Medical Center. View affiliated hospitals, services, contact numbers and location.`,
    path: `/branches/${branch.slug}`,
    image: branch.slug === "hanwella" ? "/images/Gomez-Hospital-Hanwella.jpg" : branch.image,
    imageAlt: branch.name,
  });
}

export default async function BranchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = branches.find((b) => b.slug === slug);
  if (!branch) notFound();

  const profilePaths: Record<string, string> = {};
  for (const doctor of branch.doctors) {
    if (isEligibleBranchDoctorProfile(branch, doctor)) {
      profilePaths[doctor.name] = `/branches/${branch.slug}/doctors/${getDoctorSlug(doctor.name)}`;
    }
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: branch.name, path: `/branches/${branch.slug}` }]}
        mainEntityId={canonicalUrl(`/branches/${branch.slug}`) + "#clinic"}
      />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "MedicalClinic",
        "@id": canonicalUrl(`/branches/${branch.slug}`) + "#clinic",
        name: branch.name, description: branch.description,
        ...(branch.slug === "hanwella"
          ? {
              alternateName: "Gomez Channel & Medical Center Hanwella",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "07:00",
                  closes: "23:00",
                },
              ],
            }
          : {}),
        url: "https://gomezhospital.com/branches/" + branch.slug,
        image: "https://gomezhospital.com" + branch.image,
        telephone: branch.phones,
        address: { "@type": "PostalAddress", streetAddress: branch.address, addressLocality: branch.shortName, addressCountry: "LK" },
        parentOrganization: { "@id": "https://gomezhospital.com/#hospital" },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": canonicalUrl(`/branches/${branch.slug}`) + "#visiting-specialists",
        name: `${branch.shortName} Visiting Specialists`,
        numberOfItems: branch.doctors.length,
        itemListElement: branch.doctors.map((doctor, index) => {
          const profilePath = profilePaths[doctor.name];
          const profileUrl = profilePath ? canonicalUrl(profilePath) : undefined;
          return {
            "@type": "ListItem",
            position: index + 1,
            ...(profileUrl ? { url: profileUrl } : {}),
            item: {
              "@type": "Person",
              "@id": profileUrl
                ? `${profileUrl}#doctor`
                : canonicalUrl(`/branches/${branch.slug}`) + `#specialist-${getDoctorSlug(doctor.name)}`,
              name: doctor.name,
              ...(profileUrl ? { url: profileUrl } : {}),
              jobTitle: doctor.specialty,
              workLocation: { "@id": canonicalUrl(`/branches/${branch.slug}`) + "#clinic" },
              ...(/hospital|\bDGH\b/i.test(doctor.hospital) ? {
                affiliation: { "@type": "Hospital", name: doctor.hospital },
              } : {}),
            },
          };
        }),
      }} />
      <PageHero
        eyebrow="Branch"
        title={branch.name}
        description={branch.description}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl overflow-hidden shadow-xl mb-12 aspect-[21/9] relative">
            <Image
              src={branch.image}
              alt={branch.name}
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 1232px, 100vw"
              priority
            />
          </div>

          {branch.slug === "hanwella" && (
            <div className="mb-12 bg-white border border-accent/20 rounded-3xl p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm overflow-hidden relative lift">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-soft/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="flex items-center gap-5 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Clock size={28} />
                </div>
                <div>
                  <h2 className="text-xl lg:text-2xl font-bold text-primary leading-tight">
                    Outpatient Department (OPD)
                  </h2>
                  <p className="text-muted mt-1.5 text-sm lg:text-base">
                    Open daily: 8:00 AM – 11:00 PM
                  </p>
                </div>
              </div>
              <div className="relative z-10 shrink-0">
                <div className="inline-flex items-center justify-center bg-rose-soft text-rose font-bold px-8 py-3 rounded-full text-lg lg:text-xl shadow-sm border border-rose/10">
                  Open Daily!
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-[1fr_2fr] gap-8">
            <aside className="space-y-6">
              <div className="bg-surface border border-border rounded-2xl p-6">
                <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-accent" /> Contact
                </h2>
                <p className="text-sm text-muted mb-4">{branch.address}</p>
                <div className="space-y-2">
                  {branch.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-primary font-semibold hover:text-accent"
                    >
                      <Phone size={16} /> {p}
                    </a>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-3 text-xs font-medium">
                  <Link href="/collecting-centers" className="text-accent hover:underline">
                    Sample Collection Centers &rarr;
                  </Link>
                  <Link href="/contact" className="text-primary hover:text-accent hover:underline">
                    Main Hospital Contact &rarr;
                  </Link>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-2xl p-6">
                <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-accent" /> Operating Hours
                </h2>
                <ul className="space-y-3 text-sm">
                  {branch.hours.map((h) => (
                    <li key={h.label} className="flex justify-between">
                      <span className="text-muted">{h.label}</span>
                      <span className="font-semibold text-primary">{h.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {branch.slug === "hanwella" && (
                <div className="bg-surface border border-border rounded-2xl p-6">
                  <h2 className="font-bold text-primary mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-accent" /> Services Available
                  </h2>
                  <ul className="space-y-3 text-sm">
                    {hanwellaServices.map((service, idx) => {
                      const Icon = service.icon;
                      return (
                        <li key={idx} className="flex justify-between items-start gap-3 py-1.5 border-b border-border/40 last:border-0">
                          <span className="font-medium text-primary flex items-start gap-2.5">
                            <Icon size={16} className="text-accent shrink-0 mt-0.5" /> 
                            {service.name}
                          </span>
                          {service.hours && (
                            <span className="font-semibold text-accent text-xs whitespace-nowrap bg-accent/10 px-1.5 py-0.5 rounded shrink-0">{service.hours}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <div className="p-4 flex items-center gap-2 font-bold text-primary">
                  <FlaskConical size={18} className="text-accent" /> Location
                </div>
                <iframe
                  title={branch.name + " location map"}
                  src={branch.mapEmbed}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>

            <div className="min-w-0">
              <h2 id="visiting-specialists" className="text-2xl font-bold text-primary mb-2 scroll-mt-24">Visiting Specialists</h2>
              <p className="text-muted mb-6">
                {branch.doctors.length} specialists visit this branch. Search to find your doctor.
              </p>
              <BranchDoctorTable doctors={branch.doctors} profilePaths={profilePaths} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
