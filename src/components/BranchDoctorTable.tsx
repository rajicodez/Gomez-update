"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { BranchDoctor } from "@/data/branches";

const BRANCH_SPECIALTY_SYNONYMS: [string[], string[]][] = [
  [["obstetrician", "gynaecologist", "gynecologist", "gynaecology", "gynecology", "vog", "obs"], ["obstetrician", "gynaecologist", "vog", "obs", "gyn"]],
  [["chest", "pulmonologist", "pulmonology", "lung", "respiratory"], ["chest", "pulmonologist"]],
  [["eye", "ophthalmologist", "ophthalmology"], ["eye", "ophthalmologist"]],
  [["vp", "physician", "consultant physician"], ["vp", "physician"]],
  [["paediatrician", "pediatrician", "child", "paediatrics", "pediatrics"], ["paediatrician", "pediatrician"]],
  [["orthopaedic", "orthopedic", "bone"], ["orthopaedic", "orthopedic"]],
  [["surgeon", "surgery", "general surgeon"], ["surgeon"]],
  [["cardiologist", "cardiology", "heart", "cardiac"], ["cardiologist"]],
  [["dermatologist", "dermatology", "skin"], ["dermatologist"]],
  [["counselor", "counsellor", "counselling", "counseling"], ["counsellor", "counselor"]],
];

function normalizeBranchSearch(value: string): string {
  return (value || "")
    .toLowerCase()
    .replace(/[.,\-_/&()]/g, " ")
    .replace(/\bawissawella\b/g, "avissawella")
    .replace(/\brashanthie\b/g, "rashanthi")
    .replace(/\bliayanarchchi\b/g, "liyanarachchi")
    .replace(/\bperaadeniy[a]?\b/g, "peradeniya")
    .replace(/\bkaluthara\b/g, "kalutara")
    .replace(/\s+/g, " ")
    .trim();
}

export function BranchDoctorTable({
  doctors,
  profilePaths,
}: {
  doctors: BranchDoctor[];
  profilePaths?: Record<string, string>;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const t = normalizeBranchSearch(q);
    if (!t) return doctors;

    const qNoDr = t.replace(/^dr\s+/, "");
    const qWords = qNoDr.split(" ").filter(Boolean);

    return doctors.filter((d) => {
      const name = normalizeBranchSearch(d.name);
      const nameNoDr = name.replace(/^dr\s+/, "");
      const specialty = normalizeBranchSearch(d.specialty);
      const hospital = normalizeBranchSearch(d.hospital);

      if (
        name.includes(t) ||
        nameNoDr.includes(qNoDr) ||
        specialty.includes(t) ||
        hospital.includes(t)
      ) {
        return true;
      }

      // Specialty synonym expansion
      for (const [queryTerms, targetTerms] of BRANCH_SPECIALTY_SYNONYMS) {
        const queryMatches = queryTerms.some(
          (qt) => t === qt || (t.length >= 2 && qt.includes(t)) || t.includes(qt)
        );
        const specMatches = targetTerms.some((tt) => specialty.includes(tt));
        if (queryMatches && specMatches) {
          return true;
        }
      }

      // Multi-word token matching across name, specialty, and hospital
      const allTokens = [
        ...nameNoDr.split(" "),
        ...specialty.split(" "),
        ...hospital.split(" "),
        "hanwella",
      ].filter(Boolean);
      if (
        qWords.length > 0 &&
        qWords.every((qw) =>
          allTokens.some((tok) => tok === qw || tok.startsWith(qw) || (qw.length >= 3 && tok.includes(qw)))
        )
      ) {
        return true;
      }

      return false;
    });
  }, [doctors, q]);

  return (
    <>
      <div className="relative mb-5">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          aria-label="Search visiting specialists by name, specialty or hospital"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, specialty, or hospital..."
          className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          suppressHydrationWarning
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted bg-surface rounded-2xl">
          No specialists found matching your search.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white border border-border rounded-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface text-primary">
                <th scope="col" className="text-left px-5 py-3 font-semibold">Specialty</th>
                <th scope="col" className="text-left px-5 py-3 font-semibold">Doctor Name</th>
                <th scope="col" className="text-left px-5 py-3 font-semibold">Hospital</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => {
                const profileHref = profilePaths?.[d.name];
                return (
                  <tr key={i} className="border-t border-border hover:bg-surface/50">
                    <td className="px-5 py-3">
                      <span className="inline-block text-xs font-semibold bg-accent-soft text-accent px-2.5 py-1 rounded-full">
                        {d.specialty}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-medium text-primary">
                      {profileHref ? (
                        <Link
                          href={profileHref}
                          className="font-semibold text-primary hover:text-accent underline decoration-border hover:decoration-accent underline-offset-4 transition-colors"
                        >
                          {d.name}
                        </Link>
                      ) : (
                        d.name
                      )}
                    </td>
                    <td className="px-5 py-3 text-muted">{d.hospital}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
