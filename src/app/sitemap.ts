import type { MetadataRoute } from "next";
import { branches } from "@/data/branches";
import { healthPackages } from "@/data/packages";
import { doctors, getDoctorSlug } from "@/data/doctors";
import { getEligibleBranchDoctors, isIndexableMainDoctor } from "@/lib/doctor-profiles";
import { canonicalUrl } from "@/lib/seo";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/doctors",
  "/health-packages",
  "/promotion",
  "/event",
  "/careers",
  "/contact",
  "/collecting-centers",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...publicRoutes,
    ...branches.map((branch) => `/branches/${branch.slug}`),
    ...branches.flatMap((branch) =>
      getEligibleBranchDoctors(branch).map(
        (doctor) => `/branches/${branch.slug}/doctors/${getDoctorSlug(doctor.name)}`
      )
    ),
    ...healthPackages.map((healthPackage) => `/health-packages/${healthPackage.id}`),
    ...doctors.filter(isIndexableMainDoctor).map((doctor) => `/doctors/${getDoctorSlug(doctor)}`),
  ];

  return [...new Set(routes)].map((route) => ({
    url: canonicalUrl(route),
  }));
}
