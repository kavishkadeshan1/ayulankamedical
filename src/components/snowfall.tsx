"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

type Snowflake = {
  id: number;
  layer: "far" | "middle" | "near";
  crystal: boolean;
  style: CSSProperties;
};

function createSnowflakes(): Snowflake[] {
  return Array.from({ length: 36 }, (_, id) => {
    const depth = Math.random();
    const layer = depth < 0.52 ? "far" : depth < 0.86 ? "middle" : "near";
    const size =
      layer === "far"
        ? 1 + Math.random() * 1.8
        : layer === "middle"
          ? 2 + Math.random() * 2.4
          : 3.5 + Math.random() * 3.5;
    const duration =
      layer === "far"
        ? 20 + Math.random() * 14
        : layer === "middle"
          ? 14 + Math.random() * 11
          : 10 + Math.random() * 8;
    const sway = 4 + Math.random() * 10;

    return {
      id,
      layer,
      crystal: layer === "near" ? Math.random() < 0.55 : Math.random() < 0.08,
      style: {
        left: `${Math.random() * 100}%`,
        width: `${size}px`,
        height: `${size}px`,
        opacity:
          layer === "far"
            ? 0.2 + Math.random() * 0.2
            : layer === "middle"
              ? 0.32 + Math.random() * 0.23
              : 0.48 + Math.random() * 0.28,
        "--snowfall-duration": `${duration}s`,
        "--snowfall-delay": `${-Math.random() * duration}s`,
        "--snowfall-drift": `${(Math.random() - 0.5) * 12}vw`,
        "--snowfall-rotation": `${(Math.random() - 0.5) * 160}deg`,
        "--snowfall-sway-duration": `${3 + Math.random() * 5}s`,
        "--snowfall-sway-delay": `${-Math.random() * 5}s`,
        "--snowfall-sway-start": `${-sway}px`,
        "--snowfall-sway-end": `${sway}px`,
        "--snowfall-crystal-size": `${8 + Math.random() * 7}px`,
      } as CSSProperties,
    };
  });
}

function isDecemberInSriLanka() {
  return (
    new Intl.DateTimeFormat("en", {
      timeZone: "Asia/Colombo",
      month: "numeric",
    }).format(new Date()) === "12"
  );
}

export function Snowfall() {
  const [flakes, setFlakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    if (isDecemberInSriLanka()) {
      setFlakes(createSnowflakes());
    }
  }, []);

  if (flakes.length === 0) {
    return null;
  }

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map(({ id, layer, crystal, style }) => (
        <span
          key={id}
          className={`snowfall__flake snowfall__flake--${layer}${
            crystal ? " snowfall__flake--crystal" : ""
          }`}
          style={style}
        >
          <span className="snowfall__flake-dot" />
        </span>
      ))}
    </div>
  );
}
