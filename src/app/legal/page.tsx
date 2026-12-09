import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { buildMetadata } from "@/lib/seo";
import { legalDocuments } from "@/content/legal";

export const metadata = buildMetadata({
  title: "Legal & Policies",
  description:
    "Privacy, terms, medical disclaimer and cancellation policy for Ayu Lanka Ayurveda Hospital.",
  path: "/legal",
});

export default function LegalIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Policies, plainly written."
        intro="How we handle your information, what this website does and does not do, and the terms that apply to consultations and programmes."
        breadcrumbs={[{ name: "Legal" }]}
      />
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2">
            {legalDocuments.map((document) => (
              <Link
                key={document.slug}
                href={`/legal/${document.slug}`}
                className="group rounded-2xl border border-forest/10 bg-ivory p-6 transition-colors hover:border-gold/50"
              >
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                  Updated {document.updated}
                </p>
                <h2 className="mt-2 text-2xl text-forest">{document.title}</h2>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                  {document.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-forest">
                  Read
                  <ArrowRight className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
