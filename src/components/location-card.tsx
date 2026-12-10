import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import type { Location } from "@/content/locations";
import { BorderGlow } from "@/components/border-glow";
import { cn } from "@/lib/utils";

export function LocationCard({
  location,
  className,
}: {
  location: Location;
  className?: string;
}) {
  return (
    <BorderGlow
      edgeSensitivity={49}
      glowColor="36 52 46"
      backgroundColor="#fcfaf6"
      borderRadius={25}
      glowRadius={80}
      glowIntensity={3}
      coneSpread={25}
      animated={false}
      fillOpacity={0.16}
      colors={["#b8894a", "#14372f", "#a65d45"]}
      className={cn(
        "group h-full transition-transform duration-300 hover:-translate-y-0.5",
        className
      )}
    >
      <article className="relative flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={location.image}
            alt={location.imageAlt}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-forest-deep/5 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink">
            {location.type}
          </span>
          <p className="absolute bottom-4 left-4 font-display text-2xl text-ivory">
            {location.shortName}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-[1.5rem] leading-tight text-forest">
            <Link
              href={`/locations/${location.slug}`}
              className="after:absolute after:inset-0"
            >
              {location.name}
            </Link>
          </h3>
          <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-muted">
            {location.summary}
          </p>
          <dl className="mt-5 space-y-2 border-t border-forest/10 pt-4 text-[0.82rem] text-muted">
            <div className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <dd>{location.address.slice(0, 2).join(", ")}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Clock
                className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <dd>{location.hours}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                aria-hidden="true"
              />
              <dd>{location.phone}</dd>
            </div>
          </dl>
          <span className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-forest">
            Visit {location.shortName}
            <ArrowUpRight
              className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </BorderGlow>
  );
}
