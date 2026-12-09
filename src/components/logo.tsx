import Image from "next/image";
import { cn } from "@/lib/utils";

const logoSources = {
  dark: {
    src: "/images/brand/logo-color-hires.png",
    width: 719,
    height: 152,
  },
  light: {
    src: "/images/brand/logo-white-trimmed.webp",
    width: 719,
    height: 152,
  },
} as const;

export function LogoMark({
  className,
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <Image
      src="/images/brand/mark.png"
      alt=""
      width={512}
      height={512}
      aria-hidden="true"
      className={cn("h-11 w-11 shrink-0", className)}
    />
  );
}

export function Logo({
  tone = "dark",
  compact = false,
  className,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}) {
  const source = logoSources[tone];

  return (
    <Image
      src={source.src}
      alt="Ayu Lanka Ayurveda Hospital"
      width={source.width}
      height={source.height}
      priority
      className={cn(
        "w-auto",
        compact ? "h-9" : "h-9 sm:h-11",
        className
      )}
    />
  );
}
