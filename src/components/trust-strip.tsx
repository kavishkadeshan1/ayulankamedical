import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

export function TrustStrip({ className }: { className?: string }) {
  const items = [
    { title: "Doctor-led", detail: "Every programme begins with an Ayurvedic doctor" },
    { title: "Since 2010", detail: "Hospital care in Wattala, near Colombo" },
    { title: "Three locations", detail: "Wattala · Sigiriya · Kottawa" },
    { title: "In-house pharmacy", detail: "Herbal medicines prepared by our team" },
  ];

  return (
    <div className={cn("border-y border-forest/10 bg-ivory", className)}>
      <Container>
        <dl className="grid divide-y divide-forest/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={cn(
                "py-6 sm:px-6 sm:py-7",
                index !== 0 && "lg:border-l lg:border-forest/10",
                index === 1 && "sm:border-l sm:border-forest/10",
                index === 2 && "sm:border-l-0 lg:border-l"
              )}
            >
              <dt className="font-display text-xl text-forest">{item.title}</dt>
              <dd className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
