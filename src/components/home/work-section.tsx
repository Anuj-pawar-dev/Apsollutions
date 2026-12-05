import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { caseStudies } from "@/lib/content";

export function WorkSection() {
  return (
    <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24" id="work">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Recent work"
              align="left"
              title="Real businesses. Numbers that moved."
              description="A few recent projects. Every one started with a problem the owner could describe in a sentence."
            />
            <ButtonLink href="/work" variant="secondary" size="md" withArrow>
              See all work
            </ButtonLink>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.name} delay={index * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(15,23,42,0.35)]">
                {/* CSS-only preview */}
                <div
                  className={`relative h-44 overflow-hidden bg-gradient-to-br ${study.accent} p-4`}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:14px_14px]" />
                  <div className="relative overflow-hidden rounded-lg bg-white/95 shadow-lg backdrop-blur">
                    <div className="flex items-center gap-1.5 border-b border-ink-100 px-2.5 py-1.5">
                      <span className="size-1.5 rounded-full bg-rose-300" />
                      <span className="size-1.5 rounded-full bg-amber-300" />
                      <span className="size-1.5 rounded-full bg-emerald-300" />
                      <span className="ml-1 text-[8px] text-ink-400">
                        {study.name.toLowerCase().replace(/\s+/g, "")}.in
                      </span>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="size-5 rounded bg-ink-900" />
                        <span className="h-1.5 w-16 rounded-full bg-ink-200" />
                        <span className="ml-auto h-4 w-12 rounded bg-brand-600" />
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        <div className="col-span-2 space-y-1.5">
                          <div className="h-2 w-full rounded-full bg-ink-200" />
                          <div className="h-2 w-4/5 rounded-full bg-ink-100" />
                          <div className="mt-2 h-11 rounded bg-gradient-to-br from-ink-100 to-ink-50" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-9 rounded bg-ink-50" />
                          <div className="h-4 rounded bg-brand-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-ink-900">
                        {study.name}
                      </h3>
                      <p className="text-[11px] text-ink-400">
                        {study.category} · {study.location}
                      </p>
                    </div>
                    <Link
                      href="/work"
                      aria-label={`Read the ${study.name} case study`}
                      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white"
                    >
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
                    {study.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-ink-100 pt-4">
                    {study.results.map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-2 text-[12.5px] font-medium text-ink-700"
                      >
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                          strokeWidth={3}
                          aria-hidden
                        />
                        {result}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-ink-50 px-2 py-1 text-[10px] font-medium text-ink-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
