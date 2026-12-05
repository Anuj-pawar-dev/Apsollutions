import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { processSteps } from "@/lib/content";

export function ProcessSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From first call to launch day."
            description="No discovery workshops that last three weeks. A simple, predictable path with fixed dates and no surprise invoices."
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute top-5 right-0 left-0 hidden h-px bg-gradient-to-r from-ink-100 via-brand-200 to-ink-100 lg:block" />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 90} as="li" className="relative">
                <div className="relative flex h-full flex-col">
                  <div className="relative z-10 mb-5 flex size-10 items-center justify-center rounded-full border-2 border-white bg-brand-600 text-white shadow-md shadow-brand-900/20">
                    <step.icon className="size-4.5" aria-hidden />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-semibold text-brand-600">
                      {step.step}
                    </span>
                    <span className="rounded-full bg-ink-50 px-2 py-0.5 text-[10px] font-medium text-ink-500">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-500">
                    {step.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-ink-100 pt-3">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-1.5 text-[11.5px] leading-snug text-ink-500"
                      >
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
