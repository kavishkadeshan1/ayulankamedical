import type { CSSProperties } from "react";

function random(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 44 }, (_, index) => {
        const size = 1.5 + random(index + 1) * 4;
        const duration = 9 + random(index + 101) * 13;

        const style = {
          left: `${random(index + 201) * 100}%`,
          width: `${size}px`,
          height: `${size}px`,
          opacity: 0.35 + random(index + 301) * 0.5,
          filter: `blur(${random(index + 401) * 0.6}px)`,
          "--snowfall-duration": `${duration}s`,
          "--snowfall-delay": `${-random(index + 501) * duration}s`,
          "--snowfall-drift": `${(random(index + 601) - 0.5) * 18}vw`,
          "--snowfall-rotation": `${(random(index + 701) - 0.5) * 140}deg`,
          "--snowfall-sway-duration": `${2.5 + random(index + 801) * 4}s`,
          "--snowfall-sway-delay": `${-random(index + 901) * 4}s`,
        } as CSSProperties;

        return (
          <span
            key={index}
            className="snowfall__flake"
            style={style}
          >
            <span className="snowfall__flake-dot" />
          </span>
        );
      })}
    </div>
  );
}
