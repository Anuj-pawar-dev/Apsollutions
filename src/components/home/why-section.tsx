import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { differentiators, trustBadges } from "@/lib/content";

export function WhySection() {
  return (
    <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Why Apsollutions"
              align="left"
              title="A small team that answers the phone."
              description="Big agencies send you an account manager and a monthly invoice. We send the person who actually built your site."
            />
            <ul className="flex flex-wrap gap-2 md:justify-end">
              {trustBadges.map((badge) => (
                <li
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11px] font-medium text-ink-600"
                >
                  <badge.icon className="size-3.5 text-brand-600" aria-hidden />
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="group h-full rounded-2xl border border-ink-200 bg-white p-6 transition-all duration-300 hover:border-brand-200 hover:shadow-[0_18px_40px_-24px_rgba(37,99,235,0.35)]">
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
