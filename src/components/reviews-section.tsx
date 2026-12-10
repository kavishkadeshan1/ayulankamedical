"use client";

import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Star } from "lucide-react";
import { Container } from "@/components/container";
import FadeContent from "@/components/fade-content";
import {
  GOOGLE_REVIEWS_URL,
  googleRatingSummary,
  patientReviews,
  reviewPillars,
  type PatientReview,
} from "@/content/reviews";
import { cn } from "@/lib/utils";

function StarBadges({
  count = 5,
  size = "sm",
}: {
  count?: number;
  size?: "sm" | "md";
}) {
  const boxSize = size === "md" ? "h-7 w-7" : "h-5 w-5";
  const iconSize = size === "md" ? "h-4 w-4" : "h-3 w-3";

  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <span
          key={idx}
          className={cn(
            "inline-flex items-center justify-center rounded-[3px] bg-forest text-gold",
            boxSize
          )}
        >
          <Star className={cn(iconSize, "fill-current")} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

function GoogleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.57.38-2.29v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.61l4 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

function ReviewCard({ review }: { review: PatientReview }) {
  return (
    <Link
      href="/patient-stories"
      className="group flex w-[265px] shrink-0 flex-col justify-between rounded-xl bg-ivory p-5 text-forest shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:w-[290px]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <StarBadges count={review.rating} size="sm" />
          <span className="inline-flex items-center gap-1 text-[0.68rem] font-medium text-muted">
            <BadgeCheck className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            {review.location}
          </span>
        </div>

        <h3 className="mt-3.5 font-sans text-[0.94rem] font-bold leading-snug text-forest group-hover:text-gold-deep">
          {review.headline}
        </h3>

        <p className="mt-2 line-clamp-3 text-[0.82rem] leading-relaxed text-muted">
          “{review.quote}”
        </p>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2 border-t border-forest/10 pt-3">
        <div>
          <p className="text-[0.8rem] font-bold text-forest">{review.author}</p>
          <p className="text-[0.7rem] text-muted">{review.source}</p>
        </div>
        <GoogleIcon className="h-4 w-4 shrink-0" />
      </div>
    </Link>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-ivory py-14 sm:py-20"
    >
      <Container>
        <FadeContent
          effect="focus"
          duration={0.85}
          ease="power2.out"
          threshold={0.14}
          once={false}
        >
          <div className="relative overflow-hidden rounded-[1.5rem] border border-forest/20 bg-forest-deep px-5 py-9 text-ivory shadow-[0_28px_64px_-28px_rgba(11,34,29,0.85)] sm:rounded-[1.75rem] sm:px-9 sm:py-12 lg:px-11">
            {/* Subtle botanical radial highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(184,137,74,0.14),transparent_70%)]"
            />

            {/* Simple Header Row */}
            <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="reviews-heading"
                  className="font-display text-2xl tracking-[-0.02em] text-ivory sm:text-3xl lg:text-[2.2rem]"
                >
                  What patients say about us
                </h2>
                <p className="mt-1.5 text-[0.9rem] text-ivory/68 sm:text-[0.95rem]">
                  Verified 5-star Google reviews across Wattala, Sigiriya, and Kottawa
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-semibold text-ivory/80 transition-colors hover:text-gold"
                >
                  Google Reviews
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/patient-stories"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.78rem] font-semibold text-gold transition-colors hover:text-ivory"
                >
                  All patient stories
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Summary Card + Smooth Horizontal Scrolling Cards */}
            <div className="relative z-10 mt-7 flex flex-col gap-4 lg:flex-row lg:items-stretch">
              {/* Left Google Summary Card */}
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 flex-col items-center justify-center rounded-xl bg-ivory px-6 py-6 text-center text-forest shadow-[0_12px_28px_-14px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-0.5 lg:w-[235px]"
              >
                <p className="font-display text-xl font-medium text-forest">
                  {googleRatingSummary.label}
                </p>
                <div className="mt-2.5">
                  <StarBadges count={5} size="md" />
                </div>
                <p className="mt-3 text-[0.76rem] text-muted">
                  <strong className="font-semibold text-forest">
                    {googleRatingSummary.rating} / 5
                  </strong>{" "}
                  based on{" "}
                  <span className="font-semibold text-forest underline decoration-gold underline-offset-2">
                    {googleRatingSummary.reviewCountLabel}
                  </span>
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-[0.78rem] font-bold text-forest group-hover:text-gold-deep">
                  <GoogleIcon className="h-4 w-4" />
                  <span>Google Reviews</span>
                </div>
              </a>

              {/* Right Auto-Scrolling Review Marquee */}
              <div className="reviews-marquee-wrap relative min-w-0 flex-1 overflow-hidden">
                <div className="reviews-marquee-track flex w-max items-stretch py-1 will-change-transform">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      aria-hidden={copy === 1}
                      className="flex shrink-0 items-stretch gap-4 pr-4"
                    >
                      {patientReviews.map((review) => (
                        <ReviewCard
                          key={`${copy}-${review.id}`}
                          review={review}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Soft edge fades into dark container */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-6 bg-gradient-to-r from-forest-deep to-transparent sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-forest-deep to-transparent sm:w-16"
                />
              </div>
            </div>

            {/* Bottom Minimal Pillars & Locations Strip */}
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-ivory/10 pt-6 sm:justify-between">
              {reviewPillars.map((pillar) => (
                <Link
                  key={pillar.label}
                  href={pillar.href}
                  className="text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-ivory/50 transition-colors hover:text-gold"
                >
                  {pillar.label}
                </Link>
              ))}
            </div>
          </div>
        </FadeContent>
      </Container>
    </section>
  );
}
