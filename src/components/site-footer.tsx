import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { footerNav, site } from "@/content/site";
import { locations } from "@/content/locations";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <Container className="pb-20 pt-16 md:pb-10 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr]">
          <div>
            <Link href="/" prefetch={false} aria-label="Ayu Lanka home">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-[0.94rem] leading-relaxed text-ivory/62">
              Doctor-led Ayurveda in Sri Lanka since 2010. Hospital care in
              Wattala, wellness programmes in Sigiriya and a community clinic in
              Kottawa.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Ayu Lanka on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M14 8.5V7c0-.7.3-1 1-1h1.5V3.5H14c-2.5 0-3.5 1.5-3.5 3.5v1.5H8V12h2.5v9H14v-9h2.4l.4-3.5H14Z" />
                </svg>
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Ayu Lanka on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">
                  {group.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        prefetch={false}
                        className="text-[0.92rem] text-ivory/65 transition-colors hover:text-ivory"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 border-t border-ivory/10 pt-7 md:grid-cols-3">
          {locations.map((location) => (
            <div key={location.slug} className="text-[0.86rem] leading-relaxed">
              <h2 className="font-display text-lg text-ivory">
                <Link
                  href={`/locations/${location.slug}`}
                  prefetch={false}
                  className="transition-colors hover:text-gold"
                >
                  {location.name}
                </Link>
              </h2>
              <p className="mt-2 flex gap-2 text-ivory/55">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {location.address[0]}
                  <br />
                  {location.address[1]}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-ivory/55">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <a href={location.phoneHref} className="hover:text-ivory">
                  {location.phone}
                </a>
              </p>
              <p className="mt-2 text-ivory/40">{location.hours}</p>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
