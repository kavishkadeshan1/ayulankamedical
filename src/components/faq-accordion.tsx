import { Plus } from "lucide-react";

export function FaqAccordion({
  faqs,
  className,
}: {
  faqs: { question: string; answer: string }[];
  className?: string;
}) {
  return (
    <div className={className}>
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          className="group border-b border-forest/10 py-5 first:border-t"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left font-semibold text-forest">
            <span className="pr-2 text-[1.02rem] leading-snug">{faq.question}</span>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest transition-transform duration-200 group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="max-w-2xl pr-10 pt-3 text-[0.98rem] leading-relaxed text-muted">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
