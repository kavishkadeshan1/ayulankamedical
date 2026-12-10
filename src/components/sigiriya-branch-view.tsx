"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  TrainFront,
} from "lucide-react";
import type { Location } from "@/content/locations";
import type { Programme } from "@/content/programmes";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { CtaBand } from "@/components/cta-band";
import { PixelSwap } from "@/components/pixel-swap";
import { InfiniteMenu, type InfiniteMenuItem } from "@/components/infinite-menu";
import { cn } from "@/lib/utils";

const sigiriyaOfferings = [
  {
    category: "Full-Day Retreat",
    title: "Sarvanga Santhi",
    description:
      "A complete full-day rejuvenation journey combining therapeutic massages, Shirodhara, Pizhichil oil therapy, herbal body wraps, facial care, herbal bath immersion, and a nourishing Ayurvedic lunch.",
  },
  {
    category: "Signature Therapy",
    title: "Pure Relaxation Therapy",
    description:
      "Soothing full-body therapy using warm sesame-based herbal oils or gentle herbal powders to relieve muscular fatigue, calm travel tension, and deeply nourish the skin.",
  },
  {
    category: "Head & Sleep",
    title: "Sheershananda",
    description:
      "A restorative head and scalp therapy with herbal applications designed to ease mental fatigue and headaches, calm the nervous system, and support restful sleep.",
  },
  {
    category: "Foot Care",
    title: "Padalankara",
    description:
      "Traditional Ayurvedic foot treatment ideal after exploring Sigiriya Rock — easing tired legs, improving circulation, and balancing reflex points.",
  },
  {
    category: "Facial Rejuvenation",
    title: "Wakthra Lalani",
    description:
      "Natural herbal facial ritual featuring gentle cleansing, exfoliation, nourishing packs (turmeric, milk, fruit, or aroma extracts), facial massage, and toning.",
  },
  {
    category: "Specialised Care",
    title: "Chiththa Sanraksha & Charma Deepani",
    description:
      "Targeted classical therapies pairing Chiththa Sanraksha for mental clarity and calm with Charma Deepani for deep body nourishment and natural skin radiance.",
  },
  {
    category: "3-Hour Packages",
    title: "Kumara Kumari Sobha & Krushakarani",
    description:
      "Curated three-hour signature sessions crafted either for youthful radiance and vitality (Kumara Kumari Sobha) or focused therapeutic recovery (Krushakarani).",
  },
  {
    category: "Care Pillars",
    title: "Prime Care, Elite Care & Herbal Mart",
    description:
      "Physician-led consultations covering Dinacharya and Ritucharya lifestyle guidance, classical treatments, and in-house organic herbal formulations.",
  },
];

const galleryDescriptions: Record<string, string> = {
  "Classical Shirodhara therapy":
    "Continuous stream of warm medicated oil over the forehead for deep nervous-system calm.",
  "Padalankara foot therapy":
    "Restorative Ayurvedic foot reflexology to ease fatigue after exploring the Cultural Triangle.",
  "Wakthra Lalani facial care":
    "Natural herbal cleansing, botanical face packs, and nourishing facial massage.",
  "Synchronised Abhyanga therapy":
    "Warm sesame-based herbal oil massage restoring circulation and muscular ease.",
  "Garden wellness sanctuary":
    "Open-air garden stillness surrounded by Sri Lanka's dry-zone greenery.",
  "Herbal wellness suite":
    "In-house organic oils and traditional preparations crafted for individual treatment plans.",
  "Private Shirodhara suite":
    "Handcrafted brass Shirodhara vessel inside a quiet private treatment suite.",
  "Timber treatment room":
    "Warm timber beds and calm lighting designed for unhurried physician-led care.",
};

export function SigiriyaBranchView({
  location,
  programmes,
}: {
  location: Location;
  programmes: Programme[];
}) {
  const [swapActive, setSwapActive] = useState(false);

  const menuItems = useMemo<InfiniteMenuItem[]>(
    () =>
      location.gallery.map((photo) => ({
        image: photo.src,
        title: photo.caption,
        description: galleryDescriptions[photo.caption] ?? photo.alt,
        link: "#branch-enquiry",
      })),
    [location.gallery]
  );

  return (
    <>
      <PageHero
        eyebrow={`${location.type} · ${location.shortName}`}
        title={location.name}
        intro={location.tagline}
        image="/images/hero-sigiriya.jpg"
        imageAlt={location.imageAlt}
        breadcrumbs={[
          { name: "Locations", href: "/locations" },
          { name: location.shortName },
        ]}
        actions={
          <>
            <ButtonLink href="#branch-enquiry" size="lg" showArrow>
              Book a Sigiriya session
            </ButtonLink>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/40 px-6 text-[0.8rem] font-bold uppercase tracking-[0.11em] text-ivory transition-colors hover:bg-ivory hover:text-forest"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </>
        }
      />

      {/* Key Branch Information Bar */}
      <section className="border-b border-forest/10 bg-ivory">
        <Container>
          <dl className="grid divide-y divide-forest/10 md:grid-cols-3 md:divide-y-0">
            <div className="py-6 md:pr-8">
              <dt className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location
              </dt>
              <dd className="mt-2 text-[0.94rem] leading-relaxed text-forest">
                {location.address.join(", ")}
              </dd>
            </div>
            <div className="py-6 md:border-l md:border-forest/10 md:px-8">
              <dt className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Direct contact
              </dt>
              <dd className="mt-2 text-[0.94rem] leading-relaxed text-forest">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={location.phoneHref}
                    className="font-semibold hover:text-gold-deep"
                  >
                    {location.phone}
                  </a>
                  {location.secondaryPhone && location.secondaryPhoneHref && (
                    <>
                      <span className="text-forest/30">/</span>
                      <a
                        href={location.secondaryPhoneHref}
                        className="font-semibold hover:text-gold-deep"
                      >
                        {location.secondaryPhone}
                      </a>
                    </>
                  )}
                </div>
                <a
                  href={`mailto:${location.email}`}
                  className="mt-1 block text-[0.86rem] text-muted hover:text-forest"
                >
                  {location.email}
                </a>
              </dd>
            </div>
            <div className="py-6 md:border-l md:border-forest/10 md:pl-8">
              <dt className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Opening hours
              </dt>
              <dd className="mt-2 text-[0.94rem] leading-relaxed text-forest">
                {location.hours}
                <span className="mt-0.5 block text-[0.82rem] text-muted">
                  Open daily for travellers and residents
                </span>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Interactive Cultural Triangle Feature with PixelSwap */}
      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow text-gold-deep">Cultural Triangle wellness</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl lg:text-[2.75rem]">
                Where cultural exploration meets deep renewal.
              </h2>
              <div className="rich-text mt-5">
                {location.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {location.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 rounded-xl border border-forest/12 bg-ivory px-3.5 py-2.5 text-[0.86rem] text-forest"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-forest/15 bg-ivory p-1">
                  <button
                    type="button"
                    onClick={() => setSwapActive(false)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[0.74rem] font-semibold transition-colors",
                      !swapActive
                        ? "bg-forest text-ivory"
                        : "text-forest/75 hover:text-forest"
                    )}
                  >
                    Sigiriya Setting
                  </button>
                  <button
                    type="button"
                    onClick={() => setSwapActive(true)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-[0.74rem] font-semibold transition-colors",
                      swapActive
                        ? "bg-forest text-ivory"
                        : "text-forest/75 hover:text-forest"
                    )}
                  >
                    Therapy Sanctuary
                  </button>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  Click photo to swap
                </span>
              </div>

              <div
                onClick={() => setSwapActive((prev) => !prev)}
                className="cursor-pointer overflow-hidden rounded-2xl border border-forest/15 bg-ivory shadow-soft"
              >
                <PixelSwap
                  active={swapActive}
                  trigger="none"
                  pattern="pointer"
                  pixelSize={44}
                  duration={420}
                  pixelDuration={340}
                  randomness={0.18}
                  bounce={0.28}
                  aspectRatio="4 / 3"
                  intro={true}
                  firstContent={
                    <div className="relative h-full w-full">
                      <Image
                        src="/images/sigiriya-fortress.jpg"
                        alt="Sigiriya Rock Fortress rising above the surrounding forest"
                        fill
                        sizes="(min-width: 1024px) 42vw, 95vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-transparent p-5">
                        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold">
                          Minutes away
                        </p>
                        <p className="mt-1 font-display text-xl text-ivory">
                          Sigiriya Rock &amp; Cultural Triangle
                        </p>
                      </div>
                    </div>
                  }
                  secondContent={
                    <div className="relative h-full w-full">
                      <Image
                        src="/images/branches/sigiriya/sigiriya-4.jpg"
                        alt="Classical Shirodhara warm oil therapy at Ayu Lanka Sigiriya"
                        fill
                        sizes="(min-width: 1024px) 42vw, 95vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-transparent p-5">
                        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold">
                          After your climb
                        </p>
                        <p className="mt-1 font-display text-xl text-ivory">
                          Warm oil therapies &amp; physician care
                        </p>
                      </div>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Signature Therapies & Day Packages */}
      <section className="border-y border-forest/10 bg-ivory py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Treatments & packages"
              title="Signature care at Sigiriya."
              intro="Authentic treatments prepared with in-house organic sesame oils, herbal infusions, and classical Sri Lankan Ayurveda."
            />
            <ButtonLink href="#branch-enquiry" variant="secondary" className="shrink-0">
              Enquire for availability
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sigiriyaOfferings.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-forest/12 bg-sand p-5 transition-colors hover:border-forest/30"
              >
                <span className="inline-flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                  <Leaf className="h-3 w-3" aria-hidden="true" />
                  {item.category}
                </span>
                <h3 className="mt-2.5 font-display text-xl leading-snug text-forest">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[0.86rem] leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* InfiniteMenu 3D Gallery of Sigiriya */}
      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Branch gallery"
              title="Inside Ayu Lanka Sigiriya."
              intro="Drag to rotate or use the arrow keys to explore our therapy rooms, Shirodhara suites, and garden sanctuary."
            />
          </div>

          <div className="mt-8 h-[460px] overflow-hidden rounded-2xl border border-forest/15 bg-ivory shadow-soft sm:h-[560px]">
            <InfiniteMenu
              items={menuItems}
              count={140}
              tileSize={0.62}
              roundness={0.18}
              zoom={1.58}
              pullBack={0.9}
              stretch={0.5}
              inertia={0.6}
              autoplay={3.5}
              grayscale={true}
              dim={0.38}
              intro={true}
              showInfo={true}
              theme="light"
              accentColor="#14372f"
              backgroundColor="#fcfaf6"
            />
          </div>
        </Container>
      </section>

      {/* Multi-day Programmes at Sigiriya */}
      {programmes.length > 0 && (
        <section className="border-y border-forest/10 bg-ivory py-14 sm:py-16">
          <Container>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-deep">Extended stays</p>
                <h2 className="mt-2 text-3xl text-forest sm:text-4xl">
                  Programmes at Sigiriya
                </h2>
              </div>
              <Link
                href="/programmes"
                className="link-arrow hidden sm:inline-flex"
              >
                All programmes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
              {programmes.map((programme) => (
                <li key={programme.slug}>
                  <Link
                    href={`/programmes/${programme.slug}`}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="font-display text-xl text-forest">
                        {programme.name}
                      </p>
                      <p className="mt-1 text-[0.78rem] uppercase tracking-[0.12em] text-muted">
                        {programme.duration} · {programme.tagline}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Getting Here & Branch Enquiry */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p className="eyebrow text-gold-deep">Directions & travel</p>
              <h2 className="mt-2 text-3xl text-forest sm:text-4xl">
                Finding us in Kimbissa, Sigiriya
              </h2>
              <div className="mt-6 overflow-hidden rounded-2xl border border-forest/12 bg-ivory shadow-card">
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
                  <div
                    key={item.label}
                    className="rounded-2xl border border-forest/10 bg-ivory p-5"
                  >
                    <div className="flex items-center gap-2">
                      <TrainFront
                        className="h-4 w-4 text-gold-deep"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg text-forest">
                        {item.label}
                      </h3>
                    </div>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={location.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="link-arrow mt-6"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div
              id="branch-enquiry"
              className="rounded-2xl border border-forest/15 bg-ivory p-6 shadow-soft sm:p-8 lg:self-start"
            >
              <p className="eyebrow text-gold-deep">Book or enquire</p>
              <h2 className="mt-2 text-3xl text-forest">
                Reserve your visit at Sigiriya
              </h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                Share your preferred date, therapy interest, or stay duration and
                our Sigiriya coordinators will reply promptly.
              </p>
              <ContactForm
                compact
                defaultBranch={location.name}
                showBranchSelector
                className="mt-6"
              />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Visit Sigiriya"
        title="Plan your day therapy or wellness programme."
        intro="Open daily from 9.00 AM to 10.00 PM on Airport Road, Kimbissa — minutes from Sigiriya Rock Fortress."
        image={location.image}
        imageAlt={location.imageAlt}
      />
    </>
  );
}
