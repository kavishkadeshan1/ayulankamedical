import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { LocationCard } from "@/components/location-card";
import { InteractiveLocationMap } from "@/components/interactive-location-map";
import { ChromaGrid, type ChromaItem } from "@/components/chroma-grid";
import { ContactForm } from "@/components/contact-form";
import { LocationMapExplorer } from "@/components/location-map-explorer";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { locations } from "@/content/locations";
import { ButtonLink } from "@/components/button";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Our Locations in Sri Lanka",
  description:
    "Visit Ayu Lanka in Wattala, Sigiriya, or Kottawa. Flagship Ayurveda hospital near Colombo, wellness centre in the Cultural Triangle, and clinic in Pannipitiya.",
  path: "/locations",
  image: "/images/hospital-exterior.jpg",
});

const branchShowcase: ChromaItem[] = [
  {
    image: "/images/branches/wattala/wattala-hero.webp",
    alt: "Reception lounge at Ayu Lanka Wattala hospital",
    title: "Wattala Hospital",
    subtitle: "Reception lounge · Flagship centre",
    accent: "#14372f",
    href: "/locations/wattala",
  },
  {
    image: "/images/branches/sigiriya/sigiriya-4.jpg",
    alt: "Shirodhara therapy at Ayu Lanka Sigiriya",
    title: "Sigiriya Wellness Centre",
    subtitle: "Classical Shirodhara suite",
    accent: "#7d5a2c",
    href: "/locations/sigiriya",
  },
  {
    image: "/images/branches/kottawa/kottawa-1.webp",
    alt: "Reception lobby at Ayu Lanka Kottawa clinic",
    title: "Kottawa Clinic",
    subtitle: "Reception lobby · Pannipitiya",
    accent: "#a65d45",
    href: "/locations/kottawa",
  },
  {
    image: "/images/branches/sigiriya/sigiriya-3.jpg",
    alt: "Padalankara foot therapy at Ayu Lanka Sigiriya",
    title: "Sigiriya Gardens",
    subtitle: "Padalankara foot therapy",
    accent: "#7d5a2c",
    href: "/locations/sigiriya",
  },
  {
    image: "/images/branches/wattala/wattala-5.webp",
    alt: "Doctor consultation at Ayu Lanka Wattala",
    title: "Wattala Consultations",
    subtitle: "One-to-one physician room",
    accent: "#14372f",
    href: "/locations/wattala",
  },
  {
    image: "/images/branches/kottawa/kottawa-3.webp",
    alt: "Herbal steam therapy room at Ayu Lanka Kottawa",
    title: "Kottawa Treatment Suite",
    subtitle: "Private herbal steam care",
    accent: "#a65d45",
    href: "/locations/kottawa",
  },
];

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Locations", href: "/locations" }])}
      />
      <PageHero
        eyebrow="Our locations"
        title={
          <>
            Wattala, Sigiriya
            <br />
            <span className="italic text-gold">&amp; Kottawa.</span>
          </>
        }
        intro="A flagship Ayurvedic hospital near Colombo, a wellness centre in the Cultural Triangle, and a doctor-led clinic in Pannipitiya."
        image="/images/hospital-exterior.jpg"
        imageAlt="Ayu Lanka Ayurveda Hospital building in Wattala"
        breadcrumbs={[{ name: "Locations" }]}
        actions={
          <>
            <ButtonLink href="#locations-enquiry" size="lg" showArrow>
              Book a branch visit
            </ButtonLink>
            <ButtonLink href="#branch-directory" variant="outline-light" size="lg">
              Explore branches
            </ButtonLink>
          </>
        }
      />

      <section id="branch-directory" className="bg-sand py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Three centres"
            title="Find your nearest branch."
            intro="Each Ayu Lanka centre offers physician-led Ayurvedic consultations and authentic therapies prepared with traditional herbal formulations."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {locations.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-forest/10 bg-ivory py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Find your centre"
            title="Care, wherever you are."
            intro="Explore our three Ayurvedic centres across Sri Lanka. Choose a pin to see branch details, explore the centre, or open directions."
          />
          <div className="mt-10">
            <InteractiveLocationMap />
          </div>
        </Container>
      </section>

      <section className="border-y border-forest/10 bg-ivory py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Inside our branches"
            title="Spaces built for calm healing."
            intro="Clinical consultation rooms, private treatment suites, and serene reception spaces across all three locations."
          />
          <div className="mt-10">
            <ChromaGrid
              items={branchShowcase}
              columns={3}
              minCardWidth={240}
              gap={18}
              radius={260}
              grayscale={0.35}
              dim={0.03}
              glow={0.35}
              borderGlow={0.85}
              aspectRatio="16 / 10"
              cardRadius={8}
              theme="light"
            />
          </div>
        </Container>
      </section>

      <section id="locations-enquiry" className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Directions & contact"
                title="Visit or enquire directly."
                intro="Select your preferred branch in the form or use the details below to contact a centre directly."
              />

              <div className="mt-8">
                <LocationMapExplorer locations={locations} />
              </div>

              <div className="mt-6 space-y-4">
                {locations.map((location) => (
                  <div
                    key={location.slug}
                    className="rounded-2xl border border-forest/10 bg-ivory p-5 transition-colors hover:border-forest/30"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl text-forest">{location.name}</h3>
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-gold-deep">
                        {location.type}
                      </span>
                    </div>
                    <div className="mt-3 grid gap-2 text-[0.84rem] text-muted sm:grid-cols-2">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                        <span>{location.address.slice(0, 2).join(", ")}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                        <span>{location.hours}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums sm:col-span-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                        <a href={location.phoneHref} className="font-semibold text-forest hover:text-gold-deep">
                          {location.phone}
                        </a>
                        {location.secondaryPhone && location.secondaryPhoneHref && (
                          <>
                            <span className="text-forest/30">/</span>
                            <a href={location.secondaryPhoneHref} className="font-semibold text-forest hover:text-gold-deep">
                              {location.secondaryPhone}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-forest/10 pt-4">
                      <a
                        href={location.phoneHref}
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-4 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-forest-deep"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        Call branch
                      </a>
                      <a
                        href={site.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-forest/15 bg-sand/60 px-4 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-forest transition-colors hover:border-forest/35 hover:bg-sand"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-forest/15 bg-ivory p-7 shadow-soft sm:p-10 lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-gold-deep">Branch enquiry form</p>
              <h2 className="mt-3 text-3xl text-forest">Ask about an appointment</h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                Choose the Wattala, Sigiriya, or Kottawa branch and our clinical coordinators will reply within one business day.
              </p>
              <ContactForm showBranchSelector className="mt-7" />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        image="/images/branches/wattala/wattala-hero.webp"
        imageAlt="Reception at Ayu Lanka Ayurveda Hospital"
      />
    </>
  );
}
