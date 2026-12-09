"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function MobileCta() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 320);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-ivory/95 text-forest shadow-[0_4px_14px_rgba(0,0,0,0.16)] backdrop-blur-md transition-all duration-200 hover:bg-forest hover:text-ivory active:scale-95",
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        )}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ayu Lanka on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5d] active:scale-95"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.353.615 4.648 1.785 6.672L2.667 29.333l6.824-1.789A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.333-5.97 13.333-13.333 0-7.363-5.97-13.333-13.333-13.333Zm7.772 18.895c-.327.921-1.908 1.763-2.64 1.872-.697.104-1.579.148-2.55-.16-.587-.187-1.34-.436-2.307-.854-4.058-1.753-6.708-5.84-6.91-6.11-.202-.27-1.648-2.193-1.648-4.183 0-1.99 1.04-2.968 1.409-3.372.369-.405.805-.506 1.073-.506.268 0 .536.003.771.014.247.012.578-.094.904.689.335.805 1.14 2.78 1.24 2.982.1.202.167.438.033.708-.134.27-.201.438-.402.674-.202.236-.424.527-.605.708-.202.202-.412.421-.177.825.235.405 1.046 1.727 2.247 2.798 1.543 1.375 2.845 1.801 3.25 2.003.402.202.637.169.872-.101.235-.27 1.006-1.174 1.275-1.579.268-.405.537-.337.906-.202.369.135 2.348 1.108 2.75 1.31.402.202.671.303.771.472.1.168.1.976-.227 1.897Z" />
        </svg>
      </a>
    </div>
  );
}
