"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

export function ScrollToTopOnRoute() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    document.body.style.overflow = "";

    const wasPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (wasPopState || window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      raf2 = requestAnimationFrame(() => {
        if (window.scrollY > 0) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname]);

  return null;
}
