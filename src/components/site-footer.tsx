import Link from "next/link";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { footerNav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-ivory">
      <Container className="pb-10 pt-12 md:pb-8 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1.5fr]">
          <div>
            <Link href="/" aria-label="Ayu Lanka home">
              <Logo tone="light" />
            </Link>
            <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-ivory/62">
              Doctor-led Ayurveda in Sri Lanka since 2010. Hospital care in
              Wattala, wellness programmes in Sigiriya and a community clinic in
              Kottawa.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Ayu Lanka on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/75 transition-colors hover:border-gold hover:text-gold"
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
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.88rem] text-ivory/65 transition-colors hover:text-ivory"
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

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ayu Lanka. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal/privacy-policy" className="transition-colors hover:text-ivory">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="transition-colors hover:text-ivory">
              Terms
            </Link>
            <Link href="/legal/medical-disclaimer" className="transition-colors hover:text-ivory">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
