import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/button";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { TreatmentCard } from "@/components/treatment-card";
import {
  buildMetadata,
  treatmentSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/seo";
import { getTreatment, treatments } from "@/content/treatments";
import { getProgramme } from "@/content/programmes";
import { medicalDisclaimer } from "@/content/site";
import type { Metadata } from "next";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return treatments.map((treatment) => ({ slug: treatment.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) return {};
  return buildMetadata({
    title: treatment.seoTitle,
    description: treatment.seoDescription,
    path: `/treatments/${treatment.slug}`,
    image: treatment.image,
  });
}

export default async function TreatmentPage({ params }: Params) {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) notFound();

  const related = treatments
    .filter(
      (item) =>
        item.slug !== treatment.slug && item.category === treatment.category
    )
    .slice(0, 3);

  const programmes = treatment.relatedProgrammes
    .map((programmeSlug) => getProgramme(programmeSlug))
    .filter((programme): programme is NonNullable<typeof programme> =>
      Boolean(programme)
    );

  return (
    <>
      <JsonLd
        data={[
          treatmentSchema(treatment),
          faqSchema(treatment.faqs),
          breadcrumbSchema([
            { name: "Treatments", href: "/treatments" },
            { name: treatment.name, href: `/treatments/${treatment.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={treatment.category}
        title={treatment.name}
        intro={treatment.summary}
        image={treatment.image}
        imageAlt={treatment.imageAlt}
        breadcrumbs={[
          { name: "Treatments", href: "/treatments" },
          { name: treatment.name },
        ]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Discuss this with our team
          </ButtonLink>
        }
      />

      <section className="border-b border-forest/10 bg-ivory py-10">
        <Container>
          <div className="rounded-2xl border border-forest/10 bg-sand p-6 sm:p-8">
            <p className="eyebrow text-gold-deep">In short</p>
            <p className="mt-3 max-w-4xl text-[1rem] leading-relaxed text-forest sm:text-[1.05rem]">
              {treatment.quickAnswer}
            </p>
          </div>
        </Container>
      </section>

      <div className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div>
              <section>
                <h2 className="text-3xl text-forest sm:text-4xl">What you may notice</h2>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                  You do not need every symptom on this list. Tell your doctor
                  what is happening for you, how long it has been present and
                  what you have already tried.
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {treatment.symptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-2.5 rounded-xl border border-forest/10 bg-ivory px-4 py-3 text-[0.9rem] text-ink"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      {symptom}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">How we approach it</h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {treatment.approach.map((item, index) => (
                    <div key={item.title} className="rounded-2xl border border-forest/10 bg-ivory p-5">
                      <p className="font-display text-2xl text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-xl text-forest">{item.title}</h3>
                      <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">What a course involves</h2>
                <ol className="mt-8 border-l border-forest/15">
                  {treatment.protocol.map((step, index) => (
                    <li key={step.title} className="relative pb-8 pl-7 last:pb-0">
                      <span className="absolute -left-[0.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-forest text-[0.58rem] font-bold text-ivory">
                        {index + 1}
                      </span>
                      <h3 className="text-xl text-forest">{step.title}</h3>
                      <p className="mt-1.5 max-w-2xl text-[0.92rem] leading-relaxed text-muted">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">What to expect</h2>
                <ul className="mt-6 space-y-3">
                  {treatment.whatToExpect.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-14 rounded-2xl border border-brick/20 bg-brick/[0.04] p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <ShieldAlert className="h-5 w-5 text-brick" aria-hidden="true" />
                  <h2 className="font-display text-2xl text-forest">Safety and when to seek help</h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {treatment.safety.map((item) => (
                    <li key={item} className="text-[0.9rem] leading-relaxed text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-brick/15 pt-4 text-[0.78rem] leading-relaxed text-muted">
                  {medicalDisclaimer}
                </p>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">Questions we hear</h2>
                <FaqAccordion faqs={treatment.faqs} className="mt-6" />
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">At a glance</p>
                <dl className="mt-4 space-y-3 text-[0.85rem]">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-forest">First step</dt>
                      <dd className="text-muted">30–45 minute doctor consultation</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-forest">Where</dt>
                      <dd className="text-muted">Wattala, Sigiriya or Kottawa</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-forest">Includes</dt>
                      <dd className="text-muted">A written plan, therapies as prescribed and aftercare</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-5">
                  <ButtonLink href="/contact" size="sm" className="w-full">
                    Make an enquiry
                  </ButtonLink>
                </div>
              </div>

              {programmes.length > 0 && (
                <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                  <p className="eyebrow text-gold-deep">Programmes</p>
                  <ul className="mt-4 space-y-3">
                    {programmes.map((programme) => (
                      <li key={programme.slug}>
                        <Link
                          href={`/programmes/${programme.slug}`}
                          className="group flex items-start justify-between gap-3 border-b border-forest/10 pb-3 last:border-0 last:pb-0"
                        >
                          <span>
                            <span className="block text-[0.9rem] font-semibold text-forest">
                              {programme.name}
                            </span>
                            <span className="mt-0.5 block text-[0.72rem] uppercase tracking-[0.1em] text-muted">
                              {programme.duration} · {programme.location}
                            </span>
                          </span>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="font-display text-xl">Not sure if this is for you?</p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ivory/70">
                  Send us a short message. Our team will tell you honestly
                  whether a consultation is the right next step.
                </p>
                <a
                  href="mailto:info@ayulankamedical.com"
                  className="mt-4 inline-flex text-[0.78rem] font-bold uppercase tracking-[0.12em] text-gold underline underline-offset-4"
                >
                  info@ayulankamedical.com
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      {related.length > 0 && (
        <section className="bg-ivory py-16 sm:py-20">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-gold-deep">Related care</p>
                <h2 className="mt-3 text-3xl text-forest sm:text-4xl">You may also be looking for</h2>
              </div>
              <Link href="/treatments" className="link-arrow hidden sm:inline-flex">
                All treatments
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <TreatmentCard key={item.slug} treatment={item} />
              ))}
            </div>
            <Breadcrumbs
              items={[
                { name: "Treatments", href: "/treatments" },
                { name: treatment.name },
              ]}
              className="mt-10"
            />
          </Container>
        </section>
      )}

      <CtaBand
        eyebrow="Speak to a doctor"
        title="A proper consultation is the best place to start."
        intro="Tell us what is happening and what you have already tried. We will arrange a review and explain whether Ayurvedic care is appropriate for you."
      />
    </>
  );
}
