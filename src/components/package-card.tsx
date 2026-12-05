import { Check, Sparkles } from "lucide-react";
import type { Package } from "@/lib/content";
import { ButtonLink } from "@/components/ui";

export function PackageCard({
  pkg,
  ctaHref = "/contact",
}: {
  pkg: Package;
  ctaHref?: string;
}) {
  const popular = Boolean(pkg.popular);

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-6 sm:p-7 ${
        popular
          ? "border-ink-900 bg-ink-950 text-ink-300 shadow-[0_30px_60px_-25px_rgba(15,23,42,0.5)]"
          : "border-ink-200 bg-white"
      }`}
    >
      {popular ? (
        <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
          <Sparkles className="size-3" aria-hidden />
          Most popular
        </span>
      ) : null}

      <h3
        className={`text-base font-semibold ${popular ? "text-white" : "text-ink-900"}`}
      >
        {pkg.name}
      </h3>
      <p
        className={`mt-1.5 min-h-10 text-sm leading-relaxed ${
          popular ? "text-ink-300" : "text-ink-500"
        }`}
      >
        {pkg.description}
      </p>

      <div className="mt-5 flex items-baseline gap-1">
        <span
          className={`text-3xl font-semibold tracking-tight ${
            popular ? "text-white" : "text-ink-900"
          }`}
        >
          {pkg.price}
        </span>
        {pkg.period ? (
          <span
            className={`text-sm ${popular ? "text-ink-300" : "text-ink-400"}`}
          >
            {pkg.period}
          </span>
        ) : null}
      </div>

      <div
        className={`my-5 h-px w-full ${popular ? "bg-white/10" : "bg-ink-100"}`}
      />

      <ul className="flex-1 space-y-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={`mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full ${
                popular
                  ? "bg-brand-500/20 text-brand-300"
                  : "bg-brand-50 text-brand-600"
              }`}
            >
              <Check className="size-2.5" strokeWidth={3} aria-hidden />
            </span>
            <span
              className={`text-[13px] leading-relaxed ${
                popular ? "text-ink-300" : "text-ink-600"
              }`}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <ButtonLink
          href={ctaHref}
          variant={popular ? "primary" : "secondary"}
          size="md"
          className="w-full"
        >
          {pkg.cta}
        </ButtonLink>
        {pkg.note ? (
          <p
            className={`mt-3 text-center text-[11px] ${
              popular ? "text-ink-300" : "text-ink-400"
            }`}
          >
            {pkg.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
