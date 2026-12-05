import {
  ArrowRight,
  BatteryFull,
  Check,
  LayoutDashboard,
  Minus,
  Plus,
  QrCode,
  Signal,
  Wifi,
} from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { dashboardHighlights } from "@/lib/system-highlights";

const menuItems = [
  { name: "Cappuccino", price: "₹180", tag: "Coffee" },
  { name: "Avocado Toast", price: "₹260", tag: "Breakfast" },
  { name: "Cold Brew", price: "₹220", tag: "Coffee" },
];

export function SystemSection() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-ink-300 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" />
      <div className="pointer-events-none absolute top-0 left-1/3 size-[32rem] rounded-full bg-brand-700/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 size-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Badge tone="dark">
              <LayoutDashboard className="size-3.5" aria-hidden />
              Cafe &amp; restaurant system
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              The whole floor, from one screen.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-300 sm:text-base">
              Menus, QR ordering, tables, kitchen tickets, bills and reports —
              built for how an Indian cafe actually runs. Your staff learns it
              in a day, and it keeps working when the Wi-Fi doesn&apos;t.
            </p>

            <ul className="mt-8 space-y-4">
              {dashboardHighlights.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-brand-300">
                    <item.icon className="size-4.5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-ink-300">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/restaurant-system" size="lg">
                Explore the system
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/demo" size="lg" variant="outline">
                Open the live demo
              </ButtonLink>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-ink-300">
              <Check className="size-3.5 text-mint-500" strokeWidth={3} aria-hidden />
              14-day free trial · No card required · Free setup for annual plans
            </p>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative mx-auto flex max-w-md items-center justify-center py-6">
              {/* Kitchen ticket */}
              <div className="absolute top-0 -left-2 z-10 hidden w-48 rotate-[-5deg] rounded-xl border border-white/10 bg-white p-3.5 shadow-2xl sm:block lg:-left-6">
                <div className="flex items-center justify-between border-b border-dashed border-ink-200 pb-2">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-ink-500">
                    Kitchen ticket
                  </p>
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-bold text-amber-700">
                    #1042
                  </span>
                </div>
                <div className="mt-2 space-y-1.5 font-mono text-[10px] text-ink-700">
                  <p className="flex justify-between">
                    <span>2 × Cappuccino</span> <span>₹360</span>
                  </p>
                  <p className="flex justify-between">
                    <span>1 × Avocado Toast</span> <span>₹260</span>
                  </p>
                  <p className="flex justify-between">
                    <span>1 × Cold Brew</span> <span>₹220</span>
                  </p>
                </div>
                <div className="mt-2 flex justify-between border-t border-dashed border-ink-200 pt-2 text-[10px] font-bold text-ink-900">
                  <span>TABLE 4</span> <span>₹840</span>
                </div>
                <p className="mt-2 text-[8px] text-ink-500">
                  Printed to kitchen · 7:41 pm
                </p>
              </div>

              {/* Phone */}
              <div className="relative z-20 ml-auto w-[248px] overflow-hidden rounded-[2.1rem] border-[7px] border-ink-800 bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] lg:mr-6">
                <div className="flex items-center justify-between bg-ink-950 px-4 pt-2 pb-1.5 text-[9px] text-white">
                  <span className="font-medium">7:42 pm</span>
                  <div className="flex items-center gap-1 text-white/80">
                    <Signal className="size-2.5" aria-hidden />
                    <Wifi className="size-2.5" aria-hidden />
                    <BatteryFull className="size-3" aria-hidden />
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-brand-600">
                        Cafe Aroma
                      </p>
                      <p className="text-sm font-semibold text-ink-900">
                        Table 4
                      </p>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-mint-50 px-2 py-1 text-[8px] font-semibold text-emerald-700">
                      <QrCode className="size-2.5" aria-hidden />
                      Scan &amp; order
                    </span>
                  </div>

                  <div className="mt-3 flex gap-1.5 overflow-hidden">
                    {["All", "Coffee", "Breakfast"].map((chip, index) => (
                      <span
                        key={chip}
                        className={`rounded-full px-2.5 py-1 text-[9px] font-medium ${
                          index === 0
                            ? "bg-ink-900 text-white"
                            : "bg-ink-100 text-ink-700"
                        }`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 space-y-2">
                    {menuItems.map((item, index) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 rounded-lg border border-ink-100 p-2"
                      >
                        <div className="flex size-9 items-center justify-center rounded-md bg-gradient-to-br from-amber-100 to-orange-100 text-[13px]">
                          {["☕", "🥑", "🧊"][index]}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold text-ink-900">
                            {item.name}
                          </p>
                          <p className="text-[9px] text-ink-900/70 font-medium">
                            {item.price}
                          </p>
                        </div>
                        <span className="flex size-5 items-center justify-center rounded-md bg-brand-600 text-white">
                          {index === 1 ? (
                            <Minus className="size-2.5" aria-hidden />
                          ) : (
                            <Plus className="size-2.5" aria-hidden />
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between rounded-lg bg-ink-900 px-3 py-2 text-white">
                    <span className="text-[9px] font-medium">
                      View order · 2 items
                    </span>
                    <span className="text-[10px] font-semibold">₹520</span>
                  </div>
                </div>
              </div>

              {/* Table status card */}
              <div className="absolute -bottom-2 left-0 z-30 w-40 rounded-xl border border-white/10 bg-ink-900/95 p-3 shadow-2xl backdrop-blur lg:-left-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  <p className="text-[10px] font-semibold text-white">
                    Table 6 is free
                  </p>
                </div>
                <p className="mt-1 text-[9px] text-ink-300">
                  Bill printed · cleaned 2 min ago
                </p>
                <div className="mt-2 flex gap-1">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-1 flex-1 rounded-full ${
                        index < 5 ? "bg-brand-400" : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
