import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Programme } from "@/content/programmes";
import { cn } from "@/lib/utils";

export function ProgrammeCard({
  programme,
  className,
}: {
  programme: Programme;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/8 bg-ivory shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:shadow-soft",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={programme.image}
          alt={programme.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/92 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {programme.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest/80 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ivory backdrop-blur">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {programme.location}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.17em] text-gold-deep">
          {programme.tagline}
        </p>
        <h3 className="mt-2 text-[1.6rem] leading-tight text-forest">
          <Link href={`/programmes/${programme.slug}`} className="after:absolute after:inset-0">
            {programme.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-muted">
          {programme.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-forest">
          View programme
          <ArrowRight className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
