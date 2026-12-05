import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/social-icons";
import { locationLabel, siteConfig } from "@/lib/site";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Our work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Demo", href: "/demo" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Business websites", href: "/services" },
  { label: "Restaurant system", href: "/restaurant-system" },
  { label: "Local SEO", href: "/services" },
  { label: "Care & support", href: "/services" },
];

const socialIcons = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedinIcon,
  Facebook: FacebookIcon,
} as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />

      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" showTagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-300">
              We build the website that brings customers in and the software
              that keeps your cafe, clinic or shop running smoothly.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {siteConfig.social.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons];
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-ink-300 transition-colors hover:border-brand-400/50 hover:text-white"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                );
              })}
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-ink-300">
              <ShieldCheck className="size-4 text-mint-500" aria-hidden />
              GST registered · Invoices for every project
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-ink-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-ink-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <div>
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="font-medium text-white transition-colors hover:text-brand-300"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-ink-300">
                    Calls &amp; WhatsApp
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink-300 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <span className="text-ink-300">
                  {locationLabel} · Serving businesses across India
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <span className="text-ink-300">{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <span>Made in Nagpur, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
