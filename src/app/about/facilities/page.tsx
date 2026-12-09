import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Check,
  Droplet,
  Droplets,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Home,
  MapPin,
  Pill,
  ReceiptText,
  ShoppingBasket,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import {
  facilities,
  facilityCategories,
  getFacilitiesByCategory,
  getFacilitiesByLocation,
  type Facility,
} from "@/content/facilities";
import { locations } from "@/content/locations";

export const metadata = buildMetadata({
  title: "Facilities — Clinical Rooms, Lab & Herbal Pharmacy",
  description:
    "Clinical, therapy, laboratory, pharmacy, wellness and support facilities across Ayu Lanka Wattala, Sigiriya, and Kottawa.",
  path: "/about/facilities",
  image: "/images/clinic-reception.jpg",
});

const iconMap = {
  Stethoscope,
  Sparkles,
  Droplets,
  FlaskConical,
  HeartPulse,
  Pill,
  ShoppingBasket,
  Activity,
  HeartHandshake,
  Users,
  Droplet,
  ReceiptText,
  Home,
} as const;

const locationHrefMap: Record<"Wattala" | "Sigiriya" | "Kottawa", string> = {
  Wattala: "/locations/wattala",
  Sigiriya: "/locations/sigiriya",
  Kottawa: "/locations/kottawa",
};

const featuredSpaces = [
  {
    title: "Consultation & Counselling",
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Private doctor consultation room at Ayu Lanka",
    href: "/services/prime-care",
    label: "Prime Care",
  },
  {
    title: "Therapy & Panchakarma Rooms",
    image: "/images/sigiriya-treatment-room.jpg",
    imageAlt: "Ayurvedic therapy room at Ayu Lanka Sigiriya",
    href: "/services/elite-care",
    label: "Elite Care",
  },
  {
    title: "Laboratory & Diagnostics",
    image: "/images/clinic-detail.jpg",
    imageAlt: "Diagnostic and laboratory area at Ayu Lanka Wattala",
    href: "/locations/wattala",
    label: "Wattala Hospital",
  },
  {
    title: "Herbal Mart & Pharmacy",
    image: "/images/clinic-pharmacy.jpg",
    imageAlt: "Herbal Mart retail pharmacy and dispensing counter",
    href: "/services/herbal-mart",
    label: "Herbal Mart",
  },
] as const;

function FacilityCard({ facility }: { facility: Facility }) {
  const Icon = iconMap[facility.icon as keyof typeof iconMap] || Stethoscope;

  return (
    <article className="flex h-full flex-col rounded-2xl border border-forest/10 bg-sand p-5 transition-all duration-300 hover:border-forest/25 hover:shadow-soft sm:p-6">
      <div className="flex items-start gap-3.5">
        <div
          className="mt-0.5 shrink-0 rounded-xl bg-gold/15 p-2.5 text-gold-deep"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl leading-snug text-forest">
            {facility.name}
          </h3>
        </div>
      </div>

      <p className="mt-3 flex-1 text-[0.88rem] leading-relaxed text-muted">
        {facility.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-forest/10 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {facility.availableAt.map((location) => (
            <Link
              key={location}
              href={locationHrefMap[location]}
              className="inline-flex items-center gap-1 rounded-full border border-forest/12 bg-ivory px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.08em] text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
              {location}
            </Link>
          ))}
        </div>

        {facility.relatedServiceHref && facility.relatedServiceLabel && (
          <Link
            href={facility.relatedServiceHref}
            className="inline-flex items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-forest hover:text-gold-deep"
          >
            {facility.relatedServiceLabel}
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "About", href: "/about" },
          { name: "Facilities", href: "/about/facilities" },
        ])}
      />

      <PageHero
        eyebrow="Our facilities"
        title="Facilities"
        intro="Consultation suites, therapy rooms, diagnostics, pharmacy, and support spaces across our three centres."
        image="/images/clinic-reception.jpg"
        imageAlt="Reception and patient waiting area at Ayu Lanka Ayurveda Hospital"
        breadcrumbs={[
          { name: "About", href: "/about" },
          { name: "Facilities" },
        ]}
        actions={
          <ButtonLink href="#by-location" variant="outline-light" size="lg">
            Compare locations
          </ButtonLink>
        }
      />

      {/* Quick Category Jump Strip */}
      <section className="border-b border-forest/10 bg-ivory py-6">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.86rem] font-semibold text-forest">
            {facilities.length} facilities across Wattala, Sigiriya &amp; Kottawa
          </p>
          <nav aria-label="Facility categories" className="flex flex-wrap gap-2">
            {facilityCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id.toLowerCase()}`}
                className="rounded-full border border-forest/15 bg-sand px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                {category.id}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Featured Spaces Photo Grid */}
      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredSpaces.map((space) => (
              <Link
                key={space.title}
                href={space.href}
                className="group overflow-hidden rounded-2xl border border-forest/10 bg-ivory shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest/5">
                  <Image
                    src={space.image}
                    alt={space.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 95vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                    {space.label}
                  </p>
                  <h2 className="mt-1 font-display text-lg text-forest group-hover:text-gold-deep">
                    {space.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Directory by Category */}
      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="space-y-14">
            {facilityCategories.map((category) => {
              const items = getFacilitiesByCategory(
                category.id as Facility["category"]
              );
              return (
                <div
                  key={category.id}
                  id={category.id.toLowerCase()}
                  className="scroll-mt-24 border-t border-forest/10 pt-10 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                      <p className="eyebrow text-gold-deep">{category.id}</p>
                      <h2 className="mt-2 font-display text-3xl text-forest">
                        {category.label}
                      </h2>
                    </div>
                    <span className="w-fit rounded-full border border-forest/12 bg-sand px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-forest">
                      {items.length} {items.length === 1 ? "facility" : "facilities"}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((facility) => (
                      <FacilityCard key={facility.id} facility={facility} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* By Branch Comparison */}
      <section id="by-location" className="scroll-mt-24 bg-sand py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="By location"
            title="Available at each centre."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {locations.map((loc) => {
              const branchFacilities = getFacilitiesByLocation(
                loc.shortName as "Wattala" | "Sigiriya" | "Kottawa"
              );
              return (
                <div
                  key={loc.slug}
                  className="flex h-full flex-col rounded-3xl border border-forest/10 bg-ivory p-6 sm:p-7"
                >
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                    {loc.type}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl text-forest">
                    {loc.name}
                  </h3>
                  <p className="mt-1.5 text-[0.84rem] text-muted">{loc.hours}</p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-forest/10 pt-5">
                    {branchFacilities.map((facility) => (
                      <li
                        key={facility.id}
                        className="flex items-start gap-2.5 text-[0.86rem] leading-snug text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                          aria-hidden="true"
                        />
                        <span>{facility.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <ButtonLink
                      href={`/locations/${loc.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      showArrow
                    >
                      {loc.shortName} branch
                    </ButtonLink>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Visit us"
        title="Arrange a visit."
        image="/images/hospital-exterior.jpg"
        imageAlt="Ayu Lanka Ayurveda Hospital building exterior in Wattala"
      />
    </>
  );
}
