import type { ReactNode } from "react";
import { Badge } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  children,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-50 mask-fade-b" />
      <div className="pointer-events-none absolute -top-28 right-0 -z-10 size-96 rounded-full bg-brand-200/30 blur-3xl" />

      <div
        className={`container-x py-14 sm:py-18 lg:py-20 ${
          align === "center" ? "text-center" : ""
        }`}
      >
        <div className={align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl"}>
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink-900 sm:text-5xl">
            {title}
          </h1>
          <div className="mt-5 text-base leading-relaxed text-ink-500 sm:text-[17px]">
            {description}
          </div>
          {actions ? (
            <div
              className={`mt-7 flex flex-col gap-3 sm:flex-row ${
                align === "center" ? "sm:justify-center" : ""
              }`}
            >
              {actions}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
