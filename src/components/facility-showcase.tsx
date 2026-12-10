"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
} from "lucide-react";
import GlassSurface from "@/components/glass-surface";
import {
  InfiniteMenu,
  type InfiniteMenuItem,
} from "@/components/infinite-menu";
import { cn } from "@/lib/utils";

export type FacilityShowcaseItem = InfiniteMenuItem & {
  tag?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function FacilityShowcase({
  items,
  className,
}: {
  items: FacilityShowcaseItem[];
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isWide, setIsWide] = useState(false);
  const total = items.length;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setIsWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  /**
   * The InfiniteMenu exposes keyboard navigation. Dispatching the same keys
   * from the caption controls keeps the sphere's own motion engine in charge.
   */
  const step = (direction: -1 | 1) => {
    const menu = rootRef.current?.querySelector<HTMLElement>(".infinite-menu");
    menu?.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: direction > 0 ? "ArrowRight" : "ArrowLeft",
        bubbles: true,
        cancelable: true,
      })
    );
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      {/* Warm botanical halo behind the dark gallery panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.4rem] bg-[radial-gradient(110%_90%_at_50%_20%,rgba(184,137,74,0.26),transparent_66%)] blur-2xl sm:-inset-5"
      />

      <div className="relative overflow-hidden rounded-[1.6rem] border border-forest/20 bg-forest-deep shadow-[0_32px_70px_-32px_rgba(11,34,29,0.85)] sm:rounded-[1.9rem]">
        {/* Soft gold light behind the rotating sphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(78%_62%_at_50%_44%,rgba(184,137,74,0.16),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(252,250,246,0.09)_0.7px,transparent_0.7px)] bg-[size:8px_8px] opacity-40"
        />

        <div className="relative h-[460px] sm:h-[500px]">
          <InfiniteMenu
            items={items}
            count={180}
            tileSize={0.58}
            roundness={0.2}
            zoom={1.05}
            pullBack={0.95}
            stretch={0.55}
            inertia={0.64}
            autoplay={4}
            grayscale
            dim={0.5}
            intro
            showInfo
            renderInfo={(item, index, moving) => {
              const meta = items[index];

              return (
                <div className="flex h-full flex-col justify-between p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-forest-deep/55 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ivory/85 backdrop-blur-md">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_0_3px_rgba(184,137,74,0.22)]"
                        />
                        Facility gallery
                      </span>
                      <span className="mt-2 hidden items-center gap-1.5 pl-1 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-ivory/45 sm:flex">
                        <MoveHorizontal className="h-3 w-3" aria-hidden="true" />
                        Drag to spin
                      </span>
                    </div>

                    <div className="pointer-events-auto flex items-center gap-1.5">
                      <span className="mr-1 hidden text-[0.64rem] font-semibold tabular-nums tracking-[0.18em] text-ivory/60 sm:block">
                        {pad(index + 1)}{" "}
                        <span className="text-ivory/30">/</span> {pad(total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous facility"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 bg-forest-deep/55 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-gold sm:h-10 sm:w-10"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next facility"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 bg-forest-deep/55 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-gold sm:h-10 sm:w-10"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "w-full max-w-[22rem] transition-all duration-300",
                      moving
                        ? "pointer-events-none translate-y-2 opacity-0"
                        : "pointer-events-auto translate-y-0 opacity-100"
                    )}
                  >
                    <GlassSurface
                      width="100%"
                      height={isWide ? 184 : 150}
                      borderRadius={18}
                      distortionScale={-148}
                      borderWidth={0.075}
                      displace={0.35}
                      blur={9}
                      brightness={48}
                      opacity={0.92}
                      backgroundOpacity={0.09}
                      saturation={1.04}
                      style={{ backgroundColor: "rgba(8, 25, 21, 0.18)" }}
                      className="w-full border border-ivory/15 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.75)] transition-colors hover:border-gold/45"
                    >
                      <Link
                        href={item.link ?? "/about/facilities"}
                        className="group flex h-full w-full flex-col justify-between px-2 py-1.5 text-ivory"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            {meta?.tag && (
                              <span className="inline-flex rounded-full bg-gold px-2.5 py-0.5 text-[0.56rem] font-bold uppercase tracking-[0.15em] text-ink">
                                {meta.tag}
                              </span>
                            )}
                            <p className="mt-2 font-display text-[1.22rem] leading-[1.14] text-ivory drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] sm:text-[1.5rem]">
                              {item.title}
                            </p>
                          </div>
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ivory/20 bg-ivory/5 text-ivory/80 transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                            <ArrowUpRight
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <div className="border-t border-ivory/15 pt-2.5">
                          <p className="hidden text-[0.76rem] leading-[1.55] text-ivory/70 sm:block">
                            {item.description}
                          </p>
                          <span className="mt-2 inline-flex items-center gap-2 text-[0.56rem] font-bold uppercase tracking-[0.18em] text-gold">
                            <span
                              aria-hidden="true"
                              className="h-px w-5 bg-gold/60 transition-all duration-300 group-hover:w-8"
                            />
                            Explore this space
                          </span>
                        </div>
                      </Link>
                    </GlassSurface>
                  </div>
                </div>
              );
            }}
            theme="dark"
            accentColor="#b8894a"
            backgroundColor="transparent"
          />
        </div>
      </div>
    </div>
  );
}
