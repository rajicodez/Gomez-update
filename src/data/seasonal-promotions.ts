export type SeasonalOfferIconId =
  | "stethoscope"
  | "flask"
  | "scan-line"
  | "bed-double"
  | "activity"
  | "scan";

export type SeasonalOffer = {
  id: string;
  title: string;
  discount: string;
  description: string;
  icon: SeasonalOfferIconId;
  href: string;
  linkLabel: string;
  /** Internal implementation note only; do not render publicly without owner confirmation. */
  ownerConfirmationNote?: string;
};

export type SeasonalCampaign = {
  id: string;
  label: string;
  title: string;
  description: string;
  periodLabel: string;
  timeZone: "Asia/Colombo";
  startDate: string;
  endDate: string;
  startsAt: string;
  endsAtInclusive: string;
  expiresAt: string;
  offers: SeasonalOffer[];
};

export const EVERGREEN_PROMOTION_SEO = {
  title: "Healthcare Promotions & Discounts | Gomez Hospital",
  description:
    "View current Gomez Hospital promotions and discounts for laboratory, pharmacy and specialist channeling services in Avissawella.",
} as const;

export const SEASONAL_PROMOTION_SEO = {
  title: "Seasonal Healthcare Discounts | Gomez Hospital Avissawella",
  description:
    "Enjoy seasonal discounts at Gomez Hospital from 25 December to 5 January, including 15% off lab tests, 12% off OPD procedures and more.",
} as const;

/**
 * Seasonal campaign stored separately from permanent `promotionGroups` in `src/data/promotions.ts`.
 * Pending owner confirmation for Offer 01: Rs. 165/- (confirm whether discount amount or final payable fee).
 */
export const seasonalCampaign: SeasonalCampaign = {
  id: "festive-seasonal-2026-2027",
  label: "LIMITED-TIME OFFERS",
  title: "Seasonal Discounts",
  description:
    "Enjoy special savings on healthcare services at Gomez Hospital this festive season.",
  periodLabel: "25 December 2026 – 5 January 2027",
  timeZone: "Asia/Colombo",
  startDate: "2026-12-25",
  endDate: "2027-01-05",
  startsAt: "2026-12-25T00:00:00+05:30",
  endsAtInclusive: "2027-01-05T23:59:59+05:30",
  expiresAt: "2027-01-06T00:00:00+05:30",
  offers: [
    {
      id: "seasonal-hospital-channeling",
      title: "Hospital Channeling",
      discount: "15% OFF",
      description: "15% discount on the hospital channeling fee.",
      icon: "stethoscope",
      href: "/doctors",
      linkLabel: "Specialist Doctors",
      ownerConfirmationNote:
        "Supplied additional information: Rs. 165/-. Confirm with the hospital owner whether this represents a discount amount or final payable fee before displaying publicly.",
    },
    {
      id: "seasonal-laboratory-tests",
      title: "Laboratory Tests",
      discount: "15% OFF",
      description: "On all laboratory tests done at Gomez.",
      icon: "flask",
      href: "/services#laboratory-services",
      linkLabel: "Laboratory Services",
    },
    {
      id: "seasonal-x-ray-services",
      title: "X-Ray Services",
      discount: "10% OFF",
      description: "On X-ray services.",
      icon: "scan-line",
      href: "/services#diagnostic-imaging",
      linkLabel: "X-Ray & Imaging",
    },
    {
      id: "seasonal-ward-admissions",
      title: "Ward Admissions",
      discount: "10% OFF",
      description: "On ward admissions.",
      icon: "bed-double",
      href: "/services#inpatient-care",
      linkLabel: "Inpatient Care",
    },
    {
      id: "seasonal-opd-procedures",
      title: "OPD Procedures",
      discount: "12% OFF",
      description: "On all OPD procedures.",
      icon: "activity",
      href: "/services#opd-services",
      linkLabel: "24/7 OPD Services",
    },
    {
      id: "seasonal-scanning-services",
      title: "Scanning Services",
      discount: "10% OFF",
      description: "On the hospital fee for all scans.",
      icon: "scan",
      href: "/services#diagnostic-imaging",
      linkLabel: "Diagnostic Scanning",
    },
  ],
};

export type SeasonalCampaignPhase = "upcoming" | "active" | "expired";

/** Determine campaign phase relative to explicit Asia/Colombo (+05:30) campaign boundaries. */
export function getSeasonalCampaignPhase(
  campaign: SeasonalCampaign = seasonalCampaign,
  now: Date = new Date()
): SeasonalCampaignPhase {
  const timestamp = now.getTime();
  const startMs = Date.parse(campaign.startsAt);
  const expiryMs = Date.parse(campaign.expiresAt);

  if (timestamp < startMs) return "upcoming";
  if (timestamp >= expiryMs) return "expired";
  return "active";
}

/** Returns true only from 25 December 2026 00:00:00 through 5 January 2027 23:59:59.999 (Asia/Colombo). */
export function isSeasonalCampaignActive(
  campaign: SeasonalCampaign = seasonalCampaign,
  now: Date = new Date()
): boolean {
  return getSeasonalCampaignPhase(campaign, now) === "active";
}

/** Return active seasonal SEO metadata during the campaign, or evergreen metadata otherwise. */
export function getPromotionPageSeo(now: Date = new Date()) {
  const active = isSeasonalCampaignActive(seasonalCampaign, now);
  return {
    isSeasonalActive: active,
    ...(active ? SEASONAL_PROMOTION_SEO : EVERGREEN_PROMOTION_SEO),
  };
}
