import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  TrainFront,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { SigiriyaBranchView } from "@/components/sigiriya-branch-view";
import {
  buildMetadata,
  locationSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/seo";
import { getLocation, locations } from "@/content/locations";
import { generalFaqs } from "@/content/faqs";
import { programmes } from "@/content/programmes";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return buildMetadata({
    title: location.seoTitle,
    description: location.seoDescription,
    path: `/locations/${location.slug}`,
    image: location.image,
  });
}

export default async function LocationPage({ params }: Params) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();

  const locationProgrammes = programmes.filter(
    (programme) =>
      programme.location.toLowerCase().includes(location.shortName.toLowerCase()) ||
      programme.location.toLowerCase().includes("sigiriya, wattala") ||
      programme.location.toLowerCase().includes("sigiriya or wattala")
  );

  return (
    <>
      <JsonLd
        data={[
          locationSchema(location),
          ...(location.slug === "sigiriya"
            ? []
            : [faqSchema(generalFaqs.slice(0, 4))]),
          breadcrumbSchema([
            { name: "Locations", href: "/locations" },
            { name: location.name, href: `/locations/${location.slug}` },
          ]),
        ]}
      />

      {location.slug === "sigiriya" ? (
        <SigiriyaBranchView location={location} programmes={locationProgrammes} />
      ) : (
        <>

      <PageHero
        eyebrow={`${location.type} · ${location.shortName}`}
        title={location.name}
        intro={location.tagline}
        image={location.image}
        imageAlt={location.imageAlt}
        breadcrumbs={[
          { name: "Locations", href: "/locations" },
          { name: location.shortName },
        ]}
        actions={
          <>
            <ButtonLink href="#branch-enquiry" size="lg" showArrow>
              Enquire about {location.shortName}
            </ButtonLink>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/40 px-6 text-[0.8rem] font-bold uppercase tracking-[0.11em] text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Open in maps
            </a>
          </>
        }
      />

      <section className="border-b border-forest/10 bg-ivory">
        <Container>
          <dl className="grid divide-y divide-forest/10 md:grid-cols-3 md:divide-y-0">
            <div className="py-6 md:pr-8">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Address
              </dt>
              <dd className="mt-2 text-[0.9rem] leading-relaxed text-forest">
                {location.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </dd>
            </div>
            <div className="py-6 md:border-l md:border-forest/10 md:px-8">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Telephone
              </dt>
              <dd className="mt-2 text-[0.9rem] leading-relaxed text-forest">
                <a href={location.phoneHref} className="block hover:text-gold-deep">
                  {location.phone}
                </a>
                {location.secondaryPhone && location.secondaryPhoneHref && (
                  <a href={location.secondaryPhoneHref} className="mt-1 block hover:text-gold-deep">
                    {location.secondaryPhone}
                  </a>
                )}
                <a
                  href={`mailto:${location.email}`}
                  className="mt-1 block text-[0.84rem] text-muted hover:text-forest"
                >
                  {location.email}
                </a>
              </dd>
            </div>
            <div className="py-6 md:border-l md:border-forest/10 md:pl-8">
              <dt className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Opening hours
              </dt>
              <dd className="mt-2 text-[0.9rem] leading-relaxed text-forest">
                {location.hours}
                <span className="mt-1 block text-[0.8rem] text-muted">
                  Open every day, including public holidays
                </span>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <div className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
            <div>
              <section>
                <p className="eyebrow text-gold-deep">About this location</p>
                <div className="rich-text mt-5">
                  {location.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {location.gallery.length > 0 && (
                <section className="mt-12">
                  <h2 className="text-3xl text-forest sm:text-4xl">
                    Inside {location.shortName}
                  </h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {location.gallery.map((photo) => (
                      <figure
                        key={photo.src}
                        className="group overflow-hidden rounded-2xl border border-forest/10 bg-ivory shadow-card"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <figcaption className="px-4 py-2.5 text-[0.8rem] font-medium text-muted">
                          {photo.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">What you will find</h2>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {location.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl border border-forest/10 bg-ivory px-4 py-3 text-[0.9rem] text-ink"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">Services at {location.shortName}</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {location.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-forest/15 bg-ivory px-3.5 py-2 text-[0.8rem] font-medium text-forest"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </section>

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">Getting here</h2>
                <div className="mt-6 overflow-hidden rounded-2xl border border-forest/10 bg-ivory shadow-card">
                  <iframe
                    title={`Map showing ${location.name}`}
                    src={location.embedMapUrl}
                    className="h-64 w-full border-0 sm:h-72"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {location.travel.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-forest/10 bg-ivory p-5">
                      <div className="flex items-center gap-2">
                        {item.label.toLowerCase().includes("parking") ? (
                          <MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                        ) : (
                          <TrainFront className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                        )}
                        <h3 className="font-display text-lg text-forest">{item.label}</h3>
                      </div>
                      <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  ))}
                </div>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-arrow mt-6"
                >
                  Get directions on Google Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </section>

              {location.accommodation && (
                <section className="mt-12 rounded-2xl border border-gold/35 bg-gold/[0.07] p-6 sm:p-8">
                  <h2 className="font-display text-2xl text-forest">Where to stay</h2>
                  <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
                    {location.accommodation}
                  </p>
                  <p className="mt-3 text-[0.8rem] leading-relaxed text-muted">
                    We do not claim to own or operate these hotels. Partner
                    arrangements are confirmed in writing with your programme.
                  </p>
                </section>
              )}

              {location.slug === "sigiriya" && (
                <section className="mt-12">
                  <div className="flex items-end justify-between gap-4">
                    <h2 className="text-3xl text-forest sm:text-4xl">Programmes at Sigiriya</h2>
                    <Link href="/programmes" className="link-arrow hidden sm:inline-flex">
                      All programmes
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <ul className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
                    {locationProgrammes.map((programme) => (
                      <li key={programme.slug}>
                        <Link
                          href={`/programmes/${programme.slug}`}
                          className="group flex items-center justify-between gap-4 py-4"
                        >
                          <div>
                            <p className="font-display text-xl text-forest">{programme.name}</p>
                            <p className="mt-1 text-[0.78rem] uppercase tracking-[0.12em] text-muted">
                              {programme.duration} · {programme.tagline}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section id="branch-enquiry" className="mt-12 rounded-2xl border border-forest/15 bg-ivory p-6 shadow-soft sm:p-8">
                <p className="eyebrow text-gold-deep">Book or enquire</p>
                <h2 className="mt-2 text-3xl text-forest">
                  Send an enquiry to {location.shortName}
                </h2>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                  Share your preferred dates, treatment interest, or questions for our {location.shortName} team.
                </p>
                <ContactForm
                  compact
                  defaultBranch={location.name}
                  showBranchSelector
                  className="mt-6"
                />
              </section>

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">Practical questions</h2>
                <FaqAccordion faqs={generalFaqs.slice(0, 4)} className="mt-6" />
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Contact {location.shortName}</p>
                <div className="mt-4 space-y-3 text-[0.87rem]">
                  <a href={location.phoneHref} className="flex items-center gap-2.5 font-semibold text-forest hover:text-gold-deep">
                    <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {location.phone}
                  </a>
                  {location.secondaryPhone && location.secondaryPhoneHref && (
                    <a href={location.secondaryPhoneHref} className="flex items-center gap-2.5 font-semibold text-forest hover:text-gold-deep">
                      <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                      {location.secondaryPhone}
                    </a>
                  )}
                  <a href={`mailto:${location.email}`} className="flex items-center gap-2.5 text-muted hover:text-forest">
                    <Mail className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {location.email}
                  </a>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 text-muted hover:text-forest"
                  >
                    <MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {location.address[1]}
                  </a>
                </div>
                <div className="mt-5">
                  <ButtonLink href="#branch-enquiry" className="w-full">
                    Enquire below
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="font-display text-xl">Before you visit</p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ivory/70">
                  If you are travelling from overseas, speak to your doctor before
                  you travel, arrange travel insurance and bring enough of your
                  regular medication for the trip.
                </p>
                <Link
                  href="#branch-enquiry"
                  className="mt-4 inline-flex text-[0.78rem] font-bold uppercase tracking-[0.12em] text-gold underline underline-offset-4"
                >
                  Ask a question
                </Link>
              </div>

              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Other locations</p>
                <ul className="mt-4 space-y-3">
                  {locations
                    .filter((item) => item.slug !== location.slug)
                    .map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/locations/${item.slug}`}
                          className="group flex items-center justify-between gap-3 border-b border-forest/10 pb-3 last:border-0 last:pb-0"
                        >
                          <span className="text-[0.9rem] font-semibold text-forest">{item.shortName}</span>
                          <ArrowRight className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      <CtaBand
        eyebrow="We are here to help"
        title="Questions about getting to us, or what to expect?"
        intro="Call the location directly or send a message. Our team can help with directions, accessibility, appointments and programme arrangements."
        image={location.image}
        imageAlt={location.imageAlt}
      />
        </>
      )}
    </>
  );
}
