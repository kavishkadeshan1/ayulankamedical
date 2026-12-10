import { Check, ClipboardList, Stethoscope } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { generalFaqs } from "@/content/faqs";

export const metadata = buildMetadata({
  title: "Your First Visit",
  description:
    "Know what to expect at your first Ayu Lanka consultation, what information to bring, and how the team discusses next steps.",
  path: "/your-first-visit",
  image: "/images/hospital-exterior.jpg",
});

const visitSteps = [
  {
    icon: ClipboardList,
    title: "Tell us what you need",
    detail:
      "Choose a centre and send an enquiry. Share your main concern and preferred dates, but do not send medical records through the website form.",
  },
  {
    icon: Stethoscope,
    title: "Meet with a doctor",
    detail:
      "Your Ayurvedic doctor will ask about your health history, current concerns, medication and goals. Bring recent reports or scans if they are relevant.",
  },
  {
    icon: Check,
    title: "Discuss a suitable plan",
    detail:
      "The doctor explains the recommended care and any next steps. If a programme is proposed, the team will confirm the details and quote with you before you decide.",
  },
];

const firstVisitFaqs = [
  generalFaqs.find(({ question }) =>
    question.startsWith("What should I bring")
  ),
  generalFaqs.find(({ question }) => question.startsWith("Do your doctors")),
  generalFaqs.find(({ question }) => question.startsWith("Can I book")),
].filter((faq): faq is (typeof generalFaqs)[number] => Boolean(faq));

export default function FirstVisitPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(firstVisitFaqs),
          breadcrumbSchema([
            { name: "Your first visit", href: "/your-first-visit" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Your first visit"
        title={
          <>
            Begin with a
            <br />
            <span className="italic text-gold">clear conversation.</span>
          </>
        }
        intro="Your first step is a discussion with our team and, where appropriate, a consultation with an Ayurvedic doctor. There is no pressure to book a programme."
        image="/images/hospital-exterior.jpg"
        imageAlt="Ayu Lanka Ayurveda Hospital in Wattala"
        breadcrumbs={[{ name: "Your first visit" }]}
        actions={
          <ButtonLink href="/appointments" size="lg" showArrow>
            Request an appointment
          </ButtonLink>
        }
      />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow text-gold-deep">A simple process</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                What to expect.
              </h2>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">
                Every person is different. Your doctor will learn about your
                needs before discussing which care, if any, may be appropriate.
              </p>
              <div className="mt-6 rounded-2xl border border-forest/10 bg-ivory p-5">
                <p className="text-[0.86rem] font-semibold text-forest">
                  A few things to bring
                </p>
                <ul className="mt-3 space-y-2 text-[0.84rem] leading-relaxed text-muted">
                  <li>• A list of your current medication and supplements</li>
                  <li>• Recent reports or scans related to your concern</li>
                  <li>• Your questions and preferred language</li>
                  <li>
                    • A brief note from your treating doctor, if you have a
                    complex history
                  </li>
                </ul>
              </div>
            </div>

            <ol className="space-y-4">
              {visitSteps.map(({ icon: Icon, title, detail }, index) => (
                <li
                  key={title}
                  className="flex gap-5 rounded-2xl border border-forest/10 bg-ivory p-6 sm:p-7"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
                      Step 0{index + 1}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-forest">
                      {title}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow text-gold-deep">Common questions</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">
                Feel prepared.
              </h2>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-muted">
                If you are unsure which centre or service to choose, contact us
                and we can help you work out the next step.
              </p>
              <ButtonLink
                href="/locations"
                variant="secondary"
                size="sm"
                showArrow
                className="mt-6"
              >
                Explore our centres
              </ButtonLink>
            </div>
            <FaqAccordion faqs={firstVisitFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
