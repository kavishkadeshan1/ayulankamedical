"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const RELOAD_KEY = "ayulanka:chunk-reload";

export function ScrollToTopOnRoute() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };

    const reloadOnChunkFailure = (message: string) => {
      const lower = message.toLowerCase();
      if (
        !lower.includes("chunkloaderror") &&
        !lower.includes("loading chunk") &&
        !lower.includes("dynamically imported module")
      ) {
        return;
      }
      const target = window.location.pathname;
      try {
        if (sessionStorage.getItem(RELOAD_KEY) !== target) {
          sessionStorage.setItem(RELOAD_KEY, target);
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    };

    const onError = (event: ErrorEvent) => {
      if (event.message) reloadOnChunkFailure(event.message);
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg =
        reason instanceof Error
          ? `${reason.name} ${reason.message}`
          : typeof reason === "string"
            ? reason
            : "";
      if (msg) reloadOnChunkFailure(msg);
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  useLayoutEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    document.body.style.overflow = "";

    try {
      sessionStorage.removeItem(RELOAD_KEY);
    } catch {
      // Ignore storage access errors
    }

    const wasPopState = isPopStateRef.current;
    isPopStateRef.current = false;

    if (wasPopState || window.location.hash) return;

    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const resetTop = () => {
      if (!window.location.hash && window.scrollY > 0) {
        window.scrollTo(0, 0);
      }
    };

    window.scrollTo(0, 0);

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      resetTop();
      raf2 = requestAnimationFrame(() => {
        resetTop();
      });
    });

    const timer = window.setTimeout(() => {
      resetTop();
      root.style.scrollBehavior = prevScrollBehavior;
    }, 90);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
      root.style.scrollBehavior = prevScrollBehavior;
    };
  }, [pathname]);

  return null;
}
