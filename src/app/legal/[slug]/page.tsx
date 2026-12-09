import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import {
  getLegalDocument,
  legalDocuments,
} from "@/content/legal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalDocuments.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const document = getLegalDocument(slug);
  if (!document) return {};
  return buildMetadata({
    title: document.title,
    description: document.description,
    path: `/legal/${document.slug}`,
  });
}

export default async function LegalPage({ params }: Params) {
  const { slug } = await params;
  const document = getLegalDocument(slug);
  if (!document) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Legal", href: "/legal" },
          { name: document.title, href: `/legal/${document.slug}` },
        ])}
      />
      <PageHero
        eyebrow="Legal"
        title={document.title}
        intro={document.description}
        breadcrumbs={[{ name: "Legal" }, { name: document.title }]}
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-16">
            <article className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-9">
              <div className="flex items-center gap-2 border-b border-forest/10 pb-4 text-[0.74rem] text-muted">
                <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                Last updated {document.updated}
              </div>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-ink">
                {document.intro}
              </p>
              <div className="rich-text mt-8">
                {document.sections.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul>
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </article>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Legal documents</p>
                <ul className="mt-4 space-y-3">
                  {legalDocuments.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/legal/${item.slug}`}
                        aria-current={item.slug === document.slug ? "page" : undefined}
                        className={`group flex items-center justify-between gap-3 border-b border-forest/10 pb-3 text-[0.86rem] font-semibold last:border-0 last:pb-0 ${
                          item.slug === document.slug ? "text-gold-deep" : "text-forest"
                        }`}
                      >
                        {item.title}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="font-display text-xl">Questions?</p>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ivory/70">
                  For privacy, cancellation or medical questions, contact our
                  team directly.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-[0.12em] text-gold"
                >
                  Contact us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
