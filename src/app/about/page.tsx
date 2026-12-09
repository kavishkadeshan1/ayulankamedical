import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "About Ayu Lanka",
  description:
    "Founded in 2010, Ayu Lanka Ayurveda Hospital combines traditional Ayurvedic medicine with modern diagnostic care across Wattala, Sigiriya, and Kottawa.",
  path: "/about",
  image: "/images/team.jpg",
});

const corporateValues = [
  "Collaboration and Teamwork",
  "Continuous Improvement",
  "Evidence-Based Practice",
  "Respect for Diversity",
  "Informed Consent",
  "Environmental Sustainability",
  "Professional Competence",
  "Confidentiality",
];

const leadershipTeam = [
  {
    name: "Dr. Chamila Nishadari",
    role: "Co-Founder & Chairman",
    credentials: "BAMS (Hons), University of Colombo · Reg No 13429",
    bio: "An Ayurvedic practitioner from the Faculty of Indigenous Medicine, University of Colombo, with over a decade of clinical practice combining indigenous Ayurveda with modern testing facilities.",
    image: "/images/dr-chamila-portrait.png",
    imageAlt: "Dr. Chamila Nishadari, Co-Founder and Chairman of Ayu Lanka",
    href: "/doctors/dr-chamila-nishadari",
  },
  {
    name: "Mr. Pathum Akalanka",
    role: "Co-Founder & Managing Director",
    credentials: "MBA (Sheffield Hallam, UK) · BSc Computer Science (Colombo)",
    bio: "Brings over 20 years of business and IT leadership to Ayu Lanka, guiding strategic planning, team development, and patient-focused hospital operations.",
    image: "/images/mr-pathum-akalanka.png",
    imageAlt: "Mr. Pathum Akalanka, Co-Founder and Managing Director of Ayu Lanka",
    href: null,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", href: "/about" }])} />

      <PageHero
        eyebrow="Our story"
        title={
          <>
            About
            <br />
            <span className="italic text-gold">Ayu Lanka.</span>
          </>
        }
        intro="Evolving since 2010 from two nursing staff into a 50+ member clinical team and five Ayurvedic doctors."
        image="/images/team.jpg"
        imageAlt="The Ayu Lanka clinical and operations team"
        breadcrumbs={[{ name: "About" }]}
        actions={
          <ButtonLink href="/contact" size="lg" showArrow>
            Contact us
          </ButtonLink>
        }
      />

      {/* History */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="History of Ayu Lanka"
                title="Caring since 2010."
              />
              <div className="mt-6 space-y-4 text-[0.96rem] leading-relaxed text-muted">
                <p>
                  Ayu Lanka Ayurveda Hospital began in 2010 with just two nursing staff, guided by the intention to bring reliable, authentic Ayurvedic care closer to Colombo.
                </p>
                <p>
                  Today, with over 50 staff including 5 Ayurvedic doctors, we unite classical herbal medicine and therapies with modern diagnostic support — caring for physical and mental well-being across Wattala, Sigiriya, and Kottawa.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/about/facilities" variant="forest">
                  Our facilities
                </ButtonLink>
                <ButtonLink href="/about/gallery" variant="secondary" showArrow>
                  Image gallery
                </ButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/hospital-exterior.jpg"
                  alt="Ayu Lanka Ayurveda Hospital exterior in Wattala"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/herbal-pharmacy.jpg"
                  alt="In-house herbal pharmacy at Ayu Lanka"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision, Mission & Corporate Values */}
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-forest/10 bg-sand p-7 sm:p-9">
              <p className="eyebrow text-gold-deep">Vision</p>
              <p className="mt-4 font-display text-2xl leading-snug text-forest">
                To be the leading Ayurvedic wellness center, renowned for holistic healthcare solutions and promoting the traditional wisdom of Ayurveda.
              </p>
            </div>
            <div className="rounded-3xl border border-forest/10 bg-forest p-7 text-ivory sm:p-9">
              <p className="eyebrow text-gold">Mission</p>
              <p className="mt-4 font-display text-2xl leading-snug">
                “To provide exceptional Ayurvedic healthcare, promote Ayurvedic heritage, empower individuals for self-care, and foster a compassionate healing environment.”
              </p>
            </div>
          </div>

          <div className="mt-14">
            <p className="eyebrow text-gold-deep">Our corporate values</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {corporateValues.map((value) => (
                <li
                  key={value}
                  className="flex items-center gap-2.5 rounded-xl border border-forest/10 bg-sand px-4 py-3.5 text-[0.86rem] font-semibold text-forest"
                >
                  <Check className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="bg-sand py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Meet our co-founders."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {leadershipTeam.map((leader) => (
              <article
                key={leader.name}
                className="grid overflow-hidden rounded-3xl border border-forest/10 bg-ivory shadow-card sm:grid-cols-[0.42fr_0.58fr]"
              >
                <div className="relative aspect-[4/5] bg-forest/5 sm:aspect-auto">
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-7">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
                    {leader.role}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl text-forest">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-[0.78rem] font-medium text-muted">
                    {leader.credentials}
                  </p>
                  <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-muted">
                    {leader.bio}
                  </p>
                  {leader.href && (
                    <div className="mt-5">
                      <ButtonLink href={leader.href} variant="secondary" size="sm" showArrow>
                        Full profile
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
