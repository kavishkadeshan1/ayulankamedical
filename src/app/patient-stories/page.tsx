import { AlertTriangle, Quote } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Patient Stories — Demo Preview",
  description:
    "A design preview of the Ayu Lanka patient stories page. All sample quotes are fictional placeholders and are not patient testimonials.",
  path: "/patient-stories",
  image: "/images/clinic-reception.jpg",
  noIndex: true,
});

const demoStories = [
  {
    quote:
      "I appreciated having time to explain my concerns and understand the next steps.",
    label: "Sample consultation feedback",
  },
  {
    quote:
      "The team answered my questions clearly and helped me feel prepared for my visit.",
    label: "Sample visit feedback",
  },
  {
    quote:
      "I valued the thoughtful welcome and the care taken to explain the process.",
    label: "Sample centre feedback",
  },
];

export default function PatientStoriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Patient stories", href: "/patient-stories" },
        ])}
      />
      <PageHero
        eyebrow="Patient stories · demo"
        title={
          <>
            Care is
            <br />
            <span className="italic text-gold">personal.</span>
          </>
        }
        intro="A preview of how patient feedback could appear. The examples below are fictional demo copy, not real patient experiences."
        image="/images/clinic-reception.jpg"
        imageAlt="An Ayurvedic treatment at Ayu Lanka"
        breadcrumbs={[{ name: "Patient stories" }]}
      />

      <section className="bg-sand py-12 sm:py-16">
        <Container>
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-brick/25 bg-brick/5 p-5 text-[0.88rem] leading-relaxed text-forest"
          >
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-brick"
              aria-hidden="true"
            />
            <p>
              <strong className="text-brick">DEMO ONLY — NOT FOR PUBLICATION.</strong>{" "}
              These fictional placeholders are for design review only. Replace
              them with genuine feedback and obtain each person&apos;s explicit
              permission before publishing.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {demoStories.map((story, index) => (
              <figure
                key={story.label}
                className="flex min-h-64 flex-col rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-7"
              >
                <Quote
                  className="h-7 w-7 text-gold"
                  aria-hidden="true"
                />
                <blockquote className="mt-5 flex-1 font-display text-2xl leading-snug text-forest">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-forest/10 pt-4">
                  <span className="block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-gold-deep">
                    Demo placeholder 0{index + 1}
                  </span>
                  <span className="mt-1 block text-[0.8rem] text-muted">
                    {story.label} · fictional copy
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-forest p-6 text-ivory sm:p-8">
            <div>
              <p className="eyebrow text-gold">A real conversation</p>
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
        intro="We can explain our centres and consultation process. No patient outcome is guaranteed."
        primaryLabel="Contact the team"
        primaryHref="/appointments"
      />
    </>
  );
}
