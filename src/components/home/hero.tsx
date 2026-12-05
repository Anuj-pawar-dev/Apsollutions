import { ArrowRight, Check, Clock3, PlayCircle, Star } from "lucide-react";
import { ButtonLink, Badge } from "@/components/ui";
import { DashboardPreview } from "@/components/home/dashboard-preview";
import { stats } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const assurances = [
  "Fixed-price projects",
  "Launch in 7–14 days",
  "Support from Nagpur",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/70 via-white to-white" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 -z-10 size-[34rem] rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-32 -z-10 size-96 rounded-full bg-cyan-100/40 blur-3xl" />

      <div className="container-x pt-12 pb-14 sm:pt-16 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
          <div className="max-w-2xl">
            <Badge className="animate-fade-in">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand-600" />
              </span>
              Websites + software for local businesses
            </Badge>

            <h1 className="mt-5 text-[2.55rem] leading-[1.05] font-semibold tracking-[-0.03em] text-ink-900 sm:text-6xl lg:text-[4.1rem]">
              A website that{" "}
              <span className="gradient-text">brings customers in.</span>{" "}
              Software that keeps them coming back.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
              Apsollutions builds fast, mobile-first websites for local
              businesses — and a complete cafe &amp; restaurant system for
              menus, tables, orders and bills. One team, fixed prices, support
              that actually answers.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/contact" size="lg" withArrow>
                Book a free consultation
              </ButtonLink>
              <ButtonLink href="/demo" size="lg" variant="secondary">
                <PlayCircle className="size-5 text-brand-600" aria-hidden />
                Try the live demo
              </ButtonLink>
            </div>

            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-500">
              {assurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check
                    className="size-3.5 text-emerald-600"
                    strokeWidth={2.6}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-ink-100 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["RD", "AK", "IS", "SP"].map((initials, index) => (
                    <span
                      key={initials}
                      className={`flex size-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white ${
                        ["bg-brand-600", "bg-ink-800", "bg-[#047857]", "bg-[#92400e]"][index]
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="size-3.5 fill-current"
                        aria-hidden
                      />
                    ))}
                    <span className="ml-1 text-xs font-semibold text-ink-800">
                      4.9/5
                    </span>
                  </div>
                  <p className="text-xs text-ink-400">
                    From 40+ local businesses
                  </p>
                </div>
              </div>

              <div className="hidden h-8 w-px bg-ink-100 sm:block" />

              <div className="flex items-center gap-2 text-xs text-ink-500">
                <Clock3 className="size-4 text-brand-600" aria-hidden />
                We reply {siteConfig.responseTime}
              </div>
            </div>
          </div>

          <div className="relative lg:pl-2">
            <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
              <DashboardPreview />
            </div>
            <p className="mt-3 text-center text-xs text-ink-400">
              A live look at the restaurant system —{" "}
              <a
                href="/demo"
                className="inline-flex items-center gap-0.5 font-medium text-brand-700 hover:underline"
              >
                open the interactive demo
                <ArrowRight className="size-3" aria-hidden />
              </a>
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-ink-100 pt-8 sm:mt-16 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="px-2 md:border-l md:border-ink-100 md:px-4 md:first:border-l-0"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs text-ink-500 sm:text-sm">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
