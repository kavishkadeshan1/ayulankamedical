"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
} from "lucide-react";
import { Container } from "@/components/container";
import { ImmersiveParticlesLazy } from "@/components/immersive-particles-lazy";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const highlights = [
  { icon: Stethoscope, label: "Doctor-led consultations" },
  { icon: HeartHandshake, label: "Personalised care plans" },
  { icon: MapPin, label: "Wattala · Sigiriya · Kottawa" },
];

export function CtaBand({
  eyebrow = "Appointments & enquiries",
  title = "Speak with our clinical team.",
  intro = "Arrange a consultation at Wattala, Sigiriya, or Kottawa.",
  image = "/images/sigiriya-fortress.jpg",
  imageAlt = "Sigiriya Rock Fortress rising above the forest",
  primaryLabel = "Request an appointment",
  primaryHref = "/appointments",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const card = cardRef.current;
    if (!outer || !card) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      card.style.transform = "scale(1)";
      card.style.borderRadius = "0px";
      setVisible(true);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // Progress 0 when section top enters near bottom of viewport (0.92 * vh),
      // expanding to 1 as top reaches upper third (0.28 * vh) or bottom is fully visible.
      const startTop = vh * 0.92;
      const endTop = vh * 0.28;
      let progress = (startTop - rect.top) / Math.max(startTop - endTop, 1);

      if (rect.bottom <= vh + 24) {
        progress = 1;
      }

      progress = Math.min(1, Math.max(0, progress));
      // Smooth ease-out curve for the fill expansion
      const eased = 1 - Math.pow(1 - progress, 2.2);

      const scale = 0.91 + 0.09 * eased;
      const radius = 28 * (1 - eased);

      card.style.transform = `scale(${scale.toFixed(4)})`;
      card.style.borderRadius = `${radius.toFixed(1)}px`;

      if (progress > 0.12) {
        setVisible(true);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setVisible(true);
              }
            },
            { threshold: 0.12 }
          )
        : null;

    observer?.observe(outer);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      observer?.disconnect();
    };
  }, []);

  const revealClass = cn(
    "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  );

  return (
    <div ref={outerRef} className="overflow-x-clip bg-sand">
      <section
        ref={cardRef}
        style={{
          transform: "scale(0.91)",
          borderRadius: "28px",
          transformOrigin: "center top",
        }}
        className="relative isolate overflow-hidden bg-forest-deep text-ivory shadow-[0_24px_60px_-20px_rgba(11,34,29,0.55)] will-change-[transform,border-radius]"
      >
        {/* Slowly zooming background photography */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="100vw"
            className="cta-bg-zoom object-cover opacity-50 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/80 to-forest-deep/95 lg:bg-gradient-to-r lg:from-forest-deep/95 lg:via-forest-deep/85 lg:to-forest-deep/55" />
        </div>

        <ImmersiveParticlesLazy
          variant="ambient"
          className="pointer-events-none absolute inset-0 z-0 opacity-80"
        />

        <Container className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            {/* Left column: Eyebrow pill, headline, intro & trust pills */}
            <div>
              <div
                style={{ transitionDelay: "0ms" }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ivory/90 backdrop-blur-md",
                  revealClass
                )}
              >
                <span className="h-2 w-2 rounded-full bg-gold animate-pulse" aria-hidden="true" />
                {eyebrow}
              </div>

              <h2
                style={{ transitionDelay: "90ms" }}
                className={cn(
                  "mt-5 font-display text-[2.35rem] leading-[1.03] tracking-[-0.02em] text-ivory sm:text-5xl lg:text-[3.35rem]",
                  revealClass
                )}
              >
                {title}
              </h2>

              <p
                style={{ transitionDelay: "170ms" }}
                className={cn(
                  "mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ivory/80 sm:text-[1.06rem]",
                  revealClass
                )}
              >
                {intro}
              </p>

              <ul
                style={{ transitionDelay: "240ms" }}
                className={cn("mt-6 flex flex-wrap gap-2.5", revealClass)}
              >
                {highlights.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-forest-deep/65 px-3.5 py-2 text-[0.82rem] font-medium text-ivory/90 backdrop-blur-md"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-gold">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Frosted glass interactive action panel */}
            <div
              style={{ transitionDelay: "300ms" }}
              className={cn(
                "rounded-[1.5rem] border border-white/15 bg-black/35 p-4 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-6",
                revealClass
              )}
            >
              <p className="mb-3.5 px-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ivory/65">
                Start your care
              </p>

              <div className="space-y-3">
                {/* Primary highlighted gradient card */}
                <Link
                  href={primaryHref}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#b8894a] via-[#b57446] to-[#a65d45] p-4 text-ivory shadow-[0_12px_28px_-10px_rgba(184,137,74,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(184,137,74,0.75)] active:scale-[0.99]"
                >
                  <span
                    aria-hidden="true"
                    className="cta-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <div className="relative flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
                      <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[0.98rem] font-bold leading-snug text-white">
                        {primaryLabel}
                      </span>
                      <span className="mt-0.5 block text-[0.78rem] leading-snug text-white/85">
                        Request a consultation or wellness stay
                      </span>
                    </div>
                  </div>
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-forest-deep transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>

                {/* Secondary frosted card: WhatsApp */}
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.11] active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-ivory">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[0.95rem] font-semibold leading-snug text-ivory">
                        Chat on WhatsApp
                      </span>
                      <span className="mt-0.5 block text-[0.78rem] leading-snug text-ivory/70">
                        Speak directly with our care team
                      </span>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-ivory transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-forest-deep">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                {/* Tertiary frosted card: Direct Phone */}
                <a
                  href={site.phoneHref}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.06] p-4 text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.11] active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-ivory">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[0.95rem] font-semibold leading-snug text-ivory">
                        {site.phoneDisplay}
                      </span>
                      <span className="mt-0.5 block text-[0.78rem] leading-snug text-ivory/70">
                        {site.hours}
                      </span>
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-ivory transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-forest-deep">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
