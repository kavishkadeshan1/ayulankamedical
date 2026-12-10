import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Quote, Star } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import {
  GOOGLE_REVIEWS_URL,
  googleRatingSummary,
  patientReviews,
} from "@/content/reviews";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Patient Stories & Google Reviews",
  description:
    "Read verified 5-star Google reviews from patients who visited Ayu Lanka Ayurveda Hospital across Wattala, Sigiriya, and Kottawa.",
  path: "/patient-stories",
  image: "/images/clinic-reception.jpg",
});

function FiveStars() {
  return (
    <div className="inline-flex items-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <span
          key={idx}
          className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-forest text-gold"
        >
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function PatientStoriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Patient stories", href: "/patient-stories" },
        ])}
      />
      <PageHero
        eyebrow="Patient stories · Verified Google Reviews"
        title={
          <>
            Care is
            <br />
            <span className="italic text-gold">personal.</span>
          </>
        }
        intro="Verified 5-star Google reviews from patients who visited Ayu Lanka Ayurveda Hospital for doctor consultations, Panchakarma, and therapeutic care."
        image="/images/clinic-reception.jpg"
        imageAlt="Classical Ayurvedic therapy at Ayu Lanka Ayurveda Hospital"
        breadcrumbs={[{ name: "Patient stories" }]}
      />

      <section className="bg-sand py-12 sm:py-16">
        <Container>
          {/* Google Rating Summary Bar */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-forest/15 bg-ivory p-6 shadow-soft sm:flex-row sm:items-center sm:p-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-2xl text-forest">
                  {googleRatingSummary.label}
                </span>
                <FiveStars />
                <span className="text-[0.86rem] font-semibold text-forest">
                  {googleRatingSummary.rating} / 5
                </span>
              </div>
              <p className="mt-1.5 text-[0.88rem] text-muted">
                Based on {googleRatingSummary.reviewCountLabel} across Ayu Lanka
                locations in Sri Lanka.
              </p>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-[0.82rem] font-semibold text-ivory transition-colors hover:bg-forest-soft"
            >
              View on Google Reviews
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Verified 5-Star Reviews Grid */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {patientReviews.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-forest/10 bg-ivory p-6 shadow-card sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars />
                    <Link
                      href={review.href}
                      className="inline-flex items-center gap-1 rounded-full bg-forest/5 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-forest transition-colors hover:bg-forest hover:text-ivory"
                    >
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {review.location}
                    </Link>
                  </div>

                  <Quote
                    className="mt-5 h-6 w-6 text-gold"
                    aria-hidden="true"
                  />

                  <h2 className="mt-3 font-display text-xl leading-snug text-forest">
                    {review.headline}
                  </h2>

                  <blockquote className="mt-3 text-[0.92rem] leading-relaxed text-muted">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-forest/10 pt-4">
                  <div>
                    <span className="block text-[0.88rem] font-bold text-forest">
                      {review.author}
                    </span>
                    <span className="mt-0.5 block text-[0.74rem] text-muted">
                      Verified 5-star {review.source}
                    </span>
                  </div>
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.72rem] font-semibold text-gold-deep hover:underline"
                  >
                    Google
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-6 text-[0.78rem] leading-relaxed text-muted">
            Individual experiences vary. Ayu Lanka provides doctor-led
            complementary Ayurvedic care; no specific outcome is guaranteed, and
            every treatment plan begins with a clinical consultation.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-forest p-6 text-ivory sm:p-8">
            <div>
              <p className="eyebrow text-gold">Doctor-led care since 2010</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl">
                Learn about our approach to care.
              </h2>
            </div>
            <ButtonLink href="/about" variant="light" showArrow>
              About Ayu Lanka
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Questions about your care?"
        title="Speak with our team."
        intro="We can explain our centres and consultation process across Wattala, Sigiriya, and Kottawa."
        primaryLabel="Contact the team"
        primaryHref="/appointments"
      />
    </>
  );
}
