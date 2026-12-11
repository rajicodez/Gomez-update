"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { redactAnalyticsUrl } from "@/lib/analytics-privacy";

export function PrivacyAnalytics() {
  return (
    <>
      <Analytics beforeSend={redactAnalyticsUrl} />
      <SpeedInsights beforeSend={redactAnalyticsUrl} />
    </>
  );
}
