"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedStatValueProps = {
  value: string;
  countTo?: number;
};

export function AnimatedStatValue({
  value,
  countTo,
}: AnimatedStatValueProps) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(countTo ?? 0);

  useEffect(() => {
    if (countTo === undefined) return;

    const element = valueRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setCount(countTo);
      return;
    }

    let frame = 0;
    let hasAnimated = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (!entry.isIntersecting) {
          if (!hasAnimated) return;

          hasAnimated = false;
          cancelAnimationFrame(frame);
          setCount(countTo);
          return;
        }

        if (hasAnimated) return;
        hasAnimated = true;

        const startTime = performance.now();
        const duration = 2400;

        const updateCount = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = progress * progress * (3 - 2 * progress);
          setCount(Math.round(countTo * easedProgress));

          if (progress < 1) {
            frame = requestAnimationFrame(updateCount);
          }
        };

        setCount(0);
        frame = requestAnimationFrame(updateCount);
      },
      {
        rootMargin: `0px 0px -${Math.round(window.innerHeight / 2)}px 0px`,
        threshold: 0.25,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [countTo]);

  const suffix =
    countTo !== undefined && value.startsWith(String(countTo))
      ? value.slice(String(countTo).length)
      : "";

  return (
    <>
      <span ref={valueRef} aria-hidden="true">
        {countTo === undefined ? value : `${count}${suffix}`}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
