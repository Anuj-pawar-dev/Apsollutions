import {
  BarChart3,
  Bell,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  QrCode,
  Search,
  UtensilsCrossed,
} from "lucide-react";

const nav = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Orders", icon: ClipboardList },
  { label: "Menu", icon: UtensilsCrossed },
  { label: "Tables", icon: QrCode },
  { label: "Reports", icon: BarChart3 },
];

const bars = [46, 62, 38, 74, 58, 88, 69, 96];

const liveOrders = [
  { id: "#1042", table: "Table 4", item: "2 × Cappuccino, 1 × Croissant", status: "Preparing", tone: "amber" },
  { id: "#1041", table: "Table 9", item: "1 × Pasta Alfredo, 1 × Lemonade", status: "Served", tone: "blue" },
  { id: "#1040", table: "Takeaway", item: "3 × Cold Brew", status: "Paid", tone: "green" },
];

const toneClasses: Record<string, string> = {
  amber: "bg-amber-50 text-amber-700 ring-amber-200",
  blue: "bg-brand-50 text-brand-700 ring-brand-200",
  green: "bg-mint-50 text-emerald-700 ring-emerald-200",
};

export function DashboardPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative">
      {/* glow */}
      <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-brand-200/40 via-sky-100/30 to-transparent blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-[0_2px_4px_rgba(15,23,42,0.04),0_40px_80px_-30px_rgba(15,23,42,0.35)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-ink-100 bg-ink-50/80 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rose-300" />
            <span className="size-2.5 rounded-full bg-amber-300" />
            <span className="size-2.5 rounded-full bg-emerald-300" />
          </div>
          <div className="mx-auto hidden w-64 items-center gap-2 rounded-md border border-ink-200 bg-white px-2.5 py-1 text-[10px] text-ink-400 sm:flex">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            app.apsollutions.com/cafe-aroma
          </div>
          <span className="ml-auto rounded-md bg-white px-2 py-1 text-[10px] font-medium text-ink-400 ring-1 ring-ink-200 sm:ml-0">
            Demo
          </span>
        </div>

        <div className="flex bg-ink-50/60">
          {/* Sidebar */}
          {!compact ? (
            <aside className="hidden w-40 shrink-0 border-r border-ink-100 bg-white/70 p-3 md:block">
              <div className="mb-5 flex items-center gap-2 rounded-lg bg-brand-600 px-2.5 py-2 text-white">
                <UtensilsCrossed className="size-3.5" aria-hidden />
                <span className="truncate text-[11px] font-semibold">Cafe Aroma</span>
              </div>
              <div className="space-y-1">
                {nav.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] font-medium ${
                      item.active
                        ? "bg-brand-50 text-brand-700"
                        : "text-ink-400"
                    }`}
                  >
                    <item.icon className="size-3.5" aria-hidden />
                    {item.label}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-lg border border-ink-100 bg-ink-50 p-2.5">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-ink-600">
                  Plan
                </p>
                <p className="mt-1 text-[10px] font-medium text-ink-700">
                  Growth · 1 outlet
                </p>
                <div className="mt-2 h-1 rounded-full bg-ink-200">
                  <div className="h-1 w-3/4 rounded-full bg-brand-500" />
                </div>
              </div>
            </aside>
          ) : null}

          {/* Main panel */}
          <div className="min-w-0 flex-1 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] text-ink-400">Tuesday, 5 December</p>
                <p className="text-sm font-semibold text-ink-900">
                  Good evening, Rohan
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="hidden size-6 items-center justify-center rounded-md border border-ink-200 bg-white text-ink-400 sm:flex">
                  <Search className="size-3" aria-hidden />
                </span>
                <span className="flex size-6 items-center justify-center rounded-md border border-ink-200 bg-white text-ink-400">
                  <Bell className="size-3" aria-hidden />
                </span>
                <span className="flex size-6 items-center justify-center rounded-full bg-ink-900 text-[9px] font-semibold text-white">
                  RD
                </span>
              </div>
            </div>

            {/* KPIs */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { label: "Today's sales", value: "₹18,240", delta: "+12.4%", up: true },
                { label: "Orders", value: "86", delta: "+8", up: true },
                { label: "Tables", value: "9/12", delta: "75%", up: false },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-ink-100 bg-white p-2.5"
                >
                  <p className="truncate text-[9px] text-ink-400">{kpi.label}</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-ink-900 sm:text-sm">
                    {kpi.value}
                  </p>
                  <p
                    className={`text-[9px] font-medium ${
                      kpi.up ? "text-emerald-600" : "text-ink-400"
                    }`}
                  >
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-5">
              {/* Chart */}
              <div className="rounded-lg border border-ink-100 bg-white p-3 sm:col-span-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold text-ink-700">
                    Sales by hour
                  </p>
                  <span className="rounded bg-ink-50 px-1.5 py-0.5 text-[9px] text-ink-600">
                    Today
                  </span>
                </div>
                <div className="mt-3 flex h-24 items-end gap-1.5 sm:gap-2">
                  {bars.map((height, index) => (
                    <div
                      key={index}
                      className={`flex-1 rounded-t-[3px] ${
                        index === bars.length - 1
                          ? "bg-brand-600"
                          : "bg-brand-200"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[8px] text-ink-400">
                  <span>10a</span>
                  <span>12p</span>
                  <span>2p</span>
                  <span>4p</span>
                  <span>6p</span>
                  <span>8p</span>
                </div>
              </div>

              {/* Best seller */}
              <div className="rounded-lg border border-ink-100 bg-white p-3 sm:col-span-2">
                <p className="text-[10px] font-semibold text-ink-700">
                  Best sellers
                </p>
                <div className="mt-2 space-y-2">
                  {[
                    { name: "Cappuccino", count: 34, pct: 88 },
                    { name: "Pasta Alfredo", count: 21, pct: 58 },
                    { name: "Cold Brew", count: 17, pct: 44 },
                  ].map((item) => (
                    <div key={item.name}>
                      <div className="flex justify-between text-[9px]">
                        <span className="text-ink-600">{item.name}</span>
                        <span className="text-ink-400">{item.count}</span>
                      </div>
                      <div className="mt-1 h-1 rounded-full bg-ink-100">
                        <div
                          className="h-1 rounded-full bg-brand-500"
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 rounded-md bg-mint-50 px-2 py-1.5 text-[9px] text-emerald-700">
                  18 orders from QR menu today
                </div>
              </div>
            </div>

            {/* Live orders */}
            <div className="mt-2.5 rounded-lg border border-ink-100 bg-white">
              <div className="flex items-center justify-between border-b border-ink-50 px-3 py-2">
                <p className="text-[10px] font-semibold text-ink-700">
                  Live orders
                </p>
                <span className="inline-flex items-center gap-1 text-[9px] font-medium text-brand-600">
                  View all <ChevronRight className="size-2.5" aria-hidden />
                </span>
              </div>
              <div className="divide-y divide-ink-50">
                {liveOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center gap-2 px-3 py-2"
                  >
                    <span className="w-8 shrink-0 text-[9px] font-semibold text-ink-400">
                      {order.id}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-medium text-ink-800">
                        {order.item}
                      </p>
                      <p className="text-[9px] text-ink-400">{order.table}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-semibold ring-1 ${
                        toneClasses[order.tone]
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute -right-3 top-24 hidden animate-float rounded-xl border border-ink-100 bg-white px-3 py-2 shadow-lg shadow-ink-900/10 sm:block lg:-right-6">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-mint-50 text-emerald-600">
            <QrCode className="size-3.5" aria-hidden />
          </span>
          <div>
            <p className="text-[10px] font-semibold text-ink-900">
              New QR order
            </p>
            <p className="text-[9px] text-ink-400">Table 4 · just now</p>
          </div>
        </div>
      </div>

      <div className="absolute -left-3 bottom-16 hidden animate-float-slow rounded-xl border border-ink-100 bg-white px-3 py-2 shadow-lg shadow-ink-900/10 sm:block lg:-left-8">
        <p className="text-[9px] text-ink-400">Payment received</p>
        <p className="text-sm font-semibold text-ink-900">
          ₹640 <span className="text-[9px] font-medium text-emerald-600">UPI</span>
        </p>
      </div>
    </div>
  );
}
