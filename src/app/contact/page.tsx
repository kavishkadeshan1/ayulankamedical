import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { locations } from "@/content/locations";
import { generalFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Contact Ayu Lanka Ayurveda Hospital in Wattala, Sigiriya or Kottawa. Enquire about a consultation, wellness programme or partner hotel arrangement. We reply within one business day.",
  path: "/contact",
  image: "/images/clinic-reception.jpg",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(generalFaqs.slice(0, 4)),
          breadcrumbSchema([{ name: "Contact", href: "/contact" }]),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what
            <br />
            <span className="italic text-gold">you need.</span>
          </>
        }
        intro="Send an enquiry, call the hospital or contact a location directly. Our team reads every message and aims to reply within one business day."
        breadcrumbs={[{ name: "Contact" }]}
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div className="rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-8 lg:p-10">
              <div className="mb-8">
                <p className="eyebrow text-gold-deep">Enquiry form</p>
                <h2 className="mt-3 text-3xl text-forest sm:text-4xl">How can we help?</h2>
                <p className="mt-3 max-w-2xl text-[0.94rem] leading-relaxed text-muted">
                  Please share your dates, the programme or treatment you are
                  considering and anything our doctor should know. Do not send
                  medical records through this form.
                </p>
              </div>
              <ContactForm />
            </div>

            <aside className="space-y-5">
              <div className="rounded-2xl bg-forest p-6 text-ivory">
                <p className="eyebrow text-gold">Hospital</p>
                <a href={site.phoneHref} className="mt-3 flex items-center gap-2.5 text-[0.95rem] font-semibold">
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <a href={site.secondaryPhoneHref} className="mt-2 flex items-center gap-2.5 text-[0.88rem] text-ivory/75">
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.secondaryPhoneDisplay}
                </a>
                <a href={site.emailHref} className="mt-2 flex items-center gap-2.5 text-[0.88rem] text-ivory/75">
                  <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.email}
                </a>
                <p className="mt-4 flex items-start gap-2.5 border-t border-ivory/12 pt-4 text-[0.82rem] leading-relaxed text-ivory/60">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {site.hours}
                </p>
              </div>

              <div className="rounded-2xl border border-forest/10 bg-ivory p-6">
                <p className="eyebrow text-gold-deep">Prefer to write?</p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                  Email us with your dates and question. We can arrange a call or
                  a video consultation if that is easier.
                </p>
                <a
                  href={site.emailHref}
                  className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-forest px-4 text-[0.74rem] font-bold uppercase tracking-[0.1em] text-ivory"
                >
                  Email our team
                </a>
              </div>

              <div className="rounded-2xl border border-brick/20 bg-brick/[0.04] p-5">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-brick" aria-hidden="true" />
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-forest">
                    Medical emergency?
                  </p>
                </div>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
                  Do not use this form. Call Sri Lanka&apos;s emergency ambulance
                  service on <strong className="text-forest">1990</strong> or go to
                  the nearest hospital.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-gold-deep">Direct contacts</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">Each location, directly.</h2>
            </div>
            <Link href="/locations" className="link-arrow hidden sm:inline-flex">
              All locations
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {locations.map((location) => (
              <div key={location.slug} className="rounded-2xl border border-forest/10 bg-sand p-6">
                <span className="rounded-full bg-forest px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ivory">
                  {location.type}
                </span>
                <h3 className="mt-3 text-xl text-forest">{location.shortName}</h3>
                <p className="mt-2 flex items-start gap-2 text-[0.82rem] leading-relaxed text-muted">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  {location.address.slice(0, 2).join(", ")}
                </p>
                <a
                  href={location.phoneHref}
                  className="mt-2 flex items-center gap-2 text-[0.85rem] font-semibold text-forest"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  {location.phone}
                </a>
                <p className="mt-2 flex items-center gap-2 text-[0.78rem] text-muted">
                  <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  {location.hours}
                </p>
                <div className="mt-4 flex gap-3">
                  <Link
                    href={`/locations/${location.slug}`}
                    className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-forest underline decoration-gold"
                  >
                    Details
                  </Link>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-forest underline decoration-gold"
                  >
                    Map
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow text-gold-deep">Before you write</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">Quick answers.</h2>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">
                A few common questions about enquiries, accommodation and
                consultations. If yours is not here, send us a message.
              </p>
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-forest/10 bg-ivory p-4">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                <p className="text-[0.82rem] leading-relaxed text-muted">
                  We usually reply within one business day. Enquiries are not
                  bookings and no payment is taken on this website.
                </p>
              </div>
            </div>
            <FaqAccordion faqs={generalFaqs.slice(0, 5)} />
          </div>
        </Container>
      </section>
    </>
  );
}
