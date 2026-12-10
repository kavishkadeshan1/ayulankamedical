import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "forest" | "secondary" | "light" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-forest-soft",
  forest: "bg-forest text-ivory hover:bg-forest-soft",
  secondary:
    "border border-forest/20 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  light: "bg-ivory text-forest hover:bg-sand",
  "outline-light":
    "border border-ivory/40 bg-transparent text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  ghost: "text-forest hover:bg-forest/5",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-[0.8rem]",
  md: "min-h-11 px-5 text-[0.84rem]",
  lg: "min-h-12 px-7 text-[0.9rem]",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  showArrow?: boolean;
  prefetch?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  showArrow = false,
  prefetch,
  target,
  rel,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      target={target}
      rel={rel}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.01em] transition-colors duration-300",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  showArrow = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-[0.11em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
