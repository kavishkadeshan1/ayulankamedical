import { ArrowUpRight, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { locations } from "@/content/locations";
import { travelFaqs } from "@/content/faqs";

export const metadata = buildMetadata({
  title: "Travel to Ayu Lanka",
  description:
    "Plan a visit to Ayu Lanka in Wattala, Sigiriya or Kottawa. Find travel guidance, nearby accommodation information and branch details.",
  path: "/travel",
  image: "/images/sigiriya-fortress.jpg",
});

export default function TravelPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(travelFaqs),
          breadcrumbSchema([{ name: "Travel", href: "/travel" }]),
        ]}
      />
      <PageHero
        eyebrow="Plan your visit"
        title={
          <>
            Getting here,
            <br />
            <span className="italic text-gold">made clearer.</span>
          </>
        }
        intro="Whether you are visiting from nearby or travelling to the Cultural Triangle, our team can help you understand the route and plan the practical details."
        image="/images/sigiriya-fortress.jpg"
        imageAlt="Sigiriya Rock Fortress in Sri Lanka"
        breadcrumbs={[{ name: "Travel" }]}
        actions={
          <ButtonLink href="/appointments" size="lg" showArrow>
            Ask about travel
          </ButtonLink>
        }
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow text-gold-deep">Find your centre</p>
            <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
              Travel details by location.
            </h2>
            <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">
              Journey times are estimates and can vary with traffic and route.
              Contact the relevant centre to confirm current arrangements.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.slug}
                className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-7"
              >
                <span className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {location.type}
                </span>
                <h3 className="mt-3 font-display text-2xl text-forest">
                  {location.shortName}
                </h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted">
                  {location.address.slice(0, 2).join(", ")}
                </p>
                <dl className="mt-5 space-y-4 border-t border-forest/10 pt-5">
                  {location.travel.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-forest">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
                {location.accommodation && (
                  <p className="mt-4 rounded-xl bg-sand p-4 text-[0.8rem] leading-relaxed text-muted">
                    {location.accommodation}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink
                    href={`/locations/${location.slug}`}
                    variant="ghost"
                    size="sm"
                    showArrow
                    className="px-0"
                  >
                    Centre details
                  </ButtonLink>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-forest underline decoration-gold underline-offset-4"
                  >
                    Directions
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow text-gold-deep">Before you travel</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                Practical questions.
              </h2>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">
                Travel requirements can change. Confirm your route and
                arrangements with the team, and check official sources for
                current entry requirements.
              </p>
              <ButtonLink
                href="/appointments"
                variant="secondary"
                size="sm"
                showArrow
                className="mt-6"
              >
                Enquire about your trip
              </ButtonLink>
            </div>
            <FaqAccordion faqs={travelFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
