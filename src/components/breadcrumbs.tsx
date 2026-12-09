import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({
  items,
  tone = "dark",
  className,
}: {
  items: Crumb[];
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-xs", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5",
          tone === "light" ? "text-ivory/65" : "text-muted"
        )}
      >
        <li>
          <Link
            href="/"
            className={cn(
              "transition-colors",
              tone === "light" ? "hover:text-ivory" : "hover:text-forest"
            )}
          >
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-50" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    tone === "light" ? "hover:text-ivory" : "hover:text-forest"
                  )}
                >
                  {item.name}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={tone === "light" ? "text-ivory" : "text-forest"}
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
