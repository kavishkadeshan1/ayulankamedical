"use client";

import dynamic from "next/dynamic";
import type { ImmersiveVariant } from "@/components/immersive-particles";

const ImmersiveParticles = dynamic(
  () =>
    import("@/components/immersive-particles").then(
      (module) => module.ImmersiveParticles
    ),
  { ssr: false }
);

export function ImmersiveParticlesLazy({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: ImmersiveVariant;
}) {
  return <ImmersiveParticles className={className} variant={variant} />;
}
