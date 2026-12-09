import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ProgrammeCard } from "@/components/programme-card";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { programmes } from "@/content/programmes";
import { ButtonLink } from "@/components/button";
import { Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "Ayurveda Programmes in Sri Lanka",
  description:
    "Doctor-led Ayurveda programmes in Sigiriya and Wattala: day therapies and 3, 7, 14 and 21-day programmes.",
  path: "/programmes",
  image: "/images/sigiriya-corridor.jpg",
});

const included = [
  "Initial Ayurvedic doctor consultation",
  "Personal treatment and lifestyle plan",
  "Daily therapies as prescribed",
  "Herbal medicines from our pharmacy",
  "Regular doctor check-ins and aftercare plan",
];

const notIncluded = [
  "Accommodation (partner boutique hotels arranged separately)",
  "Meals, unless stated in your quote",
  "Flights, visa, travel insurance & airport transfers",
];

export default function ProgrammesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Programmes", href: "/programmes" }])}
      />
      <PageHero
        eyebrow="Programmes"
        title={
          <>
            Wellness
            <br />
            <span className="italic text-gold">programmes.</span>
          </>
        }
        intro="From single-day retreats to 21-day Panchakarma — each tailored after doctor consultation."
        image="/images/sigiriya-corridor.jpg"
        imageAlt="Corridor at Ayu Lanka Sigiriya wellness centre"
        breadcrumbs={[{ name: "Programmes" }]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Request a programme
          </ButtonLink>
        }
      />

      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Durations"
            title="Choose a starting point."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((programme) => (
              <ProgrammeCard key={programme.slug} programme={programme} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-2xl border border-forest/10 bg-sand p-6 sm:p-8">
              <p className="eyebrow text-gold-deep">Included</p>
              <ul className="mt-5 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.92rem] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-sand p-6 sm:p-8">
              <p className="eyebrow text-gold-deep">Quoted separately</p>
              <ul className="mt-5 space-y-3">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.92rem] text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink href="/locations/sigiriya" variant="secondary" size="sm" showArrow>
                  About Sigiriya centre
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
