import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Stethoscope,
  Building,
  Calendar,
  Phone,
  MapPin,
  Info,
  Hospital,
} from "lucide-react";
import { BreadcrumbJsonLd, JsonLd } from "@/components/JsonLd";
import { branches } from "@/data/branches";
import { getDoctorSlug } from "@/data/doctors";
import {
  formatDoctorRole,
  getEligibleBranchDoctorBySlug,
  getEligibleBranchDoctors,
  getRelatedLinksForSpecialty,
  getSpecialtyInfoForDoctor,
} from "@/lib/doctor-profiles";
import { canonicalUrl, createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return branches.flatMap((branch) =>
    getEligibleBranchDoctors(branch).map((doctor) => ({
      slug: branch.slug,
      doctorSlug: getDoctorSlug(doctor.name),
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; doctorSlug: string }>;
}): Promise<Metadata> {
  const { slug, doctorSlug } = await params;
  const match = getEligibleBranchDoctorBySlug(slug, doctorSlug);
  if (!match) notFound();

  const { branch, doctor } = match;
  const roleLabel = formatDoctorRole(doctor.specialty);
  const title = `${doctor.name} – ${doctor.specialty} | Gomez Hospital ${branch.shortName}`;
  const description = `Find consultation information and channeling details for ${doctor.name}, ${roleLabel} at ${branch.name} (Gomez Channel & Medical Center ${branch.shortName}). Affiliated with ${doctor.hospital}.`;

  return createPageMetadata({
    title,
    description,
    path: `/branches/${branch.slug}/doctors/${doctorSlug}`,
    image: branch.slug === "hanwella" ? "/images/Gomez-Hospital-Hanwella.jpg" : branch.image,
    imageAlt: `${doctor.name} – ${branch.name}`,
  });
}

export default async function BranchDoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string; doctorSlug: string }>;
}) {
  const { slug, doctorSlug } = await params;
  const match = getEligibleBranchDoctorBySlug(slug, doctorSlug);
  if (!match) notFound();

  const { branch, doctor } = match;
  const roleLabel = formatDoctorRole(doctor.specialty);
  const specialtyInfo = getSpecialtyInfoForDoctor(doctor.specialty);
  const relatedLinks = getRelatedLinksForSpecialty(doctor.specialty);
  const profilePath = `/branches/${branch.slug}/doctors/${doctorSlug}`;
  const profileUrl = canonicalUrl(profilePath);
  const branchClinicId = `${canonicalUrl(`/branches/${branch.slug}`)}#clinic`;
  const doctorEntityId = `${profileUrl}#doctor`;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": doctorEntityId,
    name: doctor.name,
    url: profileUrl,
    jobTitle: doctor.specialty,
    description: `${doctor.name} is a visiting ${roleLabel} consulting at ${branch.name} (${branch.address}), affiliated with ${doctor.hospital}.`,
    workLocation: {
      "@id": branchClinicId,
    },
    affiliation: {
      "@type": /hospital|\bDGH\b/i.test(doctor.hospital) ? "Hospital" : "Organization",
      name: doctor.hospital,
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: branch.name, path: `/branches/${branch.slug}` },
          { name: doctor.name, path: profilePath },
        ]}
        mainEntityId={doctorEntityId}
      />
      <JsonLd data={personJsonLd} />

      {/* Hero Header */}
      <section className="relative pt-12 pb-14 bg-gradient-to-br from-primary via-primary to-[#0d3055] text-white overflow-hidden">
        <div className="absolute inset-0 medical-pattern opacity-25" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href={`/branches/${branch.slug}#visiting-specialists`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-6 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to {branch.shortName} Visiting Specialists</span>
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center shrink-0 shadow-xl bg-gradient-to-br from-accent to-accent-2 text-white">
              <Stethoscope size={44} />
            </div>

            <div className="flex-1 min-w-0">
              <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider bg-accent-soft text-accent">
                {doctor.specialty}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-2">
                {doctor.name}
              </h1>
              <p className="mt-3 text-base text-white/85 max-w-2xl leading-relaxed">
                Visiting {roleLabel} consulting at {branch.name}
                {branch.slug === "hanwella"
                  ? " (Gomez Channel & Medical Center Hanwella)"
                  : ""}
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 bg-surface/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Content Area (2 cols) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Professional Details Card */}
              <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2.5 mb-5 pb-4 border-b border-border">
                  <Hospital className="text-accent shrink-0" size={24} />
                  <span>Specialist &amp; Affiliation Details</span>
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Specialty
                    </h3>
                    <p className="text-base font-semibold text-primary">{doctor.specialty}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Affiliated Hospital
                    </h3>
                    <div className="flex items-start gap-2.5 text-sm text-foreground">
                      <Building size={16} className="text-muted shrink-0 mt-0.5" />
                      <span>{doctor.hospital}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation Location & Schedule Card */}
              <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-primary flex items-center gap-2.5 mb-5 pb-4 border-b border-border">
                  <Calendar className="text-accent shrink-0" size={22} />
                  <span>{branch.shortName} Channeling Information</span>
                </h2>

                <div className="bg-surface border border-border rounded-2xl p-4">
                  <p className="text-sm text-foreground font-medium">
                    Please contact {branch.name} directly to confirm visiting consultation dates,
                    clinic times, and appointment availability for {doctor.name}.
                  </p>
                  <p className="text-xs text-muted mt-1.5">
                    This specialist visits our {branch.shortName} Medical Center rather than the
                    Avissawella main hospital directory.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-border flex items-start gap-3 text-xs text-muted">
                  <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-primary">Consultation Location: </span>
                    {branch.name}, {branch.address}
                  </div>
                </div>
              </div>

              {/* Specialty Clinical Scope */}
              {specialtyInfo && (
                <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
                  <h2 className="text-xl font-bold text-primary flex items-center gap-2.5 mb-4 pb-4 border-b border-border">
                    <Info className="text-accent shrink-0" size={22} />
                    <span>About {specialtyInfo.name} Consultations</span>
                  </h2>
                  <div className="space-y-3 text-sm text-muted leading-relaxed">
                    <p>{specialtyInfo.englishDescription}</p>
                    <p className="font-sinhala text-foreground/80 bg-surface rounded-2xl p-4 border border-border">
                      {specialtyInfo.sinhalaDescription}
                    </p>
                  </div>
                </div>
              )}

              {/* Branch Services & Related Links */}
              <div className="bg-white border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-primary mb-3">
                  Branch Services &amp; Hospital Links
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {branch.name} provides specialist channeling alongside outpatient care,
                  laboratory testing, pharmacy, ECG, X-ray, and ultrasound scanning services in{" "}
                  {branch.shortName}.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Link
                    href={`/branches/${branch.slug}#visiting-specialists`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
                  >
                    All {branch.shortName} Visiting Specialists &rarr;
                  </Link>
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
                  >
                    {branch.name} Overview &rarr;
                  </Link>
                  {relatedLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
                    >
                      {item.label} &rarr;
                    </Link>
                  ))}
                  <Link
                    href="/doctors"
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-surface hover:bg-accent-soft text-primary hover:text-accent border border-border transition-colors font-medium"
                  >
                    Avissawella Main Hospital Doctors &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Branch-Specific Appointment Contacts */}
            <div className="space-y-6">
              <div className="bg-white border border-border rounded-3xl p-6 shadow-sm sticky top-24">
                <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center mb-4">
                  <Phone size={24} />
                </div>
                <h2 className="text-xl font-bold text-primary mb-1">
                  Book at {branch.shortName}
                </h2>
                <p className="text-xs text-muted mb-6 leading-relaxed">
                  Call {branch.name} directly to check visiting dates and reserve an appointment
                  with {doctor.name}.
                </p>

                <div className="space-y-3">
                  {branch.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="w-full flex items-center justify-center gap-2 bg-surface hover:bg-accent-soft border border-border hover:border-accent text-primary font-semibold py-3 px-5 rounded-2xl transition-all text-sm"
                    >
                      <Phone size={16} className="text-accent" />
                      <span>Call {phone}</span>
                    </a>
                  ))}

                  <Link
                    href={`/branches/${branch.slug}`}
                    className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-5 rounded-2xl shadow-sm transition-all text-sm"
                  >
                    <MapPin size={16} />
                    <span>{branch.shortName} Branch Details</span>
                  </Link>
                </div>

                <div className="mt-6 pt-5 border-t border-border space-y-2 text-xs text-muted">
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-accent shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
