"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import "@/components/chroma-grid.css";

type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export type ChromaItem = {
  image: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  accent?: string;
  borderColor?: string;
  url?: string;
  href?: string;
};

const THEMES: Record<"dark" | "light", Record<string, string>> = {
  dark: {
    "--chroma-frame": "#14372f",
    "--chroma-frame-edge": "rgba(252, 250, 246, 0.12)",
    "--chroma-frame-highlight": "rgba(252, 250, 246, 0.08)",
    "--chroma-frame-shadow": "0 14px 30px -18px rgba(11, 34, 29, 0.55)",
    "--chroma-tile": "#0b221d",
    "--chroma-tile-edge": "rgba(252, 250, 246, 0.12)",
    "--chroma-tile-highlight": "rgba(252, 250, 246, 0.08)",
    "--chroma-tile-shadow": "0 4px 10px -6px rgba(11, 34, 29, 0.5)",
    "--chroma-media-edge": "rgba(252, 250, 246, 0.08)",
    "--chroma-well": "#14372f",
    "--chroma-ink": "#fcfaf6",
    "--chroma-muted": "rgba(252, 250, 246, 0.72)",
    "--chroma-hover": "brightness(1.06)",
    "--chroma-press": "brightness(0.95)",
  },
  light: {
    "--chroma-frame": "#f3efe7",
    "--chroma-frame-edge": "rgba(20, 55, 47, 0.12)",
    "--chroma-frame-highlight": "rgba(255, 255, 255, 0.9)",
    "--chroma-frame-shadow": "0 8px 24px -20px rgba(11, 34, 29, 0.25)",
    "--chroma-tile": "#fcfaf6",
    "--chroma-tile-edge": "rgba(20, 55, 47, 0.14)",
    "--chroma-tile-highlight": "rgba(255, 255, 255, 0.95)",
    "--chroma-tile-shadow": "0 1px 0 rgba(20, 55, 47, 0.1)",
    "--chroma-media-edge": "rgba(20, 55, 47, 0.08)",
    "--chroma-well": "#f3efe7",
    "--chroma-ink": "#14372f",
    "--chroma-muted": "#66645c",
    "--chroma-hover": "brightness(0.99)",
    "--chroma-press": "brightness(0.96)",
  },
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const falloffStops = (softness: number) => {
  const core = clamp(1 - softness, 0, 0.95);
  const stops: string[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1);
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10);
    stops.push(`rgba(0, 0, 0, ${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`);
  }
  return stops.join(", ");
};

export type ChromaGridProps = {
  items: ChromaItem[];
  columns?: number;
  minCardWidth?: number;
  gap?: number;
  radius?: number;
  softness?: number;
  damping?: number;
  fadeOut?: number;
  grayscale?: number;
  dim?: number;
  glow?: number;
  borderGlow?: number;
  reveal?: "spotlight" | "card";
  aspectRatio?: string;
  cardRadius?: number;
  showInfo?: boolean;
  frame?: boolean;
  theme?: "dark" | "light";
  className?: string;
};

export function ChromaGrid({
  items,
  columns = 3,
  minCardWidth = 180,
  gap = 12,
  radius = 260,
  softness = 0.6,
  damping = 0.45,
  fadeOut = 0.6,
  grayscale = 1,
  dim = 0.12,
  glow = 0.5,
  borderGlow = 1,
  reveal = "spotlight",
  aspectRatio = "3 / 2",
  cardRadius = 10,
  showInfo = true,
  frame = false,
  theme = "light",
  className = "",
}: ChromaGridProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef({
    damping,
    fadeOut,
    spotlight: reveal !== "card",
  });
  const placeRef = useRef<(() => void) | null>(null);
  settingsRef.current = { damping, fadeOut, spotlight: reveal !== "card" };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const state = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      power: 0,
      target: 0,
      primed: false,
    };
    let raf = 0;
    let last = 0;

    const place = () => {
      const box = root.getBoundingClientRect();
      root.querySelectorAll<HTMLElement>("[data-chroma-area]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--chroma-ox", `${rect.left - box.left}px`);
        node.style.setProperty("--chroma-oy", `${rect.top - box.top}px`);
      });
    };
    placeRef.current = place;

    const frameLoop = (now: number) => {
      raf = 0;
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const follow = reduce
        ? 1
        : 1 - Math.exp(-dt / Math.max(0.01, s.damping * 0.32));
      state.x += (state.tx - state.x) * follow;
      state.y += (state.ty - state.y) * follow;
      const span =
        state.target > state.power ? 0.1 : Math.max(0.02, s.fadeOut * 0.35);
      state.power +=
        (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span));
      root.style.setProperty("--chroma-x", `${state.x.toFixed(2)}px`);
      root.style.setProperty("--chroma-y", `${state.y.toFixed(2)}px`);
      root.style.setProperty("--chroma-power", state.power.toFixed(4));
      const settled =
        Math.abs(state.tx - state.x) < 0.1 &&
        Math.abs(state.ty - state.y) < 0.1 &&
        Math.abs(state.target - state.power) < 0.002;
      if (settled) {
        state.power = state.target;
        root.style.setProperty("--chroma-power", state.power.toFixed(4));
        last = 0;
      } else {
        raf = requestAnimationFrame(frameLoop);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frameLoop);
    };

    const onMove = (event: PointerEvent) => {
      if (!settingsRef.current.spotlight) return;
      const box = root.getBoundingClientRect();
      state.tx = event.clientX - box.left;
      state.ty = event.clientY - box.top;
      if (!state.primed || state.power < 0.02) {
        state.x = state.tx;
        state.y = state.ty;
        state.primed = true;
      }
      state.target = 1;
      wake();
    };

    const onLeave = () => {
      state.target = 0;
      wake();
    };

    const resizeObserver = new ResizeObserver(place);
    resizeObserver.observe(root);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointercancel", onLeave);
    place();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointercancel", onLeave);
      placeRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    placeRef.current?.();
  });

  const rootStyle: CSSVars = {
    ...(THEMES[theme] ?? THEMES.light),
    "--chroma-cols": Math.max(1, Math.round(columns)),
    "--chroma-min": `${Math.max(80, minCardWidth)}px`,
    "--chroma-gap": `${Math.max(0, gap)}px`,
    "--chroma-r": `${Math.max(20, radius)}px`,
    "--chroma-stops": falloffStops(clamp(softness, 0, 1)),
    "--chroma-gray": clamp(grayscale, 0, 1),
    "--chroma-dim": clamp(dim, 0, 0.9),
    "--chroma-glow": clamp(glow, 0, 1),
    "--chroma-border": clamp(borderGlow, 0, 1),
    "--chroma-fade": `${Math.max(0, fadeOut)}s`,
    "--chroma-ratio": aspectRatio,
    "--chroma-radius": `${Math.max(0, cardRadius)}px`,
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid${frame ? " has-frame" : ""}${className ? ` ${className}` : ""}`}
      data-reveal={reveal === "card" ? "card" : "spotlight"}
      style={rootStyle}
    >
      <div className="chroma-grid-inner">
        {items.map((item, index) => {
          const accent = item.accent ?? item.borderColor ?? "#7d5a2c";
          const key = `${item.title ?? item.image}-${index}`;
          const cardStyle: CSSVars = { "--chroma-accent": accent };
          const body = (
            <>
              <span className="chroma-wash" aria-hidden="true" />
              <div className="chroma-media" data-chroma-area="">
                <img
                  className="chroma-mono"
                  src={item.image}
                  alt={item.alt ?? item.title ?? ""}
                  loading="lazy"
                />
                <img
                  className="chroma-color"
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <span className="chroma-media-rim" aria-hidden="true" />
              </div>
              {showInfo && (item.title || item.subtitle) && (
                <div className="chroma-info">
                  {item.title && <span className="chroma-title">{item.title}</span>}
                  {item.subtitle && (
                    <span className="chroma-subtitle">{item.subtitle}</span>
                  )}
                </div>
              )}
              <span className="chroma-card-rim" aria-hidden="true" />
              <span className="chroma-card-glow" aria-hidden="true" />
            </>
          );

          if (item.href) {
            return (
              <Link
                key={key}
                href={item.href}
                className="chroma-card"
                data-chroma-area=""
                style={cardStyle}
              >
                {body}
              </Link>
            );
          }

          if (item.url) {
            return (
              <a
                key={key}
                className="chroma-card"
                data-chroma-area=""
                style={cardStyle}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {body}
              </a>
            );
          }

          return (
            <article
              key={key}
              className="chroma-card"
              data-chroma-area=""
              style={cardStyle}
            >
              {body}
            </article>
          );
        })}
      </div>
      {frame && <span className="chroma-frame-rim" aria-hidden="true" />}
    </div>
  );
}

export default ChromaGrid;
