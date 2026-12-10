"use client";

import { useEffect } from "react";
import { Container } from "@/components/container";

const RELOAD_KEY = "ayulanka:chunk-reload";

function isChunkOrFetchError(error: Error) {
  const text = `${error.name} ${error.message}`.toLowerCase();
  return (
    text.includes("chunkloaderror") ||
    text.includes("loading chunk") ||
    text.includes("failed to fetch") ||
    text.includes("dynamically imported module")
  );
}

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (!isChunkOrFetchError(error)) return;
    const target = window.location.pathname;
    try {
      if (sessionStorage.getItem(RELOAD_KEY) !== target) {
        sessionStorage.setItem(RELOAD_KEY, target);
        window.location.reload();
      }
    } catch {
      window.location.reload();
    }
  }, [error]);

  return (
    <section className="bg-sand py-20 sm:py-28">
      <Container className="max-w-xl text-center">
        <p className="eyebrow justify-center text-gold-deep">Page update</p>
        <h1 className="mt-3 font-display text-3xl text-forest sm:text-4xl">
          Please refresh to view this page
        </h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
          A newer version of this page may be available or the connection was
          interrupted.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-forest px-6 text-[0.84rem] font-semibold text-ivory transition-colors hover:bg-forest-soft"
          >
            Refresh page
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-forest/20 px-6 text-[0.84rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
          >
            Try again
          </button>
        </div>
      </Container>
    </section>
  );
}
