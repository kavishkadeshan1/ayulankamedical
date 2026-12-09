import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Info,
  MapPin,
  Minus,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { ProgrammeCard } from "@/components/programme-card";
import { JsonLd } from "@/components/json-ld";
import {
  buildMetadata,
  programmeSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/seo";
import { getProgramme, programmes } from "@/content/programmes";
import { medicalDisclaimer } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programmes.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) return {};
  return buildMetadata({
    title: programme.seoTitle,
    description: programme.seoDescription,
    path: `/programmes/${programme.slug}`,
    image: programme.image,
  });
}

export default async function ProgrammePage({ params }: Params) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) notFound();

  const related = programmes
    .filter((item) => item.slug !== programme.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          programmeSchema(programme),
          faqSchema(programme.faqs),
          breadcrumbSchema([
            { name: "Programmes", href: "/programmes" },
            { name: programme.name, href: `/programmes/${programme.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`${programme.duration} · ${programme.location}`}
        title={programme.name}
        intro={programme.summary}
        image={programme.image}
        imageAlt={programme.imageAlt}
        breadcrumbs={[
          { name: "Programmes", href: "/programmes" },
          { name: programme.name },
        ]}
        actions={
          <>
            <ButtonLink href="/contact" size="lg" showArrow>
              Request this programme
            </ButtonLink>
            <a
              href="#rhythm"
              className="inline-flex min-h-12 items-center rounded-full border border-ivory/40 px-6 text-[0.8rem] font-bold uppercase tracking-[0.11em] text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              See the rhythm
            </a>
          </>
        }
      />

      <section className="border-b border-forest/10 bg-ivory">
        <Container>
          <dl className="grid divide-y divide-forest/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            <div className="py-6 sm:pr-6">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Duration
              </dt>
              <dd className="mt-2 font-display text-xl text-forest">{programme.duration}</dd>
            </div>
            <div className="py-6 sm:border-l sm:border-forest/10 sm:px-6">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location
              </dt>
              <dd className="mt-2 font-display text-xl text-forest">{programme.location}</dd>
            </div>
            <div className="py-6 sm:px-6 lg:border-l lg:border-forest/10">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Clinical lead
              </dt>
              <dd className="mt-2 font-display text-xl text-forest">Ayurvedic doctor</dd>
            </div>
            <div className="py-6 lg:border-l lg:border-forest/10 lg:pl-6">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                Pricing
              </dt>
              <dd className="mt-2 font-display text-xl text-forest">Quoted after review</dd>
            </div>
          </dl>
        </Container>
      </section>

      <div className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
            <div>
              <section>
                <p className="eyebrow text-gold-deep">The programme</p>
                <div className="rich-text mt-5 max-w-3xl">
                  {programme.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="mt-12 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                  <h2 className="font-display text-xl text-forest">This may suit you if…</h2>
                  <ul className="mt-4 space-y-2.5">
                    {programme.bestFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                  <h2 className="font-display text-xl text-forest">It may not be right if…</h2>
                  <ul className="mt-4 space-y-2.5">
                    {programme.notFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section id="rhythm" className="mt-14 scroll-mt-24">
                <h2 className="text-3xl text-forest sm:text-4xl">The rhythm</h2>
                <p className="mt-3 max-w-2xl text-[0.94rem] leading-relaxed text-muted">
                  Every programme is adapted to the individual. This is the
                  typical shape of the experience, not a fixed itinerary.
                </p>
                <ol className="mt-8 border-l border-forest/15">
                  {programme.rhythm.map((step, index) => (
                    <li key={`${step.label}-${index}`} className="relative pb-9 pl-7 last:pb-0">
                      <span className="absolute -left-[0.45rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-ivory" />
                      <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                        {step.label}
                      </p>
                      <h3 className="mt-1.5 text-xl text-forest">{step.title}</h3>
                      <p className="mt-1.5 max-w-2xl text-[0.92rem] leading-relaxed text-muted">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">Therapies that may be included</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {programme.therapies.map((therapy) => (
                    <span
                      key={therapy}
                      className="rounded-full border border-forest/15 bg-ivory px-3.5 py-2 text-[0.8rem] font-medium text-forest"
                    >
                      {therapy}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
                  The final combination is prescribed by your doctor. Not every
                  therapy is appropriate for every guest.
                </p>
              </section>

              <section className="mt-14 grid gap-8 sm:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl text-forest">Included</h2>
                  <ul className="mt-4 space-y-2.5">
                    {programme.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="font-display text-2xl text-forest">Not included</h2>
                  <ul className="mt-4 space-y-2.5">
                    {programme.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section className="mt-14">
                <h2 className="text-3xl text-forest sm:text-4xl">Questions we hear</h2>
                <FaqAccordion faqs={programme.faqs} className="mt-6" />
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Pricing</p>
                <p className="mt-3 text-[0.87rem] leading-relaxed text-muted">
                  {programme.priceNote}
                </p>
                <div className="mt-5 space-y-2">
                  <ButtonLink href="/contact" className="w-full">
                    Request a quote
                  </ButtonLink>
                  <ButtonLink
                    href={programme.location.toLowerCase().includes("wattala") ? "/locations/wattala" : "/locations/sigiriya"}
                    variant="secondary"
                    className="w-full"
                  >
                    About the location
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Before you book</p>
                <ul className="mt-4 space-y-3 text-[0.82rem] leading-relaxed text-muted">
                  <li>All programmes require a consultation and medical review.</li>
                  <li>Do not stop prescribed medication for any programme.</li>
                  <li>Tell us about pregnancy, surgery, heart disease or diabetes.</li>
                  <li>We may decline treatment if it is not safe for you.</li>
                </ul>
                <p className="mt-4 border-t border-forest/10 pt-3 text-[0.72rem] leading-relaxed text-muted">
                  {medicalDisclaimer}
                </p>
              </div>

              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="font-display text-xl">Prefer to talk?</p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ivory/70">
                  Our team can answer questions about dates, accommodation and
                  whether this programme fits your health needs.
                </p>
                <a
                  href="tel:+94112985885"
                  className="mt-4 inline-flex text-[0.85rem] font-semibold text-gold underline underline-offset-4"
                >
                  +94 112 985 885
                </a>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-gold-deep">Other programmes</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">Different time, different focus.</h2>
            </div>
            <Link href="/programmes" className="link-arrow hidden sm:inline-flex">
              All programmes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ProgrammeCard key={item.slug} programme={item} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Take the first step"
        title="A personal programme starts with a conversation."
        intro="Send us your dates and a little about what you need. We will arrange a doctor review and reply with a clear, written proposal."
      />
    </>
  );
}
