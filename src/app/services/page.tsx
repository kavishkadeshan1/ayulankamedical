import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { services } from "@/content/service-directory";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore Ayu Lanka's services: Prime Care, Elite Care, and Herbal Mart.",
  path: "/services",
  image: "/images/services/shared-2.webp",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", href: "/services" }]),
          ...services.map((service) => serviceSchema(service)),
        ]}
      />

      <PageHero
        eyebrow="Ayu Lanka"
        title="Services"
        intro="Prime Care, Elite Care, and Herbal Mart at Ayu Lanka Ayurveda Hospital."
        image="/images/services/shared-2.webp"
        imageAlt="Traditional Ayurvedic steam bath prepared with fresh medicinal leaves"
        breadcrumbs={[{ name: "Services" }]}
      />

      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((service) => {
              const isDarkBgPhoto = service.slug === "herbal-mart";
              return (
                <article
                  key={service.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/25 hover:shadow-soft"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className={`relative block aspect-[16/10] overflow-hidden ${isDarkBgPhoto ? "bg-ink" : "bg-forest/5"}`}
                  >
                    <Image
                      src={service.heroImage}
                      alt={service.heroImageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className={
                        isDarkBgPhoto
                          ? "object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                          : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      }
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="relative mb-5 h-16 w-full overflow-hidden rounded-xl border border-forest/10 bg-white p-2.5">
                      <Image
                        src={service.logo}
                        alt={service.logoAlt}
                        fill
                        sizes="(min-width: 1024px) 24vw, 80vw"
                        className="object-contain p-2"
                      />
                    </div>

                    <h2 className="font-display text-2xl text-forest">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-gold-deep"
                      >
                        {service.name}
                      </Link>
                    </h2>

                    <p className="mt-3 flex-1 text-[0.94rem] leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <div className="mt-6 pt-2">
                      <ButtonLink
                        href={`/services/${service.slug}`}
                        variant="forest"
                        size="sm"
                        className="w-full"
                        showArrow
                      >
                        Learn More
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-forest/10 bg-ivory py-14 sm:py-20">
        <Container>
          <div className="space-y-8">
            {services.map((service) => (
              <div
                key={service.slug}
                className="grid items-center gap-6 rounded-2xl border border-forest/10 bg-sand p-6 sm:p-8 lg:grid-cols-[240px_1fr_auto]"
              >
                <div className="relative h-20 w-full overflow-hidden rounded-xl border border-forest/10 bg-white p-3">
                  <Image
                    src={service.logo}
                    alt={service.logoAlt}
                    fill
                    sizes="240px"
                    className="object-contain p-2.5"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-forest">
                    {service.name} — {service.introHeading}
                  </h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">
                    {service.introParagraphs[0]}
                  </p>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="link-arrow shrink-0"
                >
                  View {service.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Contact us"
        title="Speak with our team."
        intro="Call the hospital or send an enquiry to arrange a consultation."
      />
    </>
  );
}
