"use client";

import { useState } from "react";
import {
  CheckCircle2,
  LayoutDashboard,
  MapPin,
  Menu as MenuIcon,
  ReceiptText,
  RotateCcw,
  Table2,
  UtensilsCrossed,
} from "lucide-react";
import { DemoProvider, useDemo } from "./demo-context";
import { OverviewTab } from "./overview";
import { OrdersTab } from "./orders";
import { MenuTab } from "./menu-tab";
import { TablesTab } from "./tables-tab";
import { demoRestaurant } from "@/lib/content";

type TabKey = "overview" | "orders" | "menu" | "tables";

const tabs: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "orders", label: "Orders", icon: ReceiptText },
  { key: "menu", label: "Menu", icon: UtensilsCrossed },
  { key: "tables", label: "Tables", icon: Table2 },
];

function DemoShell() {
  const [tab, setTab] = useState<TabKey>("overview");
  const { toast, metrics, resetDemo } = useDemo();

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-100 shadow-[0_2px_4px_rgba(15,23,42,0.04),0_36px_80px_-40px_rgba(15,23,42,0.45)]">
      {/* App header */}
      <div className="flex items-center justify-between gap-3 border-b border-ink-200 bg-white px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
            <UtensilsCrossed className="size-4.5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-ink-900">
              {demoRestaurant.name}
            </p>
            <p className="flex items-center gap-1 truncate text-[10px] text-ink-400">
              <MapPin className="size-2.5" aria-hidden />
              {demoRestaurant.location}
              <span className="mx-0.5 size-0.5 rounded-full bg-ink-300" />
              Growth plan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200 sm:inline-flex">
            <span className="size-1.5 rounded-full bg-amber-500" />
            Demo · sample data
          </span>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-[10.5px] font-medium text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-800"
          >
            <RotateCcw className="size-3" aria-hidden />
            <span className="hidden sm:inline">Reset demo</span>
          </button>
          <span className="flex size-8 items-center justify-center rounded-full bg-ink-900 text-[10px] font-semibold text-white">
            RD
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-ink-200 bg-white px-2 sm:px-4">
        <div
          role="tablist"
          aria-label="Demo sections"
          className="no-scrollbar flex gap-1 overflow-x-auto"
        >
          {tabs.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                id={`demo-tab-${item.key}`}
                aria-selected={active}
                aria-controls={`demo-panel-${item.key}`}
                onClick={() => setTab(item.key)}
                className={`relative flex shrink-0 items-center gap-1.5 px-3 py-2.5 text-[11.5px] font-medium transition-colors ${
                  active ? "text-brand-700" : "text-ink-500 hover:text-ink-800"
                }`}
              >
                <item.icon className="size-3.5" aria-hidden />
                {item.label}
                {item.key === "orders" && metrics.activeOrders > 0 ? (
                  <span className="rounded-full bg-brand-600 px-1.5 py-px text-[8.5px] font-bold text-white">
                    {metrics.activeOrders}
                  </span>
                ) : null}
                {active ? (
                  <span className="absolute inset-x-1 -bottom-px h-0.5 rounded-full bg-brand-600" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="relative min-h-[520px] bg-ink-50/80 p-3 sm:p-4 lg:p-5">
        <div
          role="tabpanel"
          id={`demo-panel-${tab}`}
          aria-labelledby={`demo-tab-${tab}`}
          className="animate-fade-in"
        >
          {tab === "overview" ? (
            <OverviewTab onNewOrder={() => setTab("orders")} />
          ) : null}
          {tab === "orders" ? <OrdersTab /> : null}
          {tab === "menu" ? <MenuTab /> : null}
          {tab === "tables" ? <TablesTab /> : null}
        </div>

        {toast ? (
          <div
            key={toast.id}
            role="status"
            className="animate-pop absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink-900 px-4 py-2.5 text-[11px] font-medium text-white shadow-xl"
          >
            <CheckCircle2 className="size-3.5 text-emerald-400" aria-hidden />
            {toast.message}
          </div>
        ) : null}
      </div>

      {/* Demo footer */}
      <div className="flex flex-col gap-2 border-t border-ink-200 bg-white px-4 py-2.5 text-[10px] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-1.5">
          <MenuIcon className="size-3" aria-hidden />
          Nothing is saved — refreshing restores the sample data.
        </span>
        <a
          href="/contact"
          className="font-semibold text-brand-700 hover:underline"
        >
          Want this with your own menu? Start a free trial →
        </a>
      </div>
    </div>
  );
}

export function RestaurantDemo() {
  return (
    <DemoProvider>
      <DemoShell />
    </DemoProvider>
  );
}
