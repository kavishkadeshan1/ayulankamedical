import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Treatment } from "@/content/treatments";
import { cn } from "@/lib/utils";

export function TreatmentCard({
  treatment,
  className,
}: {
  treatment: Treatment;
  className?: string;
}) {
  return (
    <Link
      href={`/treatments/${treatment.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/8 bg-ivory shadow-card transition-all duration-500 hover:-translate-y-0.5 hover:shadow-soft",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={treatment.image}
          alt={treatment.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/92 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest backdrop-blur">
          {treatment.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.55rem] leading-tight text-forest">{treatment.name}</h3>
        <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-muted">
          {treatment.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-forest">
          Explore care
          <ArrowUpRight className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
