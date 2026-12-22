export type Doctor = {
  name: string;
  specialty: string;
  hospital: string;
  image?: string;
  gender?: "male" | "female";
  clinicDays: string;
  credentials?: string[];
};

export const SPECIALTY_DISPLAY_NAMES: Record<string, string> = {
  Pediatrician: "Paediatrician",
  Pulmonologist: "Chest Physician",
  "General Surgeon": "Surgeon",
  "VOG Specialist": "VOG",
  "Orthopedic Surgeon": "Orthopaedic",
};

export const SPECIALTY_ALIASES: Record<string, string> = {
  paediatrician: "Pediatrician",
  pediatrician: "Pediatrician",
  paediatrics: "Pediatrician",
  pediatrics: "Pediatrician",
  child: "Pediatrician",
  "child specialist": "Pediatrician",
  "chest physician": "Pulmonologist",
  pulmonologist: "Pulmonologist",
  pulmonology: "Pulmonologist",
  "chest doctor": "Pulmonologist",
  "chest specialist": "Pulmonologist",
  respiratory: "Pulmonologist",
  lung: "Pulmonologist",
  surgeon: "General Surgeon",
  "general surgeon": "General Surgeon",
  surgery: "General Surgeon",
  vog: "VOG Specialist",
  "vog specialist": "VOG Specialist",
  gynecologist: "VOG Specialist",
  gynaecologist: "VOG Specialist",
  gynecology: "VOG Specialist",
  gynaecology: "VOG Specialist",
  obstetrician: "VOG Specialist",
  obstetrics: "VOG Specialist",
  "obstetrician and gynaecologist": "VOG Specialist",
  "obs & gyn": "VOG Specialist",
  "obs gyn": "VOG Specialist",
  obgyn: "VOG Specialist",
  orthopaedic: "Orthopedic Surgeon",
  "orthopaedic surgeon": "Orthopedic Surgeon",
  orthopedic: "Orthopedic Surgeon",
  "orthopedic surgeon": "Orthopedic Surgeon",
  orthopaedics: "Orthopedic Surgeon",
  orthopedics: "Orthopedic Surgeon",
  bone: "Orthopedic Surgeon",
  dermatologist: "Dermatologist",
  dermatology: "Dermatologist",
  skin: "Dermatologist",
  "skin specialist": "Dermatologist",
  cardiologist: "Cardiologist",
  cardiology: "Cardiologist",
  heart: "Cardiologist",
  "heart specialist": "Cardiologist",
  cardiac: "Cardiologist",
  ent: "ENT Specialist",
  "ent specialist": "ENT Specialist",
  "ent surgeon": "ENT Specialist",
  "ear nose throat": "ENT Specialist",
  otolaryngologist: "ENT Specialist",
  otolaryngology: "ENT Specialist",
  ophthalmologist: "Ophthalmologist",
  ophthalmology: "Ophthalmologist",
  eye: "Ophthalmologist",
  "eye surgeon": "Ophthalmologist",
  "eye specialist": "Ophthalmologist",
  orthodontist: "Orthodontist",
  orthodontics: "Orthodontist",
  dental: "Orthodontist",
  dentist: "Orthodontist",
  "facio maxillary": "Facio-maxillary Surgeon",
  "facio maxillary surgeon": "Facio-maxillary Surgeon",
  maxillofacial: "Facio-maxillary Surgeon",
  "oral surgeon": "Facio-maxillary Surgeon",
  psychiatrist: "Psychiatrist",
  psychiatry: "Psychiatrist",
  "mental health": "Psychiatrist",
  neurologist: "Neurologist",
  neurology: "Neurologist",
  nerve: "Neurologist",
  neurosurgeon: "Neurosurgeon",
  neurosurgery: "Neurosurgeon",
  "brain surgeon": "Neurosurgeon",
  nephrologist: "Nephrologist",
  nephrology: "Nephrologist",
  kidney: "Nephrologist",
  "kidney specialist": "Nephrologist",
  oncologist: "Oncologist",
  oncology: "Oncologist",
  cancer: "Oncologist",
  "cancer specialist": "Oncologist",
  rheumatologist: "Rheumatologist",
  rheumatology: "Rheumatologist",
  arthritis: "Rheumatologist",
  radiologist: "Radiologist (USS)",
  radiology: "Radiologist (USS)",
  ultrasound: "Radiologist (USS)",
  uss: "Radiologist (USS)",
  scan: "Radiologist (USS)",
  urologist: "Urological Surgeon",
  "urological surgeon": "Urological Surgeon",
  urology: "Urological Surgeon",
  venereologist: "Venereologist",
  venereology: "Venereologist",
  std: "Venereologist",
  "consultant physician": "Consultant Physician",
  physician: "Consultant Physician",
  vp: "Consultant Physician",
  "visiting physician": "Consultant Physician",
  "internal medicine": "Consultant Physician",
  "family doctor": "Family Doctor",
  "family physician": "Family Doctor",
  gp: "Family Doctor",
  "general practitioner": "Family Doctor",
  opd: "Family Doctor",
};

export function getSpecialtyDisplayName(specialty: string): string {
  return SPECIALTY_DISPLAY_NAMES[specialty] || specialty;
}

export function resolveCanonicalSpecialty(value: string): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  const normalized = trimmed.toLowerCase().replace(/-/g, " ");
  if (SPECIALTY_ALIASES[normalized]) {
    return SPECIALTY_ALIASES[normalized];
  }
  for (const [key, display] of Object.entries(SPECIALTY_DISPLAY_NAMES)) {
    if (key.toLowerCase() === normalized || display.toLowerCase() === normalized) {
      return key;
    }
  }
  return null;
}

export const doctors: Doctor[] = [
  {
    name: "Dr. Sandamali Weerasinghe",
    specialty: "Family Doctor",
    hospital: "Gomez Private Hospital",
    gender: "female",
    clinicDays: "Tuesday, Friday",
    credentials: ["MBBS DFM MCGP", "Reg.24488", "MBA (Hospital & Health Services)"],
  },

  // --- Avissawella Base Hospital Specialists (from consultant list) ---
  {
    name: "Dr. Jagath Dalpadadu",
    specialty: "Consultant Physician",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Daily",
  },
  {
    name: "Dr. Prasanna Liyanage",
    specialty: "Pediatrician",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday",
  },
  {
    name: "Dr. Chinthaka Rajapaksha",
    specialty: "Pediatrician",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday, Sunday",
  },
  {
    name: "Dr. Pradeep Gunasekara",
    specialty: "Consultant Physician",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday",
  },
  {
    name: "Dr. A.W.P. Manjula",
    specialty: "General Surgeon",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday, Sunday",
  },
  {
    name: "Dr. Shakthiraj",
    specialty: "Cardiologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Please contact the hospital to confirm",
  },
  {
    name: "Dr. Dhanushka Karunarathne",
    specialty: "Rheumatologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays",
  },
  {
    name: "Dr. V.G. Abeywickrama",
    specialty: "Dermatologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Please contact the hospital to confirm",
  },
  {
    name: "Dr. Aruna Rajapaksha",
    specialty: "Radiologist (USS)",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday, Sunday",
  },
  {
    name: "Dr. Jagath Kosgahakumbura",
    specialty: "Radiologist (USS)",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday, Sunday",
  },
  {
    name: "Dr. Pradeepika Hettiarachchi",
    specialty: "Psychiatrist",
    hospital: "Avissawella Base Hospital",
    gender: "female",
    clinicDays: "Monday, Tuesday, Wednesday, Thursday",
  },
  {
    name: "Dr. Buddhini Karunarathna",
    specialty: "Oncologist",
    hospital: "Avissawella Base Hospital",
    gender: "female",
    clinicDays: "Weekdays",
  },
  {
    name: "Dr. Thusitha Gunasekara",
    specialty: "Ophthalmologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Sunday",
  },
  {
    name: "Dr. Thimali Kiriella",
    specialty: "ENT Specialist",
    hospital: "Avissawella Base Hospital",
    gender: "female",
    clinicDays: "Please contact the hospital to confirm",
  },
  {
    name: "Dr. Kanishka Samarasinghe",
    specialty: "Orthodontist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Please contact the hospital to confirm",
  },
  {
    name: "Dr. Sampath Marasinghe",
    specialty: "Orthopedic Surgeon",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday",
  },
  {
    name: "Dr. Harsha Jayasundara",
    specialty: "Facio-maxillary Surgeon",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays",
  },
  {
    name: "Dr. Madushankha Rathnayake",
    specialty: "Pulmonologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Thursdays, Fridays",
  },
  {
    name: "Dr. Tharaka S. Nanayakkara",
    specialty: "VOG Specialist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Monday, Wednesday",
  },
  {
    name: "Dr. Sajith Bandara",
    specialty: "VOG Specialist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays, Saturday, Sunday",
  },
  {
    name: "Dr. Priyantha Weerasinghe",
    specialty: "Venereologist",
    hospital: "Avissawella Base Hospital",
    clinicDays: "Weekdays",
  },

  // --- Visiting Specialists (Other Hospitals) ---
  {
    name: "Dr. Sampath Withanawasam",
    specialty: "Cardiologist",
    hospital: "National Hospital - Colombo",
    clinicDays: "Wednesday, Saturday",
  },
  {
    name: "Dr. Srilal Liyanarachchi",
    specialty: "Cardiologist",
    hospital: "Teaching Hospital - Ratnapura",
    clinicDays: "Saturday",
  },
  {
    name: "Dr. Lilani P. Weerasekara",
    specialty: "Rheumatologist",
    hospital: "National Hospital - Colombo",
    gender: "female",
    clinicDays: "Sunday",
  },
  {
    name: "Dr. Sanjaya Heiyanthuduwa",
    specialty: "Nephrologist",
    hospital: "Military Hospital - Colombo",
    clinicDays: "Tuesday",
  },
  {
    name: "Dr. Jalitha Thinna Arachchi",
    specialty: "Nephrologist",
    hospital: "Base Hospital - Gampaha",
    clinicDays: "Saturday",
  },
  {
    name: "Dr. Surath Munasinghe",
    specialty: "Neurosurgeon",
    hospital: "National Hospital - Colombo",
    clinicDays: "Thursday",
  },
  {
    name: "Dr. T. Thivakaran",
    specialty: "Neurologist",
    hospital: "National Hospital - Colombo",
    clinicDays: "Thursday",
  },
  {
    name: "Dr. Rukshani Rupasingha",
    specialty: "Neurologist",
    hospital: "National Hospital - Colombo",
    gender: "female",
    clinicDays: "Saturday",
  },
  {
    name: "Dr. Dasun Mathugamage",
    specialty: "Ophthalmologist",
    hospital: "National Eye Hospital - Colombo",
    clinicDays: "Thursday",
  },
  {
    name: "Dr. Hilary Fernando",
    specialty: "Urological Surgeon",
    hospital: "Teaching Hospital - Ratnapura",
    clinicDays: "Wednesday, Saturday",
  },
];

export const specialties = Array.from(new Set(doctors.map((d) => d.specialty))).sort((a, b) =>
  getSpecialtyDisplayName(a).localeCompare(getSpecialtyDisplayName(b))
);

export function normalizeSearch(value: string): string {
  if (!value) return "";
  const cleaned = value
    .toLowerCase()
    .replace(/[.,\-_/&()]/g, " ")
    .replace(/\bawissawella\b/g, "avissawella")
    .replace(/\brashanthie\b/g, "rashanthi")
    .replace(/\bliayanarchchi\b/g, "liyanarachchi")
    .replace(/\bperaadeniy[a]?\b/g, "peradeniya")
    .replace(/\bkaluthara\b/g, "kalutara")
    .replace(/\s+/g, " ")
    .trim();

  const words = cleaned.split(" ");
  const result: string[] = [];
  let currentInitials = "";

  for (const word of words) {
    if (word.length === 1 && /[a-z0-9]/i.test(word)) {
      currentInitials += word;
    } else {
      if (currentInitials) {
        result.push(currentInitials);
        currentInitials = "";
      }
      result.push(word);
    }
  }
  if (currentInitials) {
    result.push(currentInitials);
  }

  return result.join(" ");
}

function getSpecialtyAliasTerms(specialty: string): string[] {
  const canonicalLower = specialty.toLowerCase();
  const terms: string[] = [];
  for (const [alias, canonical] of Object.entries(SPECIALTY_ALIASES)) {
    if (canonical.toLowerCase() === canonicalLower) {
      terms.push(alias);
    }
  }
  return terms;
}

export function matchesDoctorSearch(doctor: Doctor, query: string): boolean {
  const q = normalizeSearch(query);
  if (!q) return true;

  const docName = normalizeSearch(doctor.name);
  const docNameNoDr = docName.replace(/^dr\s+/, "");
  const qNoDr = q.replace(/^dr\s+/, "");

  // 1. Direct name substring matching
  if (docName.includes(q) || docNameNoDr.includes(qNoDr)) {
    return true;
  }

  // 2. Token-based matching (e.g. initials or first/last name out of order or partial)
  const qWords = qNoDr.split(" ").filter(Boolean);
  const nameWords = docNameNoDr.split(" ").filter(Boolean);
  if (
    qWords.length > 0 &&
    qWords.every((qw) => nameWords.some((nw) => nw.startsWith(qw) || nw.includes(qw)))
  ) {
    return true;
  }

  // 3. Specialty matching (canonical, display, aliases)
  const docSpec = doctor.specialty;
  const docDisplaySpec = getSpecialtyDisplayName(docSpec);
  const normSpec = normalizeSearch(docSpec);
  const normDisplaySpec = normalizeSearch(docDisplaySpec);

  if (normSpec.includes(q) || normDisplaySpec.includes(q)) {
    return true;
  }

  const aliasTerms = getSpecialtyAliasTerms(docSpec);
  for (const alias of aliasTerms) {
    if ((q.length >= 2 && alias.includes(q)) || q.includes(alias)) {
      return true;
    }
  }

  // 4. Hospital matching
  const docHosp = normalizeSearch(doctor.hospital);
  if (docHosp.includes(q)) {
    return true;
  }

  // 5. Combined multi-token intent matching (e.g. "Dr. Shakthiraj Cardiologist", "Thimali Avissawella")
  if (qWords.length > 1) {
    const identityTokens = [
      ...nameWords,
      ...normSpec.split(" "),
      ...normDisplaySpec.split(" "),
      ...aliasTerms.flatMap((alias) => alias.split(" ")),
    ].filter(Boolean);
    const hasIdentityOrSpecialtyToken = qWords.some((qw) =>
      identityTokens.some(
        (tok) => tok === qw || (qw.length >= 3 && (tok.startsWith(qw) || tok.includes(qw)))
      )
    );
    if (hasIdentityOrSpecialtyToken) {
      const combinedTokens = [
        ...identityTokens,
        ...docHosp.split(" "),
        "gomez",
        "avissawella",
      ].filter(Boolean);
      if (
        qWords.every((qw) =>
          combinedTokens.some(
            (tok) => tok === qw || (qw.length >= 3 && (tok.startsWith(qw) || tok.includes(qw)))
          )
        )
      ) {
        return true;
      }
    }
  }

  return false;
}

export type DoctorSuggestionOptions = {
  specialty?: string | string[];
  maxResults?: number;
};

export function getDoctorSuggestions(
  query: string,
  optionsOrMaxResults?: number | DoctorSuggestionOptions
): Doctor[] {
  const options =
    typeof optionsOrMaxResults === "number"
      ? { maxResults: optionsOrMaxResults }
      : optionsOrMaxResults || {};
  const maxResults = options.maxResults ?? 8;
  const specialtyFilter = options.specialty;

  const q = normalizeSearch(query);
  if (!q) return [];

  const qNoDr = q.replace(/^dr\s+/, "");
  const qWords = qNoDr.split(" ").filter(Boolean);

  let pool = doctors;
  if (specialtyFilter) {
    const filterArray = Array.isArray(specialtyFilter)
      ? specialtyFilter
      : [specialtyFilter];

    const allowed = new Set<string>();
    for (const item of filterArray) {
      const trimmed = item.trim();
      if (!trimmed) continue;
      allowed.add(trimmed.toLowerCase());
      const canonical = resolveCanonicalSpecialty(trimmed);
      if (canonical) {
        allowed.add(canonical.toLowerCase());
      }
    }

    if (allowed.size > 0) {
      pool = pool.filter((d) => {
        const specLower = d.specialty.toLowerCase();
        const displayLower = getSpecialtyDisplayName(d.specialty).toLowerCase();
        return allowed.has(specLower) || allowed.has(displayLower);
      });
    }
  }

  const matches = pool
    .map((doctor) => {
      const name = normalizeSearch(doctor.name);
      const nameNoDr = name.replace(/^dr\s+/, "");
      const nameWords = nameNoDr.split(" ").filter(Boolean);

      let score = -1;

      // Highest: name exact or starts with query
      if (name === q || nameNoDr === qNoDr) {
        score = 100;
      } else if (name.startsWith(q) || nameNoDr.startsWith(qNoDr)) {
        score = 80;
      } else if (nameWords.some((w) => w.startsWith(qNoDr))) {
        score = 60;
      } else if (name.includes(q) || nameNoDr.includes(qNoDr)) {
        score = 50;
      } else if (
        qWords.length > 0 &&
        qWords.every((qw) => nameWords.some((nw) => nw.startsWith(qw) || nw.includes(qw)))
      ) {
        score = 45;
      } else {
        // Specialty match
        const docSpec = doctor.specialty;
        const docDisplaySpec = getSpecialtyDisplayName(docSpec);
        const normSpec = normalizeSearch(docSpec);
        const normDisplaySpec = normalizeSearch(docDisplaySpec);

        if (normDisplaySpec === q || normSpec === q) {
          score = 40;
        } else if (normDisplaySpec.startsWith(q) || normSpec.startsWith(q)) {
          score = 35;
        } else if (normDisplaySpec.includes(q) || normSpec.includes(q)) {
          score = 30;
        } else {
          const aliasTerms = getSpecialtyAliasTerms(docSpec);
          for (const alias of aliasTerms) {
            if (alias === q || alias.startsWith(q)) {
              score = 30;
              break;
            } else if ((q.length >= 2 && alias.includes(q)) || q.includes(alias)) {
              score = 25;
              break;
            }
          }
        }

        // Hospital match
        if (score === -1) {
          const docHosp = normalizeSearch(doctor.hospital);
          if (docHosp.includes(q)) {
            score = 10;
          }
        }

        // Combined multi-token intent match
        if (score === -1 && qWords.length > 1) {
          const docHosp = normalizeSearch(doctor.hospital);
          const aliasTerms = getSpecialtyAliasTerms(docSpec);
          const identityTokens = [
            ...nameWords,
            ...normSpec.split(" "),
            ...normDisplaySpec.split(" "),
            ...aliasTerms.flatMap((alias) => alias.split(" ")),
          ].filter(Boolean);
          const hasIdentityOrSpecialtyToken = qWords.some((qw) =>
            identityTokens.some(
              (tok) => tok === qw || (qw.length >= 3 && (tok.startsWith(qw) || tok.includes(qw)))
            )
          );
          if (hasIdentityOrSpecialtyToken) {
            const combinedTokens = [
              ...identityTokens,
              ...docHosp.split(" "),
              "gomez",
              "avissawella",
            ].filter(Boolean);
            if (
              qWords.every((qw) =>
                combinedTokens.some(
                  (tok) => tok === qw || (qw.length >= 3 && (tok.startsWith(qw) || tok.includes(qw)))
                )
              )
            ) {
              score = 15;
            }
          }
        }
      }

      return { doctor, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return matches.slice(0, maxResults).map((item) => item.doctor);
}

export function getDoctorSlug(doctorOrName: Doctor | string): string {
  const name = typeof doctorOrName === "string" ? doctorOrName : doctorOrName.name;
  return name
    .replace(/^Dr\.\s*|^Dr\s+/i, "")
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function getDoctorBySlug(slug: string): Doctor | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase();
  return doctors.find((d) => getDoctorSlug(d) === normalized);
}

export function isConfirmedHospital(hospital?: string): boolean {
  if (!hospital) return false;
  const lower = hospital.toLowerCase();
  return !lower.includes("please contact");
}

export function isConfirmedSchedule(clinicDays?: string): boolean {
  if (!clinicDays) return false;
  const lower = clinicDays.toLowerCase();
  return !lower.includes("please contact");
}
