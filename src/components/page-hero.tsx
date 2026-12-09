import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { ImmersiveParticlesLazy } from "@/components/immersive-particles-lazy";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  breadcrumbs,
  actions,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  align?: "left" | "center";
}) {
  if (image) {
    return (
      <section className="relative overflow-hidden border-b border-forest/15 bg-forest-deep text-ivory">
        <ImmersiveParticlesLazy
          variant="ambient"
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
        />
        <Container className="relative z-10 grid items-center gap-7 py-8 md:grid-cols-[1.15fr_.85fr] md:gap-12 md:py-12">
          <div className="relative order-last aspect-[2/1] overflow-hidden rounded-2xl border border-ivory/10 shadow-soft md:aspect-[4/3]">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              priority
              sizes="(min-width:768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            {breadcrumbs && (
              <Breadcrumbs items={breadcrumbs} tone="light" className="mb-6" />
            )}
            <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
              {eyebrow && (
                <p
                  className={cn(
                    "eyebrow mb-4 text-gold",
                    align === "center" && "justify-center"
                  )}
                >
                  {eyebrow}
                </p>
              )}
              <h1 className="text-[2.5rem] leading-[0.98] text-ivory sm:text-5xl lg:text-[4rem]">
                {title}
              </h1>
              {intro && (
                <div className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-ivory/78 sm:text-[1.08rem]">
                  {intro}
                </div>
              )}
              {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="border-b border-forest/10 bg-sand">
      <Container className="py-10 sm:py-14">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6" />}
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow && (
            <p
              className={cn(
                "eyebrow mb-4 text-gold-deep",
                align === "center" && "justify-center"
              )}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="text-[2.5rem] leading-[0.99] text-forest sm:text-5xl lg:text-[3.8rem]">
            {title}
          </h1>
          {intro && (
            <div className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-[1.06rem]">
              {intro}
            </div>
          )}
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </Container>
    </section>
  );
}
