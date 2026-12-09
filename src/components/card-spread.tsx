"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CardSpreadImage = {
  id?: string;
  src: string;
  alt: string;
  label?: string;
  tag?: string;
};

export type CardSpreadProps = {
  images: CardSpreadImage[];
  cardWidth?: number;
  cardHeight?: number;
  cardRadius?: number;
  radius?: number;
  arc?: number;
  cardColor?: string;
  cardPadding?: number;
  borderColor?: string;
  shadow?: number;
  lift?: number;
  push?: number;
  pushReach?: number;
  activeScale?: number;
  inactiveScale?: number;
  restOpacity?: number;
  stagger?: number;
  initialActiveIndex?: number | null;
  fit?: boolean;
  maxScale?: number;
  interactive?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function CardSpread({
  images,
  cardWidth = 228,
  cardHeight = 316,
  cardRadius = 18,
  radius = 320,
  arc = 46,
  cardColor = "#fcfaf6",
  cardPadding = 7,
  borderColor = "rgba(20, 55, 47, 0.16)",
  shadow = 0.28,
  lift = 34,
  push = 5.5,
  pushReach = 3,
  activeScale = 1.26,
  inactiveScale = 0.9,
  restOpacity = 0.86,
  stagger = 0.06,
  initialActiveIndex,
  fit = true,
  maxScale = 1,
  interactive = true,
  className,
  style,
}: CardSpreadProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const count = images.length;
  const defaultSelected =
    initialActiveIndex !== undefined
      ? initialActiveIndex
      : count > 0
        ? Math.floor(count / 2)
        : null;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    defaultSelected
  );
  const [entered, setEntered] = useState(false);
  const [scale, setScale] = useState(1);

  const activeIndex = hoveredIndex ?? selectedIndex;
  const halfArcRad = ((arc / 2) * Math.PI) / 180;
  const extraCardWidth = cardWidth * Math.max(activeScale - 1, 0);
  const extraCardHeight = cardHeight * Math.max(activeScale - 1, 0);
  const naturalWidth =
    2 * Math.sin(halfArcRad) * radius + cardWidth + extraCardWidth + 44;
  const arcDrop = (1 - Math.cos(halfArcRad)) * radius;
  const naturalHeight =
    arcDrop + cardHeight + extraCardHeight * 0.6 + lift + 34;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      if (!fit) {
        setScale(maxScale);
        return;
      }
      const available = el.clientWidth;
      if (!available) return;
      setScale(Math.min(maxScale, available / naturalWidth));
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setEntered(true);
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [fit, maxScale, naturalWidth]);

  const stepCard = (delta: number) => {
    if (!count) return;
    setHoveredIndex(null);
    setSelectedIndex((prev) => {
      const current = prev ?? Math.floor(count / 2);
      return (current + delta + count) % count;
    });
  };

  const activeCard =
    activeIndex !== null && images[activeIndex] ? images[activeIndex] : null;

  return (
    <div
      ref={containerRef}
      style={style}
      className={cn("relative w-full select-none", className)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHoveredIndex(null);
      }}
      onKeyDown={(e) => {
        if (!interactive) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepCard(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepCard(-1);
        }
      }}
    >
      {/* Subtle botanical glow behind the fanned deck */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Scaled deck viewport */}
      <div
        className="relative mx-auto overflow-visible"
        style={{
          height: `${Math.round(naturalHeight * scale)}px`,
        }}
      >
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{
            width: `${naturalWidth}px`,
            height: `${naturalHeight}px`,
            transform: `translateX(-50%) scale(${scale})`,
          }}
        >
          {images.map((item, i) => {
            const norm = count > 1 ? i / (count - 1) - 0.5 : 0;
            const baseAngle = entered ? norm * arc : norm * 4;

            let pushAngle = 0;
            if (activeIndex !== null && activeIndex !== i) {
              const dist = Math.abs(i - activeIndex);
              if (dist <= pushReach) {
                const factor = (pushReach + 1 - dist) / pushReach;
                pushAngle = Math.sign(i - activeIndex) * push * factor;
              }
            }

            const angle = baseAngle + pushAngle;
            const rad = (angle * Math.PI) / 180;
            const isActive = activeIndex === i;
            const liftDist = isActive ? lift : 0;

            const x = Math.sin(rad) * radius + Math.sin(rad) * liftDist;
            const y =
              (1 - Math.cos(rad)) * radius -
              Math.cos(rad) * liftDist +
              lift +
              extraCardHeight * 0.28 +
              14;

            const cardScale = isActive
              ? activeScale
              : activeIndex !== null
                ? inactiveScale
                : 1;
            const opacity = !entered
              ? 0
              : activeIndex !== null && !isActive
                ? restOpacity
                : 1;
            const zIndex = isActive ? count + 20 : i + 1;

            return (
              <button
                key={item.id ?? item.src}
                type="button"
                disabled={!interactive}
                aria-label={item.label ? `${item.label} — ${item.alt}` : item.alt}
                aria-pressed={selectedIndex === i}
                onPointerEnter={(e) => {
                  if (interactive && e.pointerType === "mouse") {
                    setHoveredIndex(i);
                  }
                }}
                onFocus={() => {
                  if (interactive) setHoveredIndex(i);
                }}
                onBlur={() => {
                  if (interactive) setHoveredIndex(null);
                }}
                onClick={() => {
                  if (!interactive) return;
                  setHoveredIndex(null);
                  setSelectedIndex(i);
                }}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  left: "50%",
                  top: "0px",
                  marginLeft: `${-cardWidth / 2}px`,
                  borderRadius: `${cardRadius}px`,
                  backgroundColor: cardColor,
                  padding: `${cardPadding}px`,
                  border: isActive
                    ? "1.5px solid rgba(184, 137, 74, 0.78)"
                    : `1px solid ${borderColor}`,
                  opacity,
                  zIndex,
                  transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${isActive ? (angle * 0.2).toFixed(2) : angle.toFixed(2)}deg) scale(${cardScale})`,
                  transition: `transform 480ms cubic-bezier(0.22, 1.15, 0.36, 1) ${!entered ? i * stagger : 0}s, opacity 320ms ease ${!entered ? i * stagger : 0}s, box-shadow 320ms ease, border-color 240ms ease`,
                  boxShadow: isActive
                    ? `0 30px 56px -14px rgba(11, 34, 29, ${Math.min(shadow + 0.22, 0.62)})`
                    : `0 16px 30px -12px rgba(11, 34, 29, ${shadow})`,
                }}
                className="group absolute cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div
                  className="relative h-full w-full overflow-hidden bg-forest/10"
                  style={{ borderRadius: `${Math.max(cardRadius - cardPadding, 8)}px` }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={`${Math.round(cardWidth * activeScale)}px`}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    )}
                  />
                  {(item.label || item.tag) && (
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-x-3.5 bottom-3.5 transition-all duration-300",
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      )}
                    >
                      {item.tag && (
                        <span className="inline-block rounded-full bg-gold/90 px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ink">
                          {item.tag}
                        </span>
                      )}
                      {item.label && (
                        <span className="mt-1.5 block font-display text-base leading-tight text-ivory drop-shadow-sm">
                          {item.label}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption & interactive controls below the deck */}
      <div className="mt-4 flex flex-col items-center gap-3 text-center">
        <div className="inline-flex min-h-9 items-center gap-2 rounded-full border border-forest/12 bg-ivory px-4 py-1.5 text-xs text-forest shadow-card">
          {activeCard ? (
            <>
              {activeCard.tag && (
                <span className="font-bold uppercase tracking-[0.12em] text-gold-deep">
                  {activeCard.tag}
                </span>
              )}
              {activeCard.tag && activeCard.label && (
                <span aria-hidden="true" className="text-forest/30">
                  ·
                </span>
              )}
              <span className="font-medium">{activeCard.label ?? activeCard.alt}</span>
            </>
          ) : (
            <span className="text-muted">
              Hover or tap any card to inspect our facilities
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepCard(-1)}
            aria-label="Previous facility card"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/15 bg-ivory text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {images.map((item, i) => (
              <button
                key={item.id ?? item.src}
                type="button"
                aria-label={`Select card ${i + 1}: ${item.label ?? item.alt}`}
                onClick={() => {
                  setHoveredIndex(null);
                  setSelectedIndex(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  activeIndex === i
                    ? "w-6 bg-forest"
                    : "w-1.5 bg-forest/25 hover:bg-forest/50"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => stepCard(1)}
            aria-label="Next facility card"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/15 bg-ivory text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
