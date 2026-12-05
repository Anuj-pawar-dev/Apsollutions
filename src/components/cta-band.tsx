import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { siteConfig, whatsappHref } from "@/lib/site";

export function CtaBand({
  title = "Ready for a website that pulls its weight?",
  description = "Tell us about your business in a 30-minute call. You'll leave with a clear plan, a fixed price and an honest opinion — whether or not you work with us.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="container-x pb-20 sm:pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-brand-700 bg-gradient-to-br from-brand-700 via-brand-700 to-brand-900 px-6 py-12 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" />
        <div className="pointer-events-none absolute -top-24 -right-20 size-72 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-brand-400/20 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
              Let&apos;s talk
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-100/90 sm:text-base">
              {description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-brand-100">
              {["Free 30-minute call", "Fixed price in 48 hours", "No lock-in"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="size-3.5 text-cyan-300" strokeWidth={3} aria-hidden />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink
              href="/contact"
              size="lg"
              className="w-full bg-white text-ink-900 shadow-lg shadow-brand-950/20 hover:bg-brand-50"
            >
              Book a free consultation
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="size-4" aria-hidden />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="size-4" aria-hidden />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
