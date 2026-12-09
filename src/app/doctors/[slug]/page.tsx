import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Languages, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import {
  buildMetadata,
  breadcrumbSchema,
  physicianSchema,
} from "@/lib/seo";
import { doctors, getDoctor } from "@/content/doctors";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return doctors.map((doctor) => ({ slug: doctor.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return buildMetadata({
    title: doctor.seoTitle,
    description: doctor.seoDescription,
    path: `/doctors/${doctor.slug}`,
    image: doctor.image,
  });
}

export default async function DoctorPage({ params }: Params) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  return (
    <>
      <JsonLd
        data={[
          physicianSchema(doctor, doctor.locations.map((location) => location.toLowerCase())),
          breadcrumbSchema([
            { name: "Doctors", href: "/doctors" },
            { name: doctor.name, href: `/doctors/${doctor.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={doctor.role}
        title={doctor.name}
        intro={doctor.philosophy}
        image={doctor.image}
        imageAlt={doctor.imageAlt}
        breadcrumbs={[
          { name: "Doctors", href: "/doctors" },
          { name: "Dr. Chamila Nishadari" },
        ]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Request a consultation
          </ButtonLink>
        }
      />

      <div className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_21rem] lg:gap-16">
            <div>
              <section>
                <p className="eyebrow text-gold-deep">Biography</p>
                <div className="rich-text mt-5">
                  {doctor.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">Clinical interests</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {doctor.specialities.map((speciality) => (
                    <span
                      key={speciality}
                      className="rounded-full border border-forest/15 bg-ivory px-4 py-2 text-[0.82rem] font-medium text-forest"
                    >
                      {speciality}
                    </span>
                  ))}
                </div>
              </section>

              <section className="mt-12 rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8">
                <h2 className="font-display text-2xl text-forest">In her own words</h2>
                <blockquote className="mt-4 border-l-2 border-gold pl-5 font-display text-2xl leading-snug text-forest">
                  “{doctor.philosophy}”
                </blockquote>
                <p className="mt-4 pl-5 text-[0.86rem] text-muted">— {doctor.name}</p>
              </section>

              <section className="mt-12">
                <h2 className="text-3xl text-forest sm:text-4xl">Where to see her</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {doctor.locations.map((location) => (
                    <div key={location} className="rounded-2xl border border-forest/10 bg-ivory p-5">
                      <p className="eyebrow text-gold-deep">Consulting at</p>
                      <p className="mt-2 font-display text-2xl text-forest">Ayu Lanka {location}</p>
                      <Link
                        href={`/locations/${location.toLowerCase()}`}
                        className="link-arrow mt-3"
                      >
                        Location details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-forest/10 bg-ivory">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 21rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-display text-2xl text-forest">{doctor.name}</p>
                  <p className="mt-1 text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-gold-deep">
                    {doctor.role}
                  </p>
                  <dl className="mt-4 space-y-3 text-[0.82rem]">
                    <div className="flex items-start gap-2.5">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Qualifications</dt>
                        <dd className="text-muted">{doctor.qualifications.join(" · ")}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Registration</dt>
                        <dd className="text-muted">{doctor.registration}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Languages className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Languages</dt>
                        <dd className="text-muted">{doctor.languages.join(" · ")}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Locations</dt>
                        <dd className="text-muted">{doctor.locations.join(" · ")}</dd>
                      </div>
                    </div>
                  </dl>
                  <ButtonLink href="/contact" size="sm" className="mt-5 w-full">
                    Request a consultation
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="font-display text-xl">A note on medical advice</p>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-ivory/70">
                  Information on this page is for general guidance. It is not a
                  diagnosis or a substitute for a consultation. Do not change
                  prescribed medication without your doctor.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      <CtaBand
        eyebrow="Consultation"
        title="Speak to Dr. Chamila or a member of the clinical team."
        intro="Our team will confirm availability, explain fees and arrange an in-person or video consultation where appropriate."
      />
    </>
  );
}
