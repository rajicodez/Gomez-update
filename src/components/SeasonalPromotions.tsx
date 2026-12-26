import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Calendar,
  FlaskConical,
  Phone,
  Scan,
  ScanLine,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { SeasonalCampaign, SeasonalOfferIconId } from "@/data/seasonal-promotions";
import { site } from "@/data/site";

const offerIcons: Record<SeasonalOfferIconId, LucideIcon> = {
  stethoscope: Stethoscope,
  flask: FlaskConical,
  "scan-line": ScanLine,
  "bed-double": BedDouble,
  activity: Activity,
  scan: Scan,
};

type Props = {
  campaign: SeasonalCampaign;
};

export function SeasonalPromotions({ campaign }: Props) {
  const primaryPhone = site.phones[0];
  const primaryPhoneTel = primaryPhone.replace(/\s+/g, "");

  return (
    <section
      id="seasonal-discounts"
      aria-labelledby="seasonal-discounts-heading"
      className="pb-14 sm:pb-16 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-br from-accent-soft/80 via-white to-surface shadow-sm">
          <div className="h-1.5 bg-gradient-to-r from-accent via-accent-2 to-gold" aria-hidden="true" />
          <div className="medical-pattern pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />

          <div className="relative p-5 sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary ring-1 ring-inset ring-accent/25 shadow-xs">
                <Sparkles size={14} className="text-gold shrink-0" aria-hidden="true" />
                <span>{campaign.label}</span>
              </div>

              <h2
                id="seasonal-discounts-heading"
                className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-primary"
              >
                {campaign.title}
              </h2>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/90 border border-border px-4 py-1.5 text-sm font-semibold text-primary">
                <Calendar size={16} className="text-accent shrink-0" aria-hidden="true" />
                <span>{campaign.periodLabel}</span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {campaign.description}
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {campaign.offers.map((offer) => {
                const Icon = offerIcons[offer.icon];

                return (
                  <li key={offer.id} className="min-w-0 flex">
                    <article
                      id={offer.id}
                      className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm"
                    >
                      <div
                        className="h-2 bg-gradient-to-r from-accent to-accent-2"
                        aria-hidden="true"
                      />
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex items-center rounded-full bg-accent-soft px-3.5 py-1.5 text-xl sm:text-2xl font-extrabold leading-tight tracking-tight text-primary ring-1 ring-inset ring-accent/20">
                            {offer.discount}
                          </span>
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-cyan-800 ring-1 ring-inset ring-accent/15">
                            <Icon size={22} aria-hidden="true" />
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-bold leading-tight text-primary">
                          {offer.title}
                        </h3>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                          {offer.description}
                        </p>

                        <div className="mt-5 border-t border-border/70 pt-3.5">
                          <Link
                            href={offer.href}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-800 hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <span>{offer.linkLabel}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-white/95 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">
                  Need assistance with seasonal offers or appointments?
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Call Gomez Hospital on{" "}
                  <a
                    href={`tel:${primaryPhoneTel}`}
                    className="font-semibold text-cyan-800 underline decoration-accent/40 underline-offset-2 hover:text-primary"
                  >
                    {primaryPhone}
                  </a>{" "}
                  or visit our contact page.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={`tel:${primaryPhoneTel}`}
                  aria-label={`Contact Hospital at ${primaryPhone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 text-sm sm:text-base shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span>Contact Hospital</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface hover:bg-accent-soft border border-border text-primary font-semibold px-5 py-3 text-sm sm:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Contact Details</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
