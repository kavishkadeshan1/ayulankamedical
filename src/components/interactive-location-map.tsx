"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { locations } from "@/content/locations";
import { MapLibreBranchMap } from "@/components/maplibre-branch-map";

export function InteractiveLocationMap() {
  const [selectedSlug, setSelectedSlug] = useState("wattala");
  const selectedLocation = locations.find(({ slug }) => slug === selectedSlug);
  const selectLocation = useCallback((slug: string) => setSelectedSlug(slug), []);

  if (!selectedLocation) {
    throw new Error(`Unknown Ayu Lanka location: ${selectedSlug}`);
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-forest/15 bg-ivory shadow-soft lg:grid-cols-[0.85fr_1.15fr]">
      <div className="relative min-h-[500px] overflow-hidden bg-[#e5eee9] sm:min-h-[550px]">
        <MapLibreBranchMap
          selectedSlug={selectedSlug}
          onSelect={selectLocation}
        />
        <div className="pointer-events-none absolute left-5 right-5 top-5 z-10 flex items-center justify-between gap-3">
          <div className="rounded-full border border-forest/10 bg-ivory/95 px-3.5 py-2 shadow-card">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest">
              Our island of healing
            </p>
            <p className="mt-0.5 text-[0.65rem] text-muted">Sri Lanka · Since 2010</p>
          </div>
          <span className="rounded-full border border-forest/10 bg-ivory/90 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-forest">
            3 centres
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-4 left-5 z-10">
          <p className="rounded-full border border-forest/10 bg-ivory/90 px-3.5 py-2 text-[0.62rem] font-medium text-forest/75 shadow-card">
            Town-area pins · Directions for exact address
          </p>
        </div>
      </div>

      <article
        className="flex min-h-[500px] flex-col sm:min-h-[550px]"
        aria-live="polite"
      >
        <div className="relative min-h-[220px] flex-1 overflow-hidden sm:min-h-[280px]">
          <Image
            key={selectedLocation.image}
            src={selectedLocation.image}
            alt={selectedLocation.imageAlt}
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
          <span className="absolute left-6 top-6 rounded-full bg-gold px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-ink">
            {selectedLocation.type}
          </span>
          <div className="absolute bottom-6 left-6 right-6 text-ivory sm:bottom-7 sm:left-8 sm:right-8">
            <p className="eyebrow text-gold">{selectedLocation.shortName} · Sri Lanka</p>
            <h3 className="mt-2 text-3xl sm:text-4xl">{selectedLocation.name}</h3>
            <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-ivory/80">
              {selectedLocation.tagline}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <p className="text-[0.9rem] leading-relaxed text-muted">
            {selectedLocation.summary}
          </p>
          <div className="mt-5 grid gap-3 border-y border-forest/10 py-4 text-[0.82rem] text-muted sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>{selectedLocation.address.slice(0, 2).join(", ")}</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>{selectedLocation.hours}</span>
            </p>
            <a
              href={selectedLocation.phoneHref}
              className="flex items-center gap-2 font-semibold text-forest hover:text-gold-deep sm:col-span-2"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              {selectedLocation.phone}
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/locations/${selectedLocation.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-[0.8rem] font-semibold text-ivory transition-colors hover:bg-forest-soft"
            >
              Explore this centre
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={selectedLocation.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/20 px-5 text-[0.8rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest/5"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Directions
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
