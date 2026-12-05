import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { services } from "@/lib/content";

export function ServicesSection() {
  return (
    <section className="bg-white py-20 sm:py-24" id="services">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Two core services. One accountable team."
            description="We keep the menu short and do each thing properly — the website that represents you, and the software that runs your day."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 80}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.35)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-sm shadow-brand-900/20">
                    <service.icon className="size-6" aria-hidden />
                  </span>
                  <span className="rounded-full bg-ink-50 px-3 py-1 text-[11px] font-semibold text-ink-500">
                    From {service.startingAt}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-ink-900">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-brand-700">
                  {service.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {service.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[13px] leading-snug text-ink-600"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
                >
                  {service.cta}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
