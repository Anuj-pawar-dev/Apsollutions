import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { testimonials } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Client stories"
              align="left"
              title="Owners who stopped worrying about it."
              description="We work with people who run the business themselves. Here's what they say when the site is live and the bills are printed."
            />
            <div className="flex items-center gap-4 rounded-2xl border border-ink-200 bg-white px-5 py-4">
              <span className="text-4xl font-semibold tracking-tight text-ink-900">
                4.9
              </span>
              <div>
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-1 text-xs text-ink-500">
                  Average rating from 40+ clients
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 70}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-6 transition-colors hover:border-brand-200 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="size-3.5 fill-current"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <Quote className="size-6 text-brand-100" aria-hidden />
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-600 bg-gradient-to-br from-brand-600 to-brand-800 text-xs font-semibold text-white">
                    {item.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-ink-400">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
