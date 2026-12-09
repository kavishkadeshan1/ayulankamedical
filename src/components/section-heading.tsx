import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-5",
            tone === "light" ? "text-gold" : "text-gold-deep",
            align === "center" && "justify-center"
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "text-[2.3rem] leading-[1.06] sm:text-[3.1rem] lg:text-[3.5rem]",
          tone === "light" ? "text-ivory" : "text-forest"
        )}
      >
        {title}
      </Tag>
      {intro && (
        <div
          className={cn(
            "mt-5 max-w-2xl text-[1.02rem] leading-relaxed sm:text-[1.08rem]",
            tone === "light" ? "text-ivory/72" : "text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
