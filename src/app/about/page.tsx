import Image from "next/image";
import {
  BadgeCheck,
  ClipboardCheck,
  Compass,
  Eye,
  HeartHandshake,
  Leaf,
  Lock,
  ThumbsUp,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "The story of Ayu Lanka Ayurveda Hospital — from two nursing staff in 2010 to over 50 staff including 5 doctors, combining traditional Ayurveda with modern diagnostic care.",
  path: "/about",
  image: "/images/about/our-story.webp",
});

const storyParagraphs = [
  "Our essence is to live our motto of bringing life its value through the healing power of Ayurveda. Ayu Lanka Ayurveda Hospital has evolved from humble beginnings in 2010 — starting with just two nursing staff — to become a beacon of quality and effective Ayurvedic treatment closer to Colombo.",
  "Today, with over 50 staff including 5 doctors, we combine modern diagnostic methods with ancient herbal medication and expert healing techniques. Our goal is to treat both physical and mental health, ensuring a holistic approach to well-being.",
  "Beyond traditional Ayurveda, we have expanded into a more holistic healthcare facility. Our services go beyond a well-equipped hospital, offering treatments using our own organic oils and herbal combinations — from fat reduction and full-body massages to facials and hair colouring — in a relaxing atmosphere.",
  "We now strive to give a complete healing environment to our patients. From medicine to therapeutic care, and even focusing on your food, nourishment and retirement stage, we are here to give true meaning to our motto.",
];

const corporateValues = [
  { title: "Collaboration and Teamwork", icon: Users },
  { title: "Continuous Improvement", icon: TrendingUp },
  { title: "Evidence-Based Practice", icon: ClipboardCheck },
  { title: "Respect for Diversity", icon: HeartHandshake },
  { title: "Informed Consent", icon: ThumbsUp },
  { title: "Environmental Sustainability", icon: Leaf },
  { title: "Professional Competence", icon: BadgeCheck },
  { title: "Confidentiality", icon: Lock },
];

const leadershipTeam = [
  {
    name: "Dr. Chamila Nishadari",
    role: "Co-Founder / Chairman",
    bio: "Dr. Chamila Nishadari is an Ayurvedic practitioner from the University of Colombo, Faculty of Indigenous Medicine. At the forefront of Ayurvedic practice for well over a decade, she is responsible for numerous success stories in treating patients at various stages of illness. Combining indigenous Ayurveda with modern testing facilities, she believes in a harmonic balance of “Life” and “Science” for both local and foreign patients.",
    image: "/images/about/dr-chamila-nishadari.webp",
    imageAlt:
      "Dr. Chamila Nishadari, Co-Founder and Chairman of Ayu Lanka",
  },
  {
    name: "Mr. Pathum Akalanka",
    role: "Co-Founder / Managing Director",
    bio: "Mr. Pathum Akalanka brings a strong corporate background of over 20 years in the business and IT industry. Educated at St. Joseph's College, Colombo 10, he holds an MBA from Sheffield Hallam University (UK) and a BSc in Computer Science from the University of Colombo. His vision for strategic business planning, team building and execution has shaped Ayu Lanka's growth.",
    image: "/images/about/pathum-akalanka.webp",
    imageAlt:
      "Mr. Pathum Akalanka, Co-Founder and Managing Director of Ayu Lanka",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", href: "/about" }])} />

      <PageHero
        eyebrow="About Ayu Lanka · Since 2010"
        title={
          <>
            Valuable care,
            <br />
            <span className="italic text-gold">for valuable life.</span>
          </>
        }
        intro="Our essence is to bring life its value through the healing power of Ayurveda — authentic, doctor-led care that has grown from two nursing staff in 2010 to a 50+ member team."
        image="/images/hospital-exterior.jpg"
        imageAlt="Ayu Lanka Ayurveda Hospital building in Wattala"
        breadcrumbs={[{ name: "About Us" }]}
        actions={
          <>
            <ButtonLink href="/appointments" size="lg" showArrow>
              Request an appointment
            </ButtonLink>
            <ButtonLink href="#team" variant="outline-light" size="lg">
              Meet our team
            </ButtonLink>
          </>
        }
      />

      {/* Our story */}
      <section className="relative overflow-hidden bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Our story"
                title={
                  <>
                    History of
                    <br />
                    <span className="italic text-gold-deep">Ayu Lanka.</span>
                  </>
                }
              />

              <div className="mt-7 space-y-5 text-[0.96rem] leading-relaxed text-muted">
                <p className="text-[1.05rem] leading-relaxed text-forest">
                  {storyParagraphs[0]}
                </p>
                {storyParagraphs.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {site.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-forest/10 bg-ivory px-4 py-3.5"
                  >
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl leading-none text-forest">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="relative lg:pt-4">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-forest/15 bg-forest/10 shadow-[0_30px_70px_-30px_rgba(11,34,29,0.45)]">
                <Image
                  src="/images/about/our-story.webp"
                  alt="The Ayu Lanka reception and clinical team at Wattala"
                  fill
                  sizes="(min-width: 1024px) 42vw, 92vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent" />
              </div>
              <figcaption className="mt-4 flex items-start gap-3 text-[0.8rem] leading-relaxed text-muted">
                <span
                  aria-hidden="true"
                  className="mt-2 h-px w-7 shrink-0 bg-gold-deep"
                />
                Our Wattala reception and clinical team — the people behind
                Ayu Lanka&apos;s everyday care.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Motto banner */}
      <section
        aria-label="Our essence"
        className="relative isolate overflow-hidden border-y border-forest/10"
      >
        <Image
          src="/images/about/about-banner.webp"
          alt="Ayu Lanka herbal oils and traditional Ayurvedic preparations"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-forest-deep/82" />
        <Container className="relative z-10 flex flex-col items-center py-16 text-center sm:py-20">
          <p className="eyebrow justify-center text-gold">Our essence</p>
          <p className="mt-5 max-w-4xl font-display text-[1.7rem] leading-snug text-ivory sm:text-4xl">
            “To bring life its value through the healing power of Ayurveda.”
          </p>
          <ButtonLink
            href="/services"
            variant="outline-light"
            size="lg"
            className="mt-7"
            showArrow
          >
            Discover our services
          </ButtonLink>
        </Container>
      </section>

      {/* Vision and mission */}
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Vision & mission"
            title="Guided by a clear purpose."
            intro="Traditional wisdom, modern diagnostics and a complete healing environment — held together by a single standard of care."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-sand p-7 sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 top-3 font-display text-[5.5rem] leading-none text-forest/[0.06]"
              >
                01
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-ivory shadow-soft">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-8 text-gold-deep">Vision</p>
              <p className="mt-3 font-display text-[1.45rem] leading-snug text-forest sm:text-2xl">
                To be the leading Ayurvedic wellness center, renowned for
                providing holistic healthcare solutions and promoting the
                traditional wisdom of Ayurveda to enhance the well-being of
                individuals and communities.
              </p>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-forest/20 bg-forest p-7 text-ivory sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 top-3 font-display text-[5.5rem] leading-none text-ivory/[0.07]"
              >
                02
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory/10 text-gold">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-8 text-gold">Mission</p>
              <p className="mt-3 font-display text-[1.45rem] leading-snug sm:text-2xl">
                “To provide exceptional Ayurvedic healthcare, promote Ayurvedic
                heritage, empower individuals for self-care, and foster a
                compassionate healing environment.”
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* Corporate values */}
      <section className="border-y border-forest/10 bg-sand py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <SectionHeading
              eyebrow="Our corporate values"
              title={
                <>
                  Eight commitments.
                  <br />
                  <span className="italic text-gold-deep">One standard of care.</span>
                </>
              }
            />
            <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted lg:justify-self-end">
              Every consultation, therapy and conversation at Ayu Lanka is
              guided by the principles below — for patients, families and our
              team alike.
            </p>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporateValues.map(({ title, icon: Icon }) => (
              <li
                key={title}
                className="group rounded-2xl border border-forest/10 bg-ivory p-5 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-forest/25 hover:shadow-soft"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/[0.06] text-gold-deep transition-colors duration-300 group-hover:bg-forest group-hover:text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[0.88rem] font-semibold leading-snug text-forest">
                  {title}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Leadership */}
      <section
        id="team"
        className="relative overflow-hidden bg-forest-deep py-16 text-ivory sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_65%_at_50%_0%,rgba(184,137,74,0.16),transparent_70%)]"
        />
        <Container className="relative">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              tone="light"
              eyebrow="Meet our team"
              title={
                <>
                  The people behind
                  <br />
                  <span className="italic text-gold">Ayu Lanka.</span>
                </>
              }
              intro="One doctor, one strategist, and a shared belief that authentic Ayurveda belongs at the heart of modern healthcare."
            />
            <ButtonLink
              href="/doctors"
              variant="outline-light"
              showArrow
              className="shrink-0"
            >
              Our clinical team
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {leadershipTeam.map((leader) => (
              <article
                key={leader.name}
                className="group overflow-hidden rounded-[2rem] border border-ivory/12 bg-ivory/[0.06] shadow-[0_30px_70px_-34px_rgba(0,0,0,0.75)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-forest-deep/60">
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 42vw, 92vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/45 to-transparent" />
                </div>
                <div className="p-6 sm:p-7">
                  <span className="inline-flex rounded-full bg-gold px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-ink">
                    {leader.role}
                  </span>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-ivory sm:text-3xl">
                    {leader.name}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-ivory/70">
                    {leader.bio}
                  </p>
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
