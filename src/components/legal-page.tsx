import type { ReactNode } from "react";

export type LegalSection = { heading: string; body: ReactNode };

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-brand-50/70 to-white">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-fade-b" />
        <div className="container-narrow relative py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-[11px] text-ink-400">Last updated {updated}</p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-500">
            {intro}
          </p>
        </div>
      </section>

      <article className="container-narrow py-14 sm:py-16">
        <div className="space-y-9">
          {sections.map((section, index) => (
            <section key={section.heading}>
              <h2 className="text-base font-semibold text-ink-900">
                {index + 1}. {section.heading}
              </h2>
              <div className="mt-2.5 space-y-3 text-[13.5px] leading-relaxed text-ink-600 [&_a]:font-medium [&_a]:text-brand-700 [&_a]:hover:underline [&_li]:ml-4 [&_li]:list-disc">
                {section.body}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 rounded-xl border border-ink-200 bg-ink-50/60 p-4 text-[11px] leading-relaxed text-ink-400">
          This document is a plain-language starting point, not legal advice.
          Have a lawyer review it before relying on it for your business.
        </p>
      </article>
    </>
  );
}
