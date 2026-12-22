import { branches, type Branch, type BranchDoctor } from "@/data/branches";
import {
  doctors,
  getDoctorSlug,
  getSpecialtyDisplayName,
  isConfirmedHospital,
  type Doctor,
} from "@/data/doctors";
import { getSpecialtyInfo, type SpecialtyInfo } from "@/data/specialties";

const SPECIALTY_SENTENCE_LABELS: Record<string, string> = {
  "Family Doctor": "Family Doctor",
  "Consultant Physician": "Consultant Physician",
  "VP (Physician)": "Consultant Visiting Physician",
  Pediatrician: "Paediatrician",
  Paediatrician: "Paediatrician",
  "General Surgeon": "General Surgeon",
  Surgeon: "General Surgeon",
  Cardiologist: "Cardiologist",
  Rheumatologist: "Rheumatologist",
  Dermatologist: "Dermatologist",
  "Radiologist (USS)": "Radiologist (Ultrasound Scanning)",
  Radiologist: "Radiologist",
  Psychiatrist: "Psychiatrist",
  Oncologist: "Oncologist",
  Ophthalmologist: "Ophthalmologist",
  "Eye Surgeon": "Eye Surgeon (Ophthalmologist)",
  "ENT Specialist": "ENT Specialist",
  Orthodontist: "Orthodontist",
  "Orthopedic Surgeon": "Orthopaedic Surgeon",
  "Orthopaedic Surgeon": "Orthopaedic Surgeon",
  "Facio-maxillary Surgeon": "Facio-maxillary Surgeon",
  Pulmonologist: "Chest Physician (Pulmonologist)",
  "Chest Physician": "Chest Physician",
  "VOG Specialist": "Consultant Obstetrician and Gynaecologist (VOG)",
  "VOG (Obs & Gyn)": "Consultant Obstetrician and Gynaecologist (VOG)",
  "Obstetrician and Gynaecologist": "Obstetrician and Gynaecologist",
  Venereologist: "Venereologist",
  Nephrologist: "Nephrologist",
  Neurosurgeon: "Neurosurgeon",
  Neurologist: "Neurologist",
  "Urological Surgeon": "Urological Surgeon",
  Endocrinologist: "Endocrinologist",
};

const SPECIALTY_PLURAL_LABELS: Record<string, string> = {
  "Family Doctor": "Family Doctors",
  "Consultant Physician": "Consultant Physicians",
  Pediatrician: "Paediatricians",
  "General Surgeon": "General Surgeons",
  Cardiologist: "Cardiologists",
  Rheumatologist: "Rheumatologists",
  Dermatologist: "Dermatologists",
  "Radiologist (USS)": "Radiologists (USS)",
  Psychiatrist: "Psychiatrists",
  Oncologist: "Oncologists",
  Ophthalmologist: "Ophthalmologists",
  "ENT Specialist": "ENT Specialists",
  Orthodontist: "Orthodontists",
  "Orthopedic Surgeon": "Orthopaedic Surgeons",
  "Facio-maxillary Surgeon": "Facio-maxillary Surgeons",
  Pulmonologist: "Chest Physicians",
  "VOG Specialist": "VOG Specialists",
  Venereologist: "Venereologists",
  Nephrologist: "Nephrologists",
  Neurosurgeon: "Neurosurgeons",
  Neurologist: "Neurologists",
  "Urological Surgeon": "Urological Surgeons",
};

const SPECIALTY_INFO_KEY_MAP: Record<string, string> = {
  "Family Doctor": "Family Doctor (OPD)",
  "Obstetrician and Gynaecologist": "VOG Specialist",
  "VOG (Obs & Gyn)": "VOG Specialist",
  "VP (Physician)": "Consultant Physician",
  Surgeon: "General Surgeon",
  "Eye Surgeon": "Ophthalmologist",
  Radiologist: "Radiologist (USS)",
  "Orthopaedic Surgeon": "Orthopedic Surgeon",
  "Chest Physician": "Pulmonologist",
};

export type RelatedResourceLink = {
  label: string;
  href: string;
};

/** Natural, grammatically accurate role phrase for titles, descriptions, and body prose. */
export function formatDoctorRole(specialty: string): string {
  return SPECIALTY_SENTENCE_LABELS[specialty] || getSpecialtyDisplayName(specialty);
}

/** Plural label for directory filter links without awkward double words. */
export function getPluralSpecialtyLabel(specialty: string): string {
  return SPECIALTY_PLURAL_LABELS[specialty] || `${getSpecialtyDisplayName(specialty)}s`;
}

/** Resolve bilingual specialty overview from verified specialty descriptions. */
export function getSpecialtyInfoForDoctor(specialty: string): SpecialtyInfo | null {
  const mappedKey = SPECIALTY_INFO_KEY_MAP[specialty] || specialty;
  return getSpecialtyInfo(mappedKey);
}

/** Contextual links connecting a doctor specialty to verified hospital services and packages. */
export function getRelatedLinksForSpecialty(specialty: string): RelatedResourceLink[] {
  const key = SPECIALTY_INFO_KEY_MAP[specialty] || specialty;
  const links: RelatedResourceLink[] = [];

  if (key === "Cardiologist") {
    links.push(
      { label: "ECG & Echocardiography Imaging", href: "/services#diagnostic-imaging" },
      { label: "Package F – Cardiac Basic", href: "/health-packages/f" },
      { label: "Package G – Cardiac Advance", href: "/health-packages/g" },
    );
  } else if (key === "VOG Specialist") {
    links.push(
      { label: "Maternity Care", href: "/services#maternity-care" },
      { label: "Fertility Treatment", href: "/services#fertility-services" },
      { label: "Package D – Elder Premium (Female)", href: "/health-packages/d" },
    );
  } else if (key === "Consultant Physician" || key === "Endocrinologist") {
    links.push(
      { label: "24 Hours Services (OPD)", href: "/services#opd-services" },
      { label: "Package H – Diabetic Basic", href: "/health-packages/h" },
      { label: "Package A – General Health Checkup", href: "/health-packages/a" },
    );
  } else if (key === "Family Doctor (OPD)" || key === "Family Doctor") {
    links.push(
      { label: "24 Hours Services (OPD)", href: "/services#opd-services" },
      { label: "Package A – General Health Checkup", href: "/health-packages/a" },
      { label: "Package B – Smart Health Check", href: "/health-packages/b" },
    );
  } else if (key === "Ophthalmologist") {
    links.push(
      { label: "Specialist Channeling", href: "/services#specialist-services" },
      { label: "Package H – Diabetic Basic", href: "/health-packages/h" },
      { label: "Package C – Elder Basic", href: "/health-packages/c" },
    );
  } else if (key === "General Surgeon" || key === "Orthopedic Surgeon" || key === "Urological Surgeon" || key === "Neurosurgeon" || key === "Facio-maxillary Surgeon") {
    links.push(
      { label: "Operation Theatre", href: "/services#operation-theatre" },
      { label: "Inpatient Care", href: "/services#inpatient-care" },
      { label: "Diagnostic Imaging", href: "/services#diagnostic-imaging" },
    );
  } else if (key === "Radiologist (USS)") {
    links.push(
      { label: "Diagnostic Services & Imaging", href: "/services#diagnostic-imaging" },
      { label: "Laboratory Services", href: "/services#laboratory-services" },
      { label: "Package A – General Health Checkup", href: "/health-packages/a" },
    );
  } else if (key === "Pulmonologist") {
    links.push(
      { label: "Diagnostic Imaging (X-Ray)", href: "/services#diagnostic-imaging" },
      { label: "Laboratory Services", href: "/services#laboratory-services" },
      { label: "OPD & Emergency Care", href: "/services#hdu-emergency" },
    );
  } else {
    links.push(
      { label: "Specialist Services", href: "/services#specialist-services" },
      { label: "Laboratory Services", href: "/services#laboratory-services" },
      { label: "Health Checkup Packages", href: "/health-packages" },
    );
  }

  return links;
}

/** Find verified peer doctors in the same specialty for cross-linking. */
export function getPeerDoctors(currentDoctor: Doctor, limit = 4): Doctor[] {
  return doctors
    .filter((d) => d.specialty === currentDoctor.specialty && d.name !== currentDoctor.name)
    .slice(0, limit);
}

/** Gate preventing future incomplete/placeholder doctor records from generating thin indexable profiles. */
export function isIndexableMainDoctor(doctor: Doctor): boolean {
  const name = doctor.name?.trim();
  const specialty = doctor.specialty?.trim();
  if (!name || !specialty) return false;
  if (!getDoctorSlug(doctor)) return false;
  if (!isConfirmedHospital(doctor.hospital)) return false;
  return true;
}

function normalizeExactDoctorName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const mainDoctorNameSet = new Set(doctors.map((d) => normalizeExactDoctorName(d.name)));

/** Check whether a branch hospital string represents an actual institution rather than a bare town name or dash. */
export function isConfirmedBranchInstitution(hospital?: string): boolean {
  if (!hospital) return false;
  const trimmed = hospital.trim();
  if (!trimmed || /^[-\u2013\u2014]+$/.test(trimmed) || /[\u0080-\u00ff]/.test(trimmed)) {
    return false;
  }
  const lower = trimmed.toLowerCase();
  if (lower.includes("please contact")) return false;
  return /\b(hospital|dgh|medical|clinic|institute|center|centre)\b/i.test(trimmed);
}

/**
 * Determine whether a branch visiting specialist qualifies for an indexable branch profile page.
 * Avoids thin pages (bare city names, unverified placeholders) and prevents duplicate profiles
 * when the same doctor name already has an authoritative main-hospital profile.
 */
export function isEligibleBranchDoctorProfile(branch: Branch, doctor: BranchDoctor): boolean {
  if (!branch?.slug || !doctor.name?.trim() || !doctor.specialty?.trim()) return false;
  if (!getDoctorSlug(doctor.name)) return false;
  if (mainDoctorNameSet.has(normalizeExactDoctorName(doctor.name))) return false;
  if (!isConfirmedBranchInstitution(doctor.hospital)) return false;
  if (!getSpecialtyInfoForDoctor(doctor.specialty)) return false;
  return true;
}

export function getEligibleBranchDoctors(branch: Branch): BranchDoctor[] {
  return branch.doctors.filter((doctor) => isEligibleBranchDoctorProfile(branch, doctor));
}

export function getEligibleBranchDoctorBySlug(
  branchSlug: string,
  doctorSlug: string
): { branch: Branch; doctor: BranchDoctor } | undefined {
  const branch = branches.find((b) => b.slug === branchSlug);
  if (!branch) return undefined;
  const normalizedSlug = doctorSlug.trim().toLowerCase();
  const doctor = getEligibleBranchDoctors(branch).find(
    (d) => getDoctorSlug(d.name) === normalizedSlug
  );
  if (!doctor) return undefined;
  return { branch, doctor };
}

export type DoctorValidationIssue = {
  scope: "main" | "branch";
  doctor: string;
  issue: string;
};

/** Build/test-time integrity validation for current and future doctor records. */
export function validateDoctorSeoData(): {
  valid: boolean;
  issues: DoctorValidationIssue[];
  indexableMainCount: number;
  indexableBranchCount: number;
} {
  const issues: DoctorValidationIssue[] = [];
  const mainSlugs = new Set<string>();
  const mainNames = new Set<string>();
  let indexableMainCount = 0;

  for (const doctor of doctors) {
    const slug = getDoctorSlug(doctor);
    const normName = normalizeExactDoctorName(doctor.name);

    if (!doctor.name?.trim()) {
      issues.push({ scope: "main", doctor: "(unnamed)", issue: "Missing doctor name" });
    }
    if (!doctor.specialty?.trim()) {
      issues.push({ scope: "main", doctor: doctor.name, issue: "Missing specialty" });
    }
    if (!slug) {
      issues.push({ scope: "main", doctor: doctor.name, issue: "Unable to generate valid slug" });
    } else if (mainSlugs.has(slug)) {
      issues.push({ scope: "main", doctor: doctor.name, issue: `Duplicate slug: ${slug}` });
    } else {
      mainSlugs.add(slug);
    }

    if (mainNames.has(normName)) {
      issues.push({ scope: "main", doctor: doctor.name, issue: "Duplicate doctor identity" });
    } else {
      mainNames.add(normName);
    }

    if (!isIndexableMainDoctor(doctor)) {
      issues.push({ scope: "main", doctor: doctor.name, issue: "Fails indexable profile threshold" });
    } else {
      indexableMainCount++;
    }
  }

  let indexableBranchCount = 0;
  for (const branch of branches) {
    if (!branch.slug || !branch.phones?.length) {
      issues.push({ scope: "branch", doctor: branch.name || "(branch)", issue: "Invalid branch association or missing contact phone" });
    }
    const branchNames = new Set<string>();
    const branchSlugs = new Set<string>();
    for (const doctor of branch.doctors) {
      const normName = normalizeExactDoctorName(doctor.name);
      if (branchNames.has(normName)) {
        issues.push({ scope: "branch", doctor: doctor.name, issue: `Duplicate doctor in ${branch.slug}` });
      } else {
        branchNames.add(normName);
      }

      if (isEligibleBranchDoctorProfile(branch, doctor)) {
        const slug = getDoctorSlug(doctor.name);
        if (branchSlugs.has(slug)) {
          issues.push({ scope: "branch", doctor: doctor.name, issue: `Duplicate branch doctor slug: ${slug}` });
        } else {
          branchSlugs.add(slug);
        }
        indexableBranchCount++;
      }
    }
  }

  return {
    valid: issues.length === 0,
    issues,
    indexableMainCount,
    indexableBranchCount,
  };
}
