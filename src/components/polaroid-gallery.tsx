"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { galleryPhotos, type GalleryPhoto } from "@/content/gallery";
import { cn } from "@/lib/utils";

const CARD_TILTS = [
  "-rotate-[2.4deg]",
  "rotate-[2.1deg]",
  "-rotate-[1.6deg]",
  "rotate-[2.6deg]",
  "-rotate-[2deg]",
  "rotate-[1.5deg]",
  "-rotate-[1.2deg]",
];

const TAPE_STYLES = [
  { color: "bg-[#6cb5a3]/85", angle: "-rotate-[2deg]" },
  { color: "bg-[#d6a957]/85", angle: "rotate-[2.5deg]" },
  { color: "bg-[#c9745d]/85", angle: "-rotate-[1.5deg]" },
  { color: "bg-[#8aa88b]/85", angle: "rotate-[1.8deg]" },
  { color: "bg-[#c4924e]/85", angle: "-rotate-[2.5deg]" },
  { color: "bg-[#5ea191]/85", angle: "rotate-[1.4deg]" },
  { color: "bg-[#d6a957]/85", angle: "-rotate-[1.8deg]" },
];

function PolaroidCard({
  photo,
  index,
  onSelect,
}: {
  photo: GalleryPhoto;
  index: number;
  onSelect: () => void;
}) {
  const tilt = CARD_TILTS[index % CARD_TILTS.length];
  const tape = TAPE_STYLES[index % TAPE_STYLES.length];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View photo: ${photo.caption}`}
      className={cn(
        "group relative w-[205px] shrink-0 cursor-pointer text-left transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:w-[245px] md:w-[270px] lg:w-[290px]",
        tilt,
        "hover:z-20 hover:rotate-0 hover:scale-[1.03]"
      )}
    >
      {/* Washi tape */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 shadow-[0_1px_4px_rgba(0,0,0,0.28)] backdrop-blur-[1px] sm:-top-3 sm:h-6 sm:w-20",
          tape.color,
          tape.angle
        )}
      />

      {/* Polaroid paper frame */}
      <div className="rounded-[2px] bg-[#fcfaf6] p-2.5 pb-7 shadow-[0_18px_38px_-10px_rgba(0,0,0,0.68)] ring-1 ring-black/10 sm:p-3.5 sm:pb-10">
        <div className="relative aspect-square w-full overflow-hidden bg-forest/15">
          <Image
            src={photo.src}
            alt={photo.caption}
            fill
            sizes="(min-width: 1024px) 290px, (min-width: 640px) 245px, 205px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
    </button>
  );
}

function PolaroidRow({
  photos,
  baseIndex,
  direction,
  paused,
  onSelect,
}: {
  photos: GalleryPhoto[];
  baseIndex: number;
  direction: "left" | "right";
  paused: boolean;
  onSelect: (globalIndex: number) => void;
}) {
  const trackClass =
    direction === "left" ? "polaroid-marquee-left" : "polaroid-marquee-right";

  return (
    <div className="polaroid-row relative overflow-hidden py-4 sm:py-5">
      <div
        className={cn("flex w-max items-center will-change-transform", trackClass)}
        style={{ animationPlayState: paused ? "paused" : undefined }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            {photos.map((photo, idx) => {
              const globalIndex = baseIndex + idx;
              return (
                <PolaroidCard
                  key={`${copy}-${photo.src}`}
                  photo={photo}
                  index={globalIndex}
                  onSelect={() => onSelect(globalIndex)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PolaroidGallerySection({
  showHeader = true,
  showGalleryLink = true,
}: {
  showHeader?: boolean;
  showGalleryLink?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const splitPoint = Math.ceil(galleryPhotos.length / 2);
  const topRow = galleryPhotos.slice(0, splitPoint);
  const bottomRow = galleryPhotos.slice(splitPoint);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <section
      aria-label="Ayu Lanka gallery"
      className="relative overflow-hidden bg-forest-deep py-14 text-ivory sm:py-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,137,74,0.12),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(31,74,63,0.45),transparent_65%)]"
      />

      {showHeader && (
        <Container className="relative z-10 mb-8 sm:mb-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">Gallery</p>
              <h2 className="mt-3 text-3xl text-ivory sm:text-4xl lg:text-[2.75rem]">
                Moments of calm{" "}
                <span className="italic text-gold">&amp; clinical care.</span>
              </h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/75">
                Glimpses from our treatment suites, herbal pharmacy, and sanctuaries across Wattala and Sigiriya.
              </p>
            </div>

            {showGalleryLink && (
              <ButtonLink
                href="/about/gallery"
                variant="outline-light"
                showArrow
                className="shrink-0 self-start md:self-auto"
              >
                View full gallery
              </ButtonLink>
            )}
          </div>
        </Container>
      )}

      {/* Staggered two-row Polaroid marquee */}
      <div className="relative z-10">
        <PolaroidRow
          photos={topRow}
          baseIndex={0}
          direction="left"
          paused={activeIndex !== null}
          onSelect={setActiveIndex}
        />
        <PolaroidRow
          photos={bottomRow}
          baseIndex={splitPoint}
          direction="right"
          paused={activeIndex !== null}
          onSelect={setActiveIndex}
        />

        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-forest-deep to-transparent sm:w-20 md:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-forest-deep to-transparent sm:w-20 md:w-28"
        />
      </div>

      {/* Lightbox modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={close}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[3px] bg-[#fcfaf6] p-3 pb-6 text-ink shadow-2xl sm:p-4 sm:pb-7"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close photo preview"
              className="absolute -right-2 -top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep text-ivory shadow-lg transition-colors hover:bg-forest sm:-right-4 sm:-top-4"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest/10">
              <Image
                src={activePhoto.src}
                alt={activePhoto.caption}
                fill
                sizes="(min-width: 640px) 512px, 92vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <div>
                {activePhoto.location && (
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                    {activePhoto.location}
                  </p>
                )}
                <p className="mt-0.5 font-display text-lg text-forest sm:text-xl">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
