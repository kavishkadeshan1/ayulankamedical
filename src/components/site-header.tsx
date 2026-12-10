"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/button";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [group, setGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navTimerRef = useRef<number | null>(null);

  const normalizeRoute = (href: string) => {
    const clean = href.split("#")[0].split("?")[0];
    return clean === "/" ? "/" : clean.replace(/\/+$/, "");
  };

  const withTrailingSlash = (href: string) => {
    if (href === "/" || href.includes("#") || href.includes("?")) return href;
    return href.endsWith("/") ? href : `${href}/`;
  };

  const clearPendingNav = () => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  };

  const handleNavClick = (href: string, closeMobile = false) => {
    setGroup(null);
    if (closeMobile) {
      closeMobileMenu();
    }
    clearPendingNav();

    const target = normalizeRoute(href);
    const current = normalizeRoute(pathname);
    if (target === current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const fallbackUrl = withTrailingSlash(href);
    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      window.location.assign(fallbackUrl);
    }, 1500);
  };

  const closeMobileMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
    setMobileGroup(null);
  };

  useEffect(() => {
    clearPendingNav();
    document.body.style.overflow = "";
    setOpen(false);
    setGroup(null);
    setMobileGroup(null);
  }, [pathname]);

  useEffect(() => () => clearPendingNav(), []);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = document.getElementById("mobile-menu");
      const items = dialog?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div className="hidden bg-forest-deep text-ivory/80 md:block">
        <Container className="flex h-8 items-center justify-between font-mono text-[0.65rem] tracking-[0.03em]">
          <p>Doctor-led Ayurveda since 2010 · Wattala · Sigiriya · Kottawa</p>
          <div className="flex items-center gap-5">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <a
              href={site.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </Container>
      </div>

      <header className="sticky top-0 z-50 border-b border-forest/15 bg-ivory/95 backdrop-blur-md">
        <Container className="flex h-[4.25rem] items-center justify-between gap-4">
          <Link
            href="/"
            prefetch={false}
            onClick={() => handleNavClick("/")}
            className="rounded-sm"
            aria-label="Ayu Lanka Ayurveda Hospital home"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {mainNav.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`) ||
                item.children?.some(
                  (child) =>
                    pathname === child.href ||
                    pathname.startsWith(`${child.href}/`)
                );
              return (
                <div key={item.href} className="relative flex items-center" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setGroup(null); }} onKeyDown={e => { if (e.key === 'Escape' && group === item.href) { setGroup(null); e.currentTarget.querySelector('button')?.focus(); } }}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[0.82rem] font-medium tracking-[0.01em] transition-colors",
                    active
                      ? "text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold"
                      : "text-forest/70 hover:text-forest"
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <>
                    <button
                      type="button"
                      className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-forest/70 transition-colors hover:bg-forest/5 hover:text-forest"
                      aria-label={`${item.label} submenu`}
                      aria-expanded={group === item.href}
                      onClick={() => setGroup(group === item.href ? null : item.href)}
                    >
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          group === item.href && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {group === item.href && (
                      <ul className="absolute left-0 top-full mt-1.5 w-52 rounded-2xl border border-forest/12 bg-ivory p-2 shadow-soft">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              prefetch={false}
                              onClick={() => handleNavClick(child.href)}
                              className={cn(
                                "block rounded-xl px-3.5 py-2 text-[0.84rem] font-medium transition-colors hover:bg-sand hover:text-forest",
                                pathname === child.href
                                  ? "bg-sand text-forest"
                                  : "text-muted"
                              )}
                              aria-current={pathname === child.href ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
                </div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full px-2 py-2 text-xs font-bold text-forest transition-colors hover:text-gold-deep"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/15">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="hidden xl:inline">Call for Appointment</span>
            </a>
            <ButtonLink
              href="/appointments"
              prefetch={false}
              onClick={() => handleNavClick("/appointments")}
              size="sm"
            >
              Appointments
            </ButtonLink>
          </div>

          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={site.phoneHref}
              aria-label="Call Ayu Lanka"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setMobileGroup(null);
                setOpen(true);
              }}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 h-full w-full bg-forest-deep/55 backdrop-blur-[2px]"
          />
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 flex h-full w-[min(23rem,92vw)] flex-col overflow-y-auto bg-ivory p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <Logo compact />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6 flex flex-col">
              {mainNav.map((item, index) => {
                const isExpanded = mobileGroup === item.href;
                const submenuId = `mobile-submenu-${index}`;
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`) ||
                  item.children?.some(
                    (child) =>
                      pathname === child.href ||
                      pathname.startsWith(`${child.href}/`)
                  );

                return (
                  <div key={item.href} className="border-b border-forest/10">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        prefetch={false}
                        onClick={() => handleNavClick(item.href, true)}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn(
                          "flex-1 py-3.5 font-display text-2xl transition-colors",
                          active ? "text-forest" : "text-forest/85 hover:text-forest"
                        )}
                      >
                        {item.label}
                      </Link>
                      {item.children ? (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileGroup(isExpanded ? null : item.href)
                          }
                          aria-expanded={isExpanded}
                          aria-controls={submenuId}
                          aria-label={`${item.label} submenu`}
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors",
                            isExpanded
                              ? "border-forest bg-forest text-ivory"
                              : "border-forest/15 bg-sand/70 text-forest hover:border-forest/35"
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              isExpanded && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          prefetch={false}
                          onClick={() => handleNavClick(item.href, true)}
                          aria-hidden="true"
                          tabIndex={-1}
                          className="flex h-11 w-11 shrink-0 items-center justify-center text-gold-deep"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>

                    {item.children && isExpanded && (
                      <ul
                        id={submenuId}
                        className="mb-3 space-y-1 rounded-xl border border-forest/10 bg-sand/60 p-2"
                      >
                        {item.children.map((child) => {
                          const childActive =
                            pathname === child.href ||
                            pathname.startsWith(`${child.href}/`);
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                prefetch={false}
                                onClick={() => handleNavClick(child.href, true)}
                                aria-current={childActive ? "page" : undefined}
                                className={cn(
                                  "flex min-h-10 items-center rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors",
                                  childActive
                                    ? "bg-ivory text-forest"
                                    : "text-forest/80 hover:bg-ivory hover:text-forest"
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-8 space-y-3">
              <ButtonLink
                href="/appointments"
                prefetch={false}
                onClick={() => handleNavClick("/appointments", true)}
                className="w-full"
                size="lg"
              >
                Request an appointment
              </ButtonLink>
              <a
                href={site.phoneHref}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-forest/20 px-5 text-sm font-bold uppercase tracking-[0.11em] text-forest"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>

            <div className="mt-auto pt-10 text-xs leading-relaxed text-muted">
              <p>{site.address.street}</p>
              <p>{site.address.locality}</p>
              <p className="mt-2">
                <a href={site.emailHref} className="underline">
                  {site.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
