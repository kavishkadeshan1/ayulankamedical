import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { ProgrammeCard } from "@/components/programme-card";
import ScrollStack, { ScrollStackItem } from "@/components/scroll-stack";
import { CtaBand } from "@/components/cta-band";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { PolaroidGallerySection } from "@/components/polaroid-gallery";
import FadeContent from "@/components/fade-content";
import { AnimatedStatValue } from "@/components/animated-stat-value";
import {
  FacilityShowcase,
  type FacilityShowcaseItem,
} from "@/components/facility-showcase";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { locations } from "@/content/locations";
import { featuredProgrammes } from "@/content/programmes";
import { services } from "@/content/service-directory";

export const metadata = buildMetadata({
  title: "Ayu Lanka Ayurveda Hospital — Traditional Ayurveda & Modern Care",
  description:
    "Ayu Lanka Ayurveda Hospital in Sri Lanka: Prime Care consultations, Elite Care therapies, and Herbal Mart across Wattala, Sigiriya, and Kottawa since 2010.",
  path: "/",
});

const homeServiceTaglines: Record<string, string> = {
  "prime-care": "Outpatient care and personalised treatment plans by qualified Ayurvedic doctors.",
  "elite-care": "Classical Shirodhara, Nasna, detoxification, skin, and rejuvenation therapies.",
  "herbal-mart": "Pure Ayurvedic medicinal ingredients, supplements, and Ayurveda food items.",
};

const facilityShowcaseItems: FacilityShowcaseItem[] = [
  {
    image: "/images/hospital-exterior.jpg",
    title: "Wattala Hospital",
    description:
      "Our founding hospital in Wattala — doctor consultations, therapy rooms and the in-house pharmacy under one roof.",
    tag: "Since 2010",
    link: "/locations/wattala",
  },
  {
    image: "/images/clinic-reception.jpg",
    title: "Classical Shirodhara",
    description:
      "A continuous stream of warm medicated oil, poured slowly to quiet the nervous system and deepen rest.",
    tag: "Elite Care",
    link: "/services/elite-care",
  },
  {
    image: "/images/clinic-consultation.jpg",
    title: "Doctor Consultation",
    description:
      "Pulse reading and a physician-led assessment that shapes a treatment plan around your constitution.",
    tag: "Prime Care",
    link: "/services/prime-care",
  },
  {
    image: "/images/sigiriya-treatment-room.jpg",
    title: "Private Therapy Suite",
    description:
      "A quiet timber treatment room at Sigiriya, framed by garden light and the rock fortress beyond.",
    tag: "Sigiriya",
    link: "/locations/sigiriya",
  },
  {
    image: "/images/foot-therapy.jpg",
    title: "Padalankara Foot Care",
    description:
      "Traditional Ayurvedic foot care that eases travel-tired legs and restores a grounded sense of calm.",
    tag: "Elite Care",
    link: "/services/elite-care",
  },
  {
    image: "/images/herbal-pharmacy.jpg",
    title: "Herbal Pharmacy",
    description:
      "In-house oils, single-herb medicines and classical formulations dispensed by our own herbal team.",
    tag: "Herbal Mart",
    link: "/services/herbal-mart",
  },
  {
    image: "/images/clinic-detail.jpg",
    title: "Clinical Diagnostics",
    description:
      "Modern clinical checks alongside traditional examination, so every care plan starts from a clear picture.",
    tag: "Wattala",
    link: "/about/facilities",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 4-Image Ken Burns Zooming Hero */}
      <HeroSlideshow />

      {/* Quick Utility Strip */}
      <section className="border-b border-forest/10 bg-ivory">
        <Container className="grid gap-5 py-5 md:grid-cols-3 md:gap-8">
          <a
            href={site.phoneHref}
            className="group flex items-start gap-3 text-[0.88rem] text-muted transition-colors hover:text-forest"
          >
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-forest">Call for appointment</span>
              <span className="mt-0.5 block">{site.phoneDisplay}</span>
            </span>
          </a>
          <div className="flex items-start gap-3 text-[0.88rem] text-muted">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-forest">Open daily</span>
              <span className="mt-0.5 block">{site.hours}</span>
            </span>
          </div>
          <Link
            href="/locations"
            className="group flex items-start gap-3 text-[0.88rem] text-muted transition-colors hover:text-forest"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>
              <span className="block font-semibold text-forest">Three locations</span>
              <span className="mt-0.5 block">Wattala · Sigiriya · Kottawa</span>
            </span>
          </Link>
        </Container>
      </section>

      {/* Core Services (Prime Care, Elite Care, Herbal Mart) */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <FadeContent
            effect="focus"
            duration={0.85}
            ease="power2.out"
            threshold={0.15}
            once={false}
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Our services"
                title="Three pillars of care."
              />
              <ButtonLink href="/services" variant="secondary" className="shrink-0">
                All services
              </ButtonLink>
            </div>
          </FadeContent>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service, index) => {
              const isDarkBg = service.slug === "herbal-mart";
              return (
                <FadeContent
                  key={service.slug}
                  effect="focus"
                  duration={1}
                  delay={index * 0.12}
                  ease="power2.out"
                  threshold={0.18}
                  once={false}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-forest/25 hover:shadow-soft">
                    <Link
                      href={`/services/${service.slug}`}
                      className={`relative block aspect-[16/10] overflow-hidden ${isDarkBg ? "bg-ink" : "bg-forest/5"}`}
                    >
                      <Image
                        src={service.heroImage}
                        alt={service.heroImageAlt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className={
                          isDarkBg
                            ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                            : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        }
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="relative mb-4 h-14 w-full overflow-hidden rounded-xl border border-forest/10 bg-white p-2">
                        <Image
                          src={service.logo}
                          alt={service.logoAlt}
                          fill
                          sizes="280px"
                          className="object-contain p-1.5"
                        />
                      </div>
                      <h3 className="font-display text-2xl text-forest">
                        <Link
                          href={`/services/${service.slug}`}
                          className="transition-colors hover:text-gold-deep"
                        >
                          {service.name}
                        </Link>
                      </h3>
                      <p className="mt-2.5 flex-1 text-[0.92rem] leading-relaxed text-muted">
                        {homeServiceTaglines[service.slug] ?? service.summary}
                      </p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="link-arrow mt-5"
                      >
                        Learn more
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </FadeContent>
              );
            })}
          </div>
        </Container>
      </section>

      {/* About Our Hospitality */}
      <section className="relative overflow-x-clip bg-ivory py-16 sm:py-24">
        <Container>
          <FadeContent
            effect="focus"
            duration={0.95}
            ease="power2.out"
            threshold={0.15}
            once={false}
          >
            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end lg:gap-14">
              <SectionHeading
                eyebrow="About Ayu Lanka"
                title={
                  <>
                    Traditional healing,
                    <br />
                    <span className="italic text-gold-deep">modern facilities.</span>
                  </>
                }
                intro="Founded in 2010 with two nursing staff, Ayu Lanka now brings together five Ayurvedic doctors and over fifty staff across three Sri Lankan centres."
              />

              <div className="flex shrink-0 flex-wrap gap-3 lg:pb-1.5">
                <ButtonLink href="/about" variant="forest">
                  Our story
                </ButtonLink>
                <ButtonLink href="/about/facilities" variant="secondary">
                  Facilities
                </ButtonLink>
                <ButtonLink href="/treatments" variant="secondary" showArrow>
                  Treatments
                </ButtonLink>
              </div>
            </div>
          </FadeContent>

          <dl className="mt-9 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-4">
            {site.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-3 rounded-2xl border border-forest/10 bg-sand/70 px-4 py-3.5 sm:block"
              >
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl leading-none text-forest sm:mt-1.5">
                  <AnimatedStatValue
                    value={stat.value}
                    countTo={stat.countTo}
                  />
                </dd>
              </div>
            ))}
          </dl>

          <FacilityShowcase
            items={facilityShowcaseItems}
            className="mt-8 sm:mt-10"
          />
        </Container>
      </section>

      {/* Signature Programmes */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Programmes"
              title="Time to heal."
              intro="Short day retreats to 21-day Panchakarma stays in Sigiriya and Wattala."
            />
            <ButtonLink href="/programmes" variant="secondary" className="shrink-0">
              All programmes
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProgrammes.slice(0, 3).map((programme) => (
              <ProgrammeCard key={programme.slug} programme={programme} />
            ))}
          </div>
        </Container>
      </section>

      {/* Chairman's Message */}
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-forest/10 shadow-soft">
                <Image
                  src="/images/dr-chamila-portrait.png"
                  alt="Dr. Chamila Nishadari, Co-founder and Chairman of Ayu Lanka"
                  fill
                  sizes="(min-width: 1024px) 32vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 rounded-2xl border border-forest/10 bg-sand px-5 py-4">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                  Keerthi Sri Lankabhimani · Desha Shakthi · Vidya Bhushana
                </p>
                <p className="mt-1 font-display text-xl text-forest">
                  Dr. Chamila Nishadari
                </p>
                <p className="mt-0.5 text-[0.78rem] text-muted">
                  BAMS (Hons) University of Colombo · Reg No 13429
                </p>
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Chairman's message"
                title={
                  <>
                    “Wellness is a right,
                    <br />
                    <span className="italic text-gold-deep">not a privilege.”</span>
                  </>
                }
              />
              <blockquote className="mt-6 space-y-4 border-l-2 border-gold pl-5 text-[0.98rem] leading-relaxed text-muted">
                <p>
                  “Nestled in the heart of Sri Lanka lies a treasure trove of ancient wisdom and authentic medicinal practices. At Ayu Lanka, we harness traditional Sri Lankan medicine and Ayurveda to guide our approach to healing — caring for body, mind, and spirit together.”
                </p>
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/doctors/dr-chamila-nishadari" variant="forest">
                  Dr. Chamila Nishadari
                </ButtonLink>
                <ButtonLink href="/doctors" variant="secondary" showArrow>
                  Our clinical team
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Polaroid Marquee Gallery */}
      <PolaroidGallerySection />

      {/* Three Locations */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Three locations"
              title="Wattala · Sigiriya · Kottawa"
            />
            <ButtonLink href="/locations" variant="secondary" className="shrink-0">
              All locations
            </ButtonLink>
          </div>
          <ScrollStack
            useWindowScroll
            smoothScroll={false}
            stackPosition="15%"
            itemDistance={48}
            itemStackDistance={20}
            itemScale={0.045}
            baseScale={0.86}
            dimAmount={0.18}
            tiltAmount={1.5}
            rotationAmount={0.8}
            holdDistance={64}
            className="mt-10 [&_.scroll-stack__inner]:px-0"
          >
            {locations.map((location) => (
              <ScrollStackItem
                key={location.slug}
                itemClassName="!h-auto !p-0 !bg-ivory overflow-hidden border border-forest/15"
              >
                <article className="group relative grid md:grid-cols-[1.05fr_1fr]">
                  <div className="relative aspect-[16/9] overflow-hidden md:aspect-auto md:min-h-[340px]">
                    <Image
                      src={location.image}
                      alt={location.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 45vw, 95vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-forest-deep/10 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink">
                      {location.type}
                    </span>
                    <p className="absolute bottom-4 left-4 font-display text-2xl text-ivory sm:text-3xl">
                      {location.shortName}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:p-7 lg:p-9">
                    <div>
                      <h3 className="text-[1.45rem] leading-tight text-forest sm:text-[1.7rem]">
                        <Link
                          href={`/locations/${location.slug}`}
                          className="after:absolute after:inset-0"
                        >
                          {location.name}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted sm:mt-3">
                        {location.summary}
                      </p>
                      <dl className="mt-4 space-y-2 border-t border-forest/10 pt-4 text-[0.82rem] text-muted sm:mt-5">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                          <dd>{location.address.slice(0, 2).join(", ")}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                          <dd>{location.hours}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                          <dd>{location.phone}</dd>
                        </div>
                      </dl>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-forest">
                      Visit {location.shortName}
                      <ArrowUpRight
                        className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
