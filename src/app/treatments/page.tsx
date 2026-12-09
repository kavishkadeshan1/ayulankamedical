import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { TreatmentCard } from "@/components/treatment-card";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/button";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { treatmentCategories, treatments } from "@/content/treatments";
import { medicalDisclaimer } from "@/content/site";
import { ShieldAlert } from "lucide-react";

export const metadata = buildMetadata({
  title: "Ayurvedic Treatments in Sri Lanka",
  description:
    "Doctor-led Ayurvedic care for pain, skin, digestion, stress, women's health, Panchakarma and metabolic health at Wattala, Sigiriya and Kottawa.",
  path: "/treatments",
  image: "/images/oil-massage.jpg",
});

export default function TreatmentsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Treatments", href: "/treatments" }])}
      />
      <PageHero
        eyebrow="Treatments & care"
        title={
          <>
            Areas of
            <br />
            <span className="italic text-gold">Ayurvedic care.</span>
          </>
        }
        intro="Every treatment plan starts with a consultation by an Ayurvedic doctor."
        image="/images/herbal-flatlay.jpg"
        imageAlt="Traditional Ayurvedic oils, herbs and poultices"
        breadcrumbs={[{ name: "Treatments" }]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Enquire now
          </ButtonLink>
        }
      />

      <section id="all-treatments" className="scroll-mt-24 bg-sand py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Conditions & therapies"
            title="What we support."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {treatmentCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-forest/15 bg-ivory px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.11em] text-forest"
              >
                {category}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}
          </div>

          <div className="mt-12 flex gap-3.5 rounded-2xl border border-brick/20 bg-ivory p-5 sm:p-6">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brick" aria-hidden="true" />
            <p className="max-w-4xl text-[0.84rem] leading-relaxed text-muted">
              {medicalDisclaimer}
            </p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
