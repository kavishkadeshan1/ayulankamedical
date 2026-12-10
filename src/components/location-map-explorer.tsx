"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import type { Location } from "@/content/locations";
import { cn } from "@/lib/utils";

export function LocationMapExplorer({
  locations,
}: {
  locations: Location[];
}) {
  const [selectedSlug, setSelectedSlug] = useState(locations[0]?.slug ?? "");
  const selectedLocation = locations.find(
    ({ slug }) => slug === selectedSlug
  );

  if (!selectedLocation) return null;

  return (
    <div className="overflow-hidden rounded-3xl border border-forest/15 bg-ivory shadow-card">
      <div className="flex flex-col gap-4 border-b border-forest/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow text-gold-deep">Map & directions</p>
          <p className="mt-1 text-sm text-muted">
            Select a branch to see its location.
          </p>
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Choose a branch map"
        >
          {locations.map((location) => {
            const isSelected = location.slug === selectedSlug;

            return (
              <button
                key={location.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSlug(location.slug)}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-[0.72rem] font-bold uppercase tracking-[0.1em] transition-colors",
                  isSelected
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/15 bg-sand/50 text-forest hover:border-forest/35 hover:bg-sand"
                )}
              >
                {location.shortName}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <iframe
          key={selectedLocation.slug}
          title={`Map of Ayu Lanka ${selectedLocation.shortName}`}
          src={selectedLocation.embedMapUrl}
          className="h-[360px] w-full border-0 sm:h-[430px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-forest/10 bg-ivory/95 px-5 py-4 backdrop-blur">
          <p className="flex min-w-0 items-center gap-2 text-[0.82rem] font-semibold text-forest">
            <MapPin className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span className="truncate">{selectedLocation.name}</span>
          </p>
          <a
            href={selectedLocation.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-forest hover:text-gold-deep"
          >
            Open map
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
