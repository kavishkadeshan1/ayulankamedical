import Link from "next/link";
import { Check, CircleHelp } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { programmes } from "@/content/programmes";

export const metadata = buildMetadata({
  title: "Programme Pricing & Inclusions",
  description:
    "Learn how Ayu Lanka programme quotes are prepared, what is typically included, and which travel and accommodation costs are quoted separately.",
  path: "/pricing",
  image: "/images/sigiriya-corridor.jpg",
});

const included = [
  "Initial Ayurvedic doctor consultation",
  "A personal treatment and lifestyle plan",
  "Daily therapies as prescribed by your doctor",
  "Herbal medicines prepared or dispensed by our pharmacy",
  "Doctor check-ins and a written aftercare plan",
];

const quotedSeparately = [
  "Accommodation and meals",
  "Airport transfers and other travel",
  "Additional therapies or laboratory tests",
  "Excursions and personal expenses",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Pricing", href: "/pricing" },
        ])}
      />
      <PageHero
        eyebrow="Pricing & inclusions"
        title={
          <>
            Clear care.
            <br />
            <span className="italic text-gold">Personal quotes.</span>
          </>
        }
        intro="Programme costs depend on your doctor-prescribed plan. We explain what is included and confirm the full quote with you before you decide."
        image="/images/sigiriya-corridor.jpg"
        imageAlt="A quiet corridor at the Ayu Lanka Sigiriya wellness centre"
        breadcrumbs={[{ name: "Pricing" }]}
        actions={
          <ButtonLink href="/appointments" size="lg" showArrow>
            Request a quote
          </ButtonLink>
        }
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center text-gold-deep">
              How pricing works
            </p>
            <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
              A plan made for you, with costs confirmed upfront.
            </h2>
            <p className="mt-4 text-[0.96rem] leading-relaxed text-muted">
              There is no one-size-fits-all treatment menu. After learning about
              your goals and arranging a doctor review where needed, our team
              prepares a written programme proposal and quote. It reflects the
              recommended therapies, duration and any requested accommodation
              or transfers.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8">
              <p className="eyebrow text-gold-deep">Typically included</p>
              <ul className="mt-5 space-y-3">
                {included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-forest"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8">
              <p className="eyebrow text-gold-deep">Quoted separately</p>
              <ul className="mt-5 space-y-3">
                {quotedSeparately.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-muted"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-forest/10 pt-4 text-[0.82rem] leading-relaxed text-muted">
                Accommodation, meals, transfers and exclusions are confirmed
                clearly in your individual quote.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold-deep">Explore programme lengths</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                Find a starting point.
              </h2>
            </div>
            <p className="max-w-lg text-[0.9rem] leading-relaxed text-muted">
              These are starting points for a conversation. Your doctor will
              advise whether a programme is appropriate for you.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme) => (
              <Link
                key={programme.slug}
                href={`/programmes/${programme.slug}`}
                className="group rounded-2xl border border-forest/10 bg-sand p-6 transition-colors hover:border-forest/30 hover:bg-ivory"
              >
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                  {programme.duration} · {programme.location}
                </span>
                <h3 className="mt-3 font-display text-2xl text-forest">
                  {programme.name}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                  {programme.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-forest underline decoration-gold underline-offset-4">
                  View programme
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-forest/10 bg-sand p-4 text-[0.83rem] leading-relaxed text-muted">
            <CircleHelp
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
              aria-hidden="true"
            />
            No payment is taken on this website. A programme is not booked
            until the team confirms the arrangements with you in writing.
          </div>
          <div className="mt-7">
            <ButtonLink href="/appointments" showArrow>
              Ask for a personal quote
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Your programme, clearly explained"
        title="Talk through the options."
        intro="Send us your dates and questions. We’ll explain the next steps and prepare a written quote for your consideration."
        primaryLabel="Request a quote"
        primaryHref="/appointments"
      />
    </>
  );
}
