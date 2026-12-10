import { Clock, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { locations } from "@/content/locations";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "Request an Appointment",
  description:
    "Request an Ayurvedic consultation at Ayu Lanka in Wattala, Sigiriya or Kottawa. Our team will follow up to discuss availability and next steps.",
  path: "/appointments",
  image: "/images/clinic-reception.jpg",
});

export default function AppointmentsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Appointments", href: "/appointments" },
        ])}
      />
      <PageHero
        eyebrow="Appointments"
        title={
          <>
            Start with a
            <br />
            <span className="italic text-gold">conversation.</span>
          </>
        }
        intro="Tell us which centre you have in mind and what you would like help with. Our team will get back to you to discuss the right next step."
        image="/images/clinic-reception.jpg"
        imageAlt="A therapist provides an Ayurvedic treatment at Ayu Lanka"
        breadcrumbs={[{ name: "Appointments" }]}
        actions={
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory/40 px-6 text-[0.8rem] font-bold uppercase tracking-[0.11em] text-ivory transition-colors hover:bg-ivory hover:text-forest"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call our team
          </a>
        }
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-16">
            <div className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8 lg:p-10">
              <p className="eyebrow text-gold-deep">Appointment enquiry</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                How can we help?
              </h2>
              <p className="mt-3 mb-8 max-w-2xl text-[0.94rem] leading-relaxed text-muted">
                Share your preferred branch and a little about your enquiry.
                Please do not include medical records or sensitive health
                information in this form.
              </p>
              <ContactForm defaultInterest="A consultation" />
            </div>

            <aside className="space-y-5">
              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="eyebrow text-gold">What happens next</p>
                <ol className="mt-5 space-y-4">
                  {[
                    "Our team reviews your enquiry.",
                    "We contact you to confirm availability and answer questions.",
                    "Your appointment is confirmed directly with the centre.",
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ivory/10 text-xs font-bold text-gold">
                        0{index + 1}
                      </span>
                      <span className="pt-1 text-[0.86rem] leading-relaxed text-ivory/80">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Please note</p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                  Sending this form is an enquiry, not a confirmed appointment.
                  No payment is taken on this website. For urgent medical help,
                  call emergency services or go to the nearest hospital.
                </p>
                <ButtonLink
                  href="/locations"
                  variant="secondary"
                  size="sm"
                  showArrow
                  className="mt-5"
                >
                  Choose a centre
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-18">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-gold-deep">Three locations</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                Choose where to begin.
              </h2>
            </div>
            <ButtonLink href="/contact" variant="secondary" size="sm">
              General enquiries
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {locations.map((location) => (
              <article
                key={location.slug}
                className="rounded-2xl border border-forest/10 bg-sand p-6"
              >
                <span className="rounded-full bg-forest px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ivory">
                  {location.type}
                </span>
                <h3 className="mt-4 font-display text-2xl text-forest">
                  {location.shortName}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-[0.82rem] leading-relaxed text-muted">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  {location.address.slice(0, 2).join(", ")}
                </p>
                <p className="mt-2 flex items-center gap-2 text-[0.78rem] text-muted">
                  <Clock
                    className="h-3.5 w-3.5 text-gold-deep"
                    aria-hidden="true"
                  />
                  {location.hours}
                </p>
                <ButtonLink
                  href={`/locations/${location.slug}`}
                  variant="ghost"
                  size="sm"
                  showArrow
                  className="mt-4 px-0"
                >
                  Centre details
                </ButtonLink>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
