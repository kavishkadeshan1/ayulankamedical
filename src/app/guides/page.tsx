import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Stethoscope } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ayurveda & Visit Guides",
  description:
    "Practical guides to preparing for an Ayurvedic consultation, understanding programme options and planning a visit to Ayu Lanka.",
  path: "/guides",
  image: "/images/sigiriya-treatment-room.jpg",
});

const guides = [
  {
    icon: BookOpen,
    category: "Before your visit",
    title: "Preparing for your first consultation",
    summary:
      "What to bring, what to share with your doctor and how to ask questions about your care.",
    href: "/your-first-visit",
    link: "Read the first-visit guide",
  },
  {
    icon: Stethoscope,
    category: "Choosing care",
    title: "Understanding treatment options",
    summary:
      "Explore the treatments offered at Ayu Lanka and discuss suitability with a qualified practitioner.",
    href: "/treatments",
    link: "Explore treatments",
  },
  {
    icon: BookOpen,
    category: "Programme planning",
    title: "Choosing a programme duration",
    summary:
      "Compare available programme lengths and learn what is included before requesting an individual quote.",
    href: "/programmes",
    link: "Compare programmes",
  },
  {
    icon: Compass,
    category: "Travel planning",
    title: "Planning a visit to Sri Lanka",
    summary:
      "Review travel information for Wattala, Sigiriya and Kottawa, including the details to confirm before you go.",
    href: "/travel",
    link: "Explore travel guidance",
  },
  {
    icon: BookOpen,
    category: "Costs & inclusions",
    title: "Understanding your programme quote",
    summary:
      "See how programme quotes are prepared and which travel or accommodation costs may be separate.",
    href: "/pricing",
    link: "View pricing information",
  },
  {
    icon: Compass,
    category: "Find a centre",
    title: "Choosing the right location",
    summary:
      "Get to know the hospital in Wattala, wellness centre in Sigiriya and clinic in Kottawa.",
    href: "/locations",
    link: "Compare locations",
  },
];

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Guides", href: "/guides" }])}
      />
      <PageHero
        eyebrow="Ayu Lanka guides"
        title={
          <>
            Helpful context
            <br />
            <span className="italic text-gold">for your next step.</span>
          </>
        }
        intro="Practical information about consultations, programmes and travel, gathered in one place. For personal medical advice, speak directly with a qualified doctor."
        image="/images/sigiriya-treatment-room.jpg"
        imageAlt="Ayurvedic treatment room at Ayu Lanka Sigiriya"
        breadcrumbs={[{ name: "Guides" }]}
        actions={
          <ButtonLink href="/appointments" size="lg" showArrow>
            Ask our team
          </ButtonLink>
        }
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-gold-deep">Explore the guides</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                Useful information, clearly explained.
              </h2>
            </div>
            <p className="max-w-lg text-[0.9rem] leading-relaxed text-muted">
              These resources help you prepare and explore. They do not replace
              an individual medical consultation.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.map(({ icon: Icon, category, title, summary, href, link }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-64 flex-col rounded-2xl border border-forest/10 bg-ivory p-6 transition-all hover:-translate-y-1 hover:border-forest/25 hover:shadow-card sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-5 text-[0.64rem] font-bold uppercase tracking-[0.15em] text-gold-deep">
                  {category}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-tight text-forest">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-[0.84rem] leading-relaxed text-muted">
                  {summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-forest">
                  {link}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Still have questions?"
        title="We’re happy to help you plan."
        intro="Tell us what you are considering and our team will help with the practical next steps."
        primaryLabel="Request an appointment"
        primaryHref="/appointments"
      />
    </>
  );
}
