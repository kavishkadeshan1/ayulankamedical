"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  src: string;
  alt: string;
  objectPosition?: string;
};

const SLIDES: HeroSlide[] = [
  {
    src: "/images/hospital-exterior.jpg",
    alt: "Ayu Lanka Ayurveda Hospital exterior in Wattala, Sri Lanka",
    objectPosition: "object-[center_42%]",
  },
  {
    src: "/images/clinic-reception.jpg",
    alt: "Classical Shirodhara herbal oil therapy at Ayu Lanka",
    objectPosition: "object-[center_32%]",
  },
  {
    src: "/images/foot-therapy.jpg",
    alt: "Traditional Ayurvedic foot care on the garden veranda in Sigiriya",
    objectPosition: "object-[center_45%]",
  },
  {
    src: "/images/hero-sigiriya.jpg",
    alt: "Sigiriya Rock Fortress and lush greenery near Ayu Lanka Wellness Centre",
    objectPosition: "object-[center_45%]",
  },
];

const SLIDE_DURATION_MS = 6000;

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + SLIDES.length) % SLIDES.length;
      if (normalized === active) return;
      setPrevious(active);
      setActive(normalized);
    },
    [active]
  );

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    timerRef.current = setTimeout(() => {
      setPrevious(active);
      setActive((active + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, paused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(dx < 0 ? active + 1 : active - 1);
    }
  };

  return (
    <section
      aria-label="Ayu Lanka Ayurveda Hospital"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="hero-viewport relative isolate flex flex-col items-center justify-center overflow-hidden bg-forest-deep text-white lg:max-h-[860px]"
    >
      {/* 4-image zooming background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {SLIDES.map((slide, index) => {
          const isActive = index === active;
          const isExiting = index === previous;
          const shouldAnimate = isActive || isExiting;

          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 will-change-[opacity]",
                isActive
                  ? "z-10 opacity-100 transition-opacity duration-[1200ms] ease-in-out"
                  : isExiting
                    ? "z-0 opacity-100"
                    : "z-0 opacity-0"
              )}
            >
              <div
                className={cn(
                  "relative h-full w-full will-change-transform backface-hidden",
                  shouldAnimate && `hero-kenburns-${index}`
                )}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  loading="eager"
                  sizes="100vw"
                  className={cn("object-cover", slide.objectPosition ?? "object-center")}
                />
              </div>
            </div>
          );
        })}

        {/* Clean subtle scrim for crisp text legibility */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/45 via-black/35 to-black/65" />
      </div>

      {/* Previous / Next slide controls */}
      <button
        type="button"
        onClick={() => goTo(active - 1)}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/85 transition-colors hover:bg-black/45 hover:text-white md:flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => goTo(active + 1)}
        aria-label="Next image"
        className="absolute right-4 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/85 transition-colors hover:bg-black/45 hover:text-white md:flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Formal Centered Hero Typography */}
      <Container className="relative z-30 pt-10 pb-20 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3.5 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-ivory/85 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] sm:mb-4 sm:text-xs">
            Doctor-Led Ayurveda · Since 2010
          </p>

          <h1 className="font-display text-[clamp(2.05rem,9.2vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-[clamp(2.8rem,5.2vw,4.35rem)]">
            Traditional Ayurveda,
            <br />
            Modern Clinical Care
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] font-normal leading-relaxed text-white/92 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] sm:mt-5 sm:max-w-2xl sm:text-[1.125rem]">
            Authentic Ayurvedic consultations, classical Panchakarma therapies, and herbal medicine across Wattala, Sigiriya, and Kottawa since 2010.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
            <ButtonLink
              href="/contact"
              variant="light"
              size="lg"
              showArrow
              className="w-full max-w-[16.5rem] bg-ivory text-forest-deep shadow-md hover:bg-sand sm:w-auto sm:max-w-none"
            >
              Make an Enquiry
            </ButtonLink>
            <ButtonLink
              href="/services"
              variant="outline-light"
              size="lg"
              className="w-full max-w-[16.5rem] border-white/60 bg-black/20 text-white hover:border-white hover:bg-white hover:text-forest-deep sm:w-auto sm:max-w-none"
            >
              Explore Services
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Minimal slide dots + subtle bottom scroll cue */}
      <div className="absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3">
        <div
          className="flex items-center gap-2.5"
          role="tablist"
          aria-label="Hero slides"
        >
          {SLIDES.map((slide, index) => {
            const isActive = index === active;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300 sm:h-2.5",
                  isActive ? "w-7 bg-white" : "w-2 bg-white/45 hover:bg-white/75 sm:w-2.5"
                )}
              />
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className="hero-scroll-line block h-6 w-px bg-gradient-to-b from-white/75 to-transparent"
        />
      </div>
    </section>
  );
}
