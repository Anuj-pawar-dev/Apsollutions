"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CircleDollarSign,
  Clock,
  Plus,
  Receipt,
  ShoppingBag,
  Table2,
  UtensilsCrossed,
} from "lucide-react";
import { useDemo, statusActionLabel } from "./demo-context";
import { formatINR, orderTotal } from "./demo-data";
import { OrderStatusPill, Panel } from "./demo-ui";

const chart = [
  { label: "10a", height: 38 },
  { label: "11a", height: 52 },
  { label: "12p", height: 66 },
  { label: "1p", height: 74 },
  { label: "2p", height: 48 },
  { label: "3p", height: 42 },
  { label: "4p", height: 56 },
  { label: "5p", height: 62 },
  { label: "6p", height: 78 },
  { label: "7p", height: 92 },
  { label: "8p", height: 68 },
];

export function OverviewTab({ onNewOrder }: { onNewOrder: () => void }) {
  const {
    orders,
    menu,
    tables,
    reservations,
    metrics,
    advanceOrder,
    seatReservation,
  } = useDemo();

  const activeOrders = orders.filter((order) => order.status !== "paid");
  const topSellers = [...menu]
    .sort((a, b) => b.soldToday - a.soldToday)
    .slice(0, 5);
  const maxSold = topSellers[0]?.soldToday ?? 1;
  const upcoming = reservations
    .filter((reservation) => reservation.status !== "seated")
    .slice(0, 4);

  const kpis = [
    {
      label: "Sales today",
      value: formatINR(metrics.sales),
      sub: "+12.4% vs last Tuesday",
      positive: true,
      icon: CircleDollarSign,
    },
    {
      label: "Orders today",
      value: String(metrics.ordersToday),
      sub: `${metrics.activeOrders} active right now`,
      positive: true,
      icon: ShoppingBag,
    },
    {
      label: "Average bill",
      value: formatINR(metrics.avgOrder),
      sub: "+₹36 vs last week",
      positive: true,
      icon: Receipt,
    },
    {
      label: "Tables occupied",
      value: `${metrics.occupied}/${metrics.totalTables}`,
      sub: `${metrics.totalTables - metrics.occupied} available`,
      positive: false,
      icon: Table2,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-ink-200/80 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-medium text-ink-400">{kpi.label}</p>
              <span className="flex size-6 items-center justify-center rounded-md bg-ink-50 text-ink-400">
                <kpi.icon className="size-3.5" aria-hidden />
              </span>
            </div>
            <p className="mt-2 text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">
              {kpi.value}
            </p>
            <p
              className={`mt-0.5 text-[10px] font-medium ${
                kpi.positive ? "text-emerald-600" : "text-ink-400"
              }`}
            >
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        <Panel
          title="Sales by hour"
          className="lg:col-span-3"
          action={
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600">
              <ArrowUpRight className="size-3" aria-hidden />
              Peak at 7 pm
            </span>
          }
          bodyClassName="p-4"
        >
          <div className="flex h-40 items-end gap-1.5 sm:gap-2.5">
            {chart.map((bar, index) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-32 w-full items-end">
                  <div
                    className={`w-full rounded-t-[3px] transition-all ${
                      index === chart.length - 2
                        ? "bg-brand-600"
                        : "bg-brand-200/80 hover:bg-brand-300"
                    }`}
                    style={{ height: `${bar.height}%` }}
                  />
                </div>
                <span className="text-[8px] text-ink-400">{bar.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3 text-[10px] text-ink-400">
            <span>Highest hour · 7–8 pm</span>
            <span className="font-medium text-ink-700">₹3,840</span>
          </div>
        </Panel>

        <Panel
          title="Best sellers"
          className="lg:col-span-2"
          bodyClassName="p-4"
        >
          <div className="space-y-3">
            {topSellers.map((item) => (
              <div key={item.id}>
                <div className="flex items-baseline justify-between gap-2 text-[11px]">
                  <span className="truncate font-medium text-ink-700">
                    {item.name}
                  </span>
                  <span className="shrink-0 text-ink-400">
                    {item.soldToday} sold
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-ink-100">
                  <div
                    className="h-1.5 rounded-full bg-brand-500"
                    style={{ width: `${(item.soldToday / maxSold) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-mint-50 px-2.5 py-2 text-[10px] text-emerald-700">
            <span className="flex items-center gap-1.5">
              <UtensilsCrossed className="size-3" aria-hidden />
              18 QR orders today
            </span>
            <span className="font-semibold">₹4,120</span>
          </div>
        </Panel>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        <Panel
          className="lg:col-span-3"
          title={`Live orders (${activeOrders.length})`}
          action={
            <button
              type="button"
              onClick={onNewOrder}
              className="inline-flex items-center gap-1 rounded-md bg-brand-600 px-2 py-1 text-[10px] font-semibold text-white hover:bg-brand-700"
            >
              <Plus className="size-3" aria-hidden />
              New order
            </button>
          }
          bodyClassName="divide-y divide-ink-50"
        >
          {activeOrders.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs text-ink-400">
              All caught up — every order is paid.
            </p>
          ) : (
            activeOrders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-10 shrink-0 text-[10px] font-semibold text-ink-400">
                  #{order.number}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11.5px] font-medium text-ink-800">
                    {order.items
                      .map((item) => `${item.qty}× ${item.name}`)
                      .join(", ")}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[9.5px] text-ink-400">
                    {order.table}
                    <span className="size-0.5 rounded-full bg-ink-300" />
                    {order.placedAt}
                    <span className="size-0.5 rounded-full bg-ink-300" />
                    {formatINR(orderTotal(order))}
                  </p>
                </div>
                <OrderStatusPill status={order.status} />
                <button
                  type="button"
                  onClick={() => advanceOrder(order.id)}
                  className="hidden shrink-0 items-center gap-1 rounded-md border border-ink-200 px-2 py-1 text-[9.5px] font-semibold text-ink-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 sm:inline-flex"
                >
                  {statusActionLabel[order.status]}
                  <ArrowRight className="size-2.5" aria-hidden />
                </button>
              </div>
            ))
          )}
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-[10px] text-ink-400">
              {tables.filter((table) => table.status === "occupied").length}{" "}
              tables seated
            </span>
            <span className="text-[10px] font-medium text-brand-700">
              Average billing time · 41 sec
            </span>
          </div>
        </Panel>

        <Panel
          className="lg:col-span-2"
          title="Upcoming reservations"
          action={
            <span className="flex items-center gap-1 text-[9.5px] text-ink-400">
              <CalendarClock className="size-3" aria-hidden />
              Today
            </span>
          }
          bodyClassName="divide-y divide-ink-50"
        >
          {upcoming.map((reservation) => (
            <div
              key={reservation.id}
              className="flex items-center gap-2.5 px-4 py-2.5"
            >
              <div className="w-11 shrink-0">
                <p className="text-[10.5px] font-semibold text-ink-800">
                  {reservation.time}
                </p>
                <p className="text-[9px] text-ink-400">
                  {reservation.guests} guests
                </p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium text-ink-700">
                  {reservation.name}
                </p>
                <p className="text-[9px] text-ink-400">
                  {tables.find((table) => table.id === reservation.tableId)
                    ?.label ?? "No table yet"}{" "}
                  ·{" "}
                  <span
                    className={
                      reservation.status === "confirmed"
                        ? "text-emerald-600"
                        : "text-amber-600"
                    }
                  >
                    {reservation.status}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => seatReservation(reservation.id)}
                className="rounded-md border border-ink-200 px-2 py-1 text-[9px] font-semibold text-ink-600 hover:border-brand-300 hover:text-brand-700"
              >
                Seat
              </button>
            </div>
          ))}
          <div className="flex items-center gap-1.5 px-4 py-2.5 text-[9.5px] text-ink-400">
            <Clock className="size-3" aria-hidden />
            Table turns average 52 minutes
          </div>
        </Panel>
      </div>
    </div>
  );
}
