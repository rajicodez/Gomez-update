import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      ...["q", "specialty"].map((key) => ({
        source: "/doctors",
        has: [{ type: "query" as const, key }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
    ];
  },
  async redirects() {
    return [
      {
        source: "/doctors/rashanthi-perera",
        destination: "/branches/hanwella/doctors/rashanthi-perera",
        permanent: true,
      },
      {
        source: "/doctors/rashanthie-perera",
        destination: "/branches/hanwella/doctors/rashanthi-perera",
        permanent: true,
      },
      {
        source: "/doctors/poorna-weerasinghe",
        destination: "/branches/hanwella/doctors/poorna-weerasinghe",
        permanent: true,
      },
      {
        source: "/doctors/heshani-de-silva",
        destination: "/branches/hanwella/doctors/heshani-de-silva",
        permanent: true,
      },
      {
        source: "/doctors/ajith-dissanayake",
        destination: "/branches/hanwella/doctors/ajith-dissanayake",
        permanent: true,
      },
      {
        source: "/doctors/v-g-abeywickrama",
        destination: "/doctors/vg-abeywickrama",
        permanent: true,
      },
      {
        source: "/doctors/a-w-p-manjula",
        destination: "/doctors/awp-manjula",
        permanent: true,
      },
      {
        source: "/doctors/tharaka-nanayakkara",
        destination: "/doctors/tharaka-s-nanayakkara",
        permanent: true,
      },
      {
        source: "/doctors/lilani-weerasekara",
        destination: "/doctors/lilani-p-weerasekara",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
