import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { WorkPreview } from "@/components/work-preview";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our work — websites and restaurant systems",
  description:
    "Case studies from Apsollutions: cafes, clinics and local stores in Nagpur that got more calls, bookings and repeat orders.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Numbers we can stand behind."
        description="We don't publish pretty screenshots and call it a portfolio. Each project below started with a business problem and ended with a number that moved."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Start your project
            </ButtonLink>
            <ButtonLink href="/pricing" size="lg" variant="secondary">
              See pricing
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-x space-y-16">
          {caseStudies.map((study, index) => (
            <Reveal key={study.name}>
              <article className="grid overflow-hidden rounded-3xl border border-ink-200 bg-white lg:grid-cols-2">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <WorkPreview variant={index} accent={study.accent} />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-600">
                    {study.category}
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
                    {study.name}
                  </h2>
                  <p className="mt-1 text-xs text-ink-400">{study.location}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-500">
                    {study.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {study.results.map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-2.5 text-sm text-ink-700"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check className="size-3" strokeWidth={3} aria-hidden />
                        </span>
                        {result}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-ink-50 px-2.5 py-1 text-[10px] font-medium text-ink-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ButtonLink
                    href="/contact"
                    variant="ghost"
                    size="sm"
                    className="mt-6 w-fit px-0"
                  >
                    Start a similar project
                    <ArrowRight className="size-4" aria-hidden />
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-100 bg-ink-50/60 py-16 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Also in the portfolio"
              title="A few more local businesses."
              description="Smaller projects, same approach: understand the business, fix the obvious problem, measure the result."
            />
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Urban Cuts",
                work: "Barber studio website + booking",
                result: "Bookings up 3× in the first two months",
              },
              {
                name: "Hotel Shreyas",
                work: "Restaurant system, 2 outlets",
                result: "Closing reports down from 45 to 10 minutes",
              },
              {
                name: "Bloom Fitness",
                work: "Website + trial-class funnel",
                result: "68 trial sign-ups in the first month",
              },
              {
                name: "Patil Electricals",
                work: "Catalogue site + WhatsApp enquiries",
                result: "₹4.2L of enquiries in one quarter",
              },
              {
                name: "Tandoor House",
                work: "QR menu + online ordering",
                result: "31% of orders now come through QR",
              },
              {
                name: "Nirmal Eye Care",
                work: "Website + local SEO",
                result: "Top 3 for “eye clinic in Aundh”",
              },
            ].map((item, index) => (
              <Reveal key={item.name} delay={index * 50}>
                <div className="h-full rounded-xl border border-ink-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-ink-900">{item.name}</p>
                    <span className="size-1.5 rounded-full bg-brand-400" />
                  </div>
                  <p className="mt-1 text-[11px] text-ink-400">{item.work}</p>
                  <p className="mt-3 border-t border-ink-100 pt-2.5 text-[12px] font-medium text-emerald-700">
                    {item.result}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] text-ink-400">
            Results shown with client permission. Some names shortened at their
            request.
          </p>
        </div>
      </section>

      <TestimonialsSection />

      <CtaBand
        title="Your business could be the next one here."
        description="Tell us the problem in one sentence. We'll tell you what it takes to fix it — and what it costs."
      />
    </>
  );
}
