import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { getService, services } from "@/content/service-directory";
import { medicalDisclaimer } from "@/content/site";
import type { Metadata } from "next";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Services", href: "/services" },
            { name: service.name, href: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Services"
        title={service.name}
        intro={service.summary}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        breadcrumbs={[
          { name: "Services", href: "/services" },
          { name: service.name },
        ]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Contact Us
          </ButtonLink>
        }
      />

      {/* Primary Intro Section from original page */}
      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
            <div className="relative h-28 w-full overflow-hidden rounded-2xl border border-forest/10 bg-white p-4">
              <Image
                src={service.logo}
                alt={service.logoAlt}
                fill
                sizes="280px"
                className="object-contain p-3"
              />
            </div>

            <div>
              <h2 className="text-3xl text-forest sm:text-4xl">
                {service.introHeading}
              </h2>
              <div className="mt-4 max-w-3xl space-y-4 text-[0.98rem] leading-relaxed text-muted">
                {service.introParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7">
                <ButtonLink href="/contact" showArrow>
                  Contact Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions / Treatment Types List (when present on original page) */}
      {service.items && service.items.length > 0 && (
        <section className="bg-sand py-14 sm:py-20">
          <Container>
            <h2 className="max-w-3xl text-3xl text-forest sm:text-4xl">
              {service.listHeading}
            </h2>
            <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-forest/10 bg-ivory px-4 py-3.5 text-[0.95rem] font-medium text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {service.slug === "prime-care" && (
              <p className="mt-6 max-w-4xl text-[0.8rem] leading-relaxed text-muted">
                {medicalDisclaimer}
              </p>
            )}
          </Container>
        </section>
      )}

      {/* Original Photos from ayulankamedical.com */}
      <section
        className={
          service.items && service.items.length > 0
            ? "bg-ivory py-14 sm:py-20"
            : "bg-sand py-14 sm:py-20"
        }
      >
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.gallery.map((photo) => (
              <div
                key={photo.src}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-forest/10 ${
                  photo.fit === "contain" ? "bg-ink" : "bg-forest/5"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 95vw"
                  className={
                    photo.fit === "contain"
                      ? "object-contain p-3"
                      : "object-cover"
                  }
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing Section from original page */}
      <section
        className={
          service.items && service.items.length > 0
            ? "bg-sand py-14 sm:py-20"
            : "bg-ivory py-14 sm:py-20"
        }
      >
        <Container>
          <div
            className={`max-w-3xl rounded-3xl border border-forest/10 p-7 sm:p-10 ${
              service.items && service.items.length > 0 ? "bg-ivory" : "bg-sand"
            }`}
          >
            <h2 className="text-3xl text-forest sm:text-4xl">
              {service.closingHeading}
            </h2>
            <div className="mt-4 space-y-4 text-[0.98rem] leading-relaxed text-muted">
              {service.closingParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7">
              <ButtonLink href="/contact" showArrow>
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Other Services */}
      <section className="border-t border-forest/10 bg-ivory py-14 sm:py-20">
        <Container>
          <h2 className="text-2xl text-forest sm:text-3xl">Other services</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {otherServices.map((other) => {
              const isDarkBgPhoto = other.slug === "herbal-mart";
              return (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group grid overflow-hidden rounded-2xl border border-forest/10 bg-sand transition-all hover:border-forest/25 hover:shadow-soft sm:grid-cols-[0.42fr_0.58fr]"
                >
                  <div
                    className={`relative aspect-[16/10] sm:aspect-auto ${isDarkBgPhoto ? "bg-ink" : "bg-forest/5"}`}
                  >
                    <Image
                      src={other.heroImage}
                      alt={other.heroImageAlt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 90vw"
                      className={
                        isDarkBgPhoto
                          ? "object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-forest transition-colors group-hover:text-gold-deep">
                      {other.name}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                      {other.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
                      Learn More
                      <ArrowRight
                        className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Contact us"
        title={`Enquire about ${service.name}.`}
        intro="Call the hospital or send an enquiry to arrange your visit."
      />
    </>
  );
}
