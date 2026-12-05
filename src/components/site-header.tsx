"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui";
import { navLinks, siteConfig } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-ink-950 text-ink-400 md:block">
        <div className="container-x flex h-9 items-center justify-between text-[11.5px]">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-brand-400" aria-hidden />
              {siteConfig.location.city}, {siteConfig.location.state}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-brand-400" aria-hidden />
              {siteConfig.hours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-brand-400" aria-hidden />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="size-3.5 text-brand-400" aria-hidden />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-white/85 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled
            ? "border-ink-200/80 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.25)]"
            : "border-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, link.href)
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-700 transition-colors hover:text-brand-700"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Phone className="size-3.5" aria-hidden />
              </span>
              {siteConfig.phoneDisplay}
            </a>
            <ButtonLink href="/contact" size="md" withArrow>
              Book a free call
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-xl border border-ink-200 text-ink-800 transition-colors hover:bg-ink-50 lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden ${open ? "block" : "hidden"}`}
        >
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-100 bg-white">
            <nav aria-label="Mobile" className="container-x py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium transition-colors ${
                    isActive(pathname, link.href)
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  {link.label}
                  <span className="text-ink-400">›</span>
                </Link>
              ))}
              <div className="mt-3 grid gap-2 border-t border-ink-100 pt-4 pb-5">
                <ButtonLink
                  href="/contact"
                  size="lg"
                  withArrow
                  onClick={() => setOpen(false)}
                >
                  Book a free call
                </ButtonLink>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-3 py-3 text-sm font-medium text-ink-800"
                  >
                    <Phone className="size-4 text-brand-600" aria-hidden />
                    Call us
                  </a>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-3 py-3 text-sm font-medium text-ink-800"
                  >
                    <Mail className="size-4 text-brand-600" aria-hidden />
                    WhatsApp
                  </a>
                </div>
                <p className="pt-1 text-center text-xs text-ink-400">
                  {siteConfig.email} · {siteConfig.hours}
                </p>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
