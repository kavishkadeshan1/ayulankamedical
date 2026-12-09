import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Container } from "@/components/container";
import { LogoMark } from "@/components/logo";
import { ButtonLink } from "@/components/button";

export default function NotFound() {
  return (
    <section className="bg-sand">
      <Container className="flex min-h-[70svh] flex-col items-center justify-center py-20 text-center">
        <LogoMark className="h-14 w-14" />
        <p className="eyebrow mt-8 justify-center text-gold-deep">Page not found</p>
        <h1 className="mt-4 max-w-2xl text-[2.8rem] leading-[0.98] text-forest sm:text-6xl">
          This path has wandered off.
        </h1>
        <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted">
          The page you were looking for may have moved. You can return home, explore
          our treatments and programmes, or contact our team directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg" showArrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
        <nav aria-label="Helpful links" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.8rem] font-semibold text-forest">
          {[
            { label: "Treatments", href: "/treatments" },
            { label: "Programmes", href: "/programmes" },
            { label: "Locations", href: "/locations" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex items-center gap-1 hover:text-gold-deep">
              {item.label}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <Link href="/" className="mt-12 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] text-muted hover:text-forest">
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          Ayu Lanka Ayurveda Hospital
        </Link>
      </Container>
    </section>
  );
}
