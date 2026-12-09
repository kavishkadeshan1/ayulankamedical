import Image from "next/image";
import { BadgeCheck, Languages, MapPin, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema, physicianSchema } from "@/lib/seo";
import { doctors, teamStats } from "@/content/doctors";
import { medicalDisclaimer } from "@/content/site";

export const metadata = buildMetadata({
  title: "Our Ayurvedic Doctors",
  description:
    "Meet the doctor-led clinical team at Ayu Lanka Ayurveda Hospital in Sri Lanka, led by Dr. Chamila Nishadari.",
  path: "/doctors",
  image: "/images/dr-chamila-portrait.png",
});

export default function DoctorsPage() {
  return (
    <>
      <JsonLd
        data={[
          ...doctors.map((doctor) =>
            physicianSchema(
              doctor,
              doctor.locations.map((location) => location.toLowerCase())
            )
          ),
          breadcrumbSchema([{ name: "Doctors", href: "/doctors" }]),
        ]}
      />
      <PageHero
        eyebrow="Our doctors"
        title={
          <>
            Clinical
            <br />
            <span className="italic text-gold">leadership.</span>
          </>
        }
        intro="Registered Ayurvedic physicians overseeing consultations, therapies, and herbal dispensing across our three locations."
        image="/images/clinic-consultation.jpg"
        imageAlt="Ayu Lanka doctor consultation room"
        breadcrumbs={[{ name: "Doctors" }]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Book a consultation
          </ButtonLink>
        }
      />

      <section className="border-b border-forest/10 bg-ivory">
        <Container>
          <dl className="grid grid-cols-2 divide-x divide-forest/10 sm:grid-cols-4">
            {teamStats.map((stat) => (
              <div key={stat.label} className="px-3 py-6 text-center sm:py-7">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl text-forest">{stat.value}</dd>
                <dd className="mt-1 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Chairman"
            title="The doctor in charge."
          />

          {doctors.map((doctor) => (
            <article
              key={doctor.slug}
              className="mt-10 grid overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-card lg:grid-cols-[0.75fr_1.25fr]"
            >
              <div className="relative min-h-[22rem] bg-forest/5">
                <Image
                  src="/images/dr-chamila-portrait.png"
                  alt={doctor.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-7 sm:p-10">
                <p className="eyebrow text-gold-deep">{doctor.role}</p>
                <h2 className="mt-3 text-4xl text-forest">{doctor.name}</h2>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-muted">
                  <li className="flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {doctor.qualifications[0]}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Languages className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {doctor.languages.join(" · ")}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                    {doctor.locations.join(" · ")}
                  </li>
                </ul>
                <blockquote className="mt-6 border-l-2 border-gold pl-5">
                  <Quote className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  <p className="mt-2 font-display text-xl leading-snug text-forest">
                    {doctor.philosophy}
                  </p>
                </blockquote>
                <p className="mt-5 text-[0.94rem] leading-relaxed text-muted">
                  {doctor.bio[0]}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {doctor.specialities.slice(0, 4).map((speciality) => (
                    <span
                      key={speciality}
                      className="rounded-full border border-forest/15 px-3 py-1.5 text-[0.72rem] font-medium text-forest"
                    >
                      {speciality}
                    </span>
                  ))}
                </div>
                <div className="mt-7">
                  <ButtonLink href={`/doctors/${doctor.slug}`} variant="forest">
                    Full profile
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}

          <p className="mt-8 max-w-3xl text-[0.78rem] leading-relaxed text-muted">
            {medicalDisclaimer}
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
