import { ArrowLeft, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/70 to-white" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 mask-fade-b" />
      <div className="container-narrow text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm ring-1 ring-ink-100">
          <Compass className="size-7" aria-hidden />
        </span>
        <p className="mt-6 font-mono text-xs font-semibold tracking-[0.2em] text-brand-600">
          ERROR 404
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">
          This page wandered off the menu.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-500">
          The link may be old or mistyped. Head back home, or jump straight to
          the pages people usually need.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            <ArrowLeft className="size-4" aria-hidden />
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-ink-400">
          {[
            ["Services", "/services"],
            ["Restaurant system", "/restaurant-system"],
            ["Demo", "/demo"],
            ["Pricing", "/pricing"],
            ["Work", "/work"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="hover:text-brand-700">
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
