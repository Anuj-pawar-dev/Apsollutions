"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  Search,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { statusActionLabel, useDemo } from "./demo-context";
import {
  formatINR,
  orderTotal,
  type DemoOrder,
  type OrderChannel,
  type OrderStatus,
} from "./demo-data";
import { OrderStatusPill, Panel } from "./demo-ui";

const filters: { key: OrderStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "preparing", label: "Preparing" },
  { key: "served", label: "Served" },
  { key: "paid", label: "Paid" },
];

export function OrdersTab() {
  const { orders, menu, tables, createOrder, advanceOrder, voidOrder } =
    useDemo();
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [builderOpen, setBuilderOpen] = useState(false);
  const [channel, setChannel] = useState<OrderChannel>("Dine-in");
  const [tableLabel, setTableLabel] = useState("T2");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const counts = useMemo(
    () => ({
      new: orders.filter((order) => order.status === "new").length,
      preparing: orders.filter((order) => order.status === "preparing").length,
      served: orders.filter((order) => order.status === "served").length,
      paid: orders.filter((order) => order.status === "paid").length,
    }),
    [orders],
  );

  const visible = orders.filter((order) => {
    const matchesFilter = filter === "all" || order.status === filter;
    const haystack = `${order.number} ${order.table} ${order.items
      .map((item) => item.name)
      .join(" ")}`.toLowerCase();
    return matchesFilter && haystack.includes(query.toLowerCase());
  });

  const selectedItems = Object.entries(quantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = menu.find((entry) => entry.id === id);
      return item
        ? { name: item.name, qty, price: item.price }
        : { name: "Unknown", qty, price: 0 };
    });

  const builderTotal = selectedItems.reduce(
    (sum, item) => sum + item.qty * item.price,
    0,
  );

  const changeQty = (id: string, delta: number) => {
    setQuantities((current) => {
      const next = Math.max(0, (current[id] ?? 0) + delta);
      return { ...current, [id]: next };
    });
  };

  const submitOrder = () => {
    if (selectedItems.length === 0) return;
    createOrder({
      table: channel === "Dine-in" ? tableLabel : channel,
      channel,
      items: selectedItems,
    });
    setQuantities({});
    setBuilderOpen(false);
    setFilter("all");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-ink-900">
            Orders
            <span className="ml-2 rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-medium text-ink-500">
              {orders.length} today
            </span>
          </h2>
          <p className="mt-0.5 text-[11px] text-ink-400">
            Tap an action to move an order through the kitchen.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-52 sm:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-ink-400"
              aria-hidden
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search order or item"
              aria-label="Search orders"
              className="w-full rounded-lg border border-ink-200 bg-white py-2 pr-2.5 pl-8 text-[11.5px] text-ink-800 placeholder:text-ink-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setBuilderOpen((value) => !value)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-[11.5px] font-semibold text-white hover:bg-brand-700"
          >
            {builderOpen ? (
              <X className="size-3.5" aria-hidden />
            ) : (
              <Plus className="size-3.5" aria-hidden />
            )}
            {builderOpen ? "Close" : "New order"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {filters.map((item) => {
          const count =
            item.key === "all"
              ? orders.length
              : counts[item.key as keyof typeof counts];
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition-colors ${
                active
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-200 bg-white text-ink-500 hover:border-ink-300"
              }`}
            >
              {item.label}
              <span className={active ? "ml-1 text-white/70" : "ml-1 text-ink-400"}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {builderOpen ? (
        <div className="overflow-hidden rounded-xl border border-brand-200 bg-white">
          <div className="flex items-center justify-between border-b border-ink-100 bg-brand-50/50 px-4 py-2.5">
            <p className="text-[11.5px] font-semibold text-ink-800">
              New order
            </p>
            <div className="flex gap-1">
              {(["Dine-in", "Takeaway", "Online"] as OrderChannel[]).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setChannel(option)}
                    className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                      channel === option
                        ? "bg-ink-900 text-white"
                        : "bg-white text-ink-500 ring-1 ring-ink-200"
                    }`}
                  >
                    {option}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grid gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                  Menu
                </p>
                {channel === "Dine-in" ? (
                  <label className="flex items-center gap-1.5 text-[10px] text-ink-500">
                    Table
                    <select
                      value={tableLabel}
                      onChange={(event) => setTableLabel(event.target.value)}
                      className="rounded-md border border-ink-200 px-1.5 py-1 text-[10px] text-ink-800"
                    >
                      {tables.map((table) => (
                        <option key={table.id} value={table.label}>
                          {table.label} ({table.seats} seats)
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
              <div className="mt-2 max-h-64 space-y-1 overflow-y-auto pr-1 thin-scroll">
                {menu
                  .filter((item) => item.available)
                  .map((item) => {
                    const qty = quantities[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 ${
                          qty > 0
                            ? "border-brand-200 bg-brand-50/40"
                            : "border-ink-100"
                        }`}
                      >
                        <span
                          className={`size-2 shrink-0 rounded-full border ${
                            item.veg
                              ? "border-emerald-600 bg-emerald-500"
                              : "border-rose-600 bg-rose-500"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-medium text-ink-800">
                            {item.name}
                          </p>
                          <p className="text-[9.5px] text-ink-400">
                            {item.category} · {formatINR(item.price)}
                          </p>
                        </div>
                        {qty > 0 ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={`Remove one ${item.name}`}
                              onClick={() => changeQty(item.id, -1)}
                              className="flex size-6 items-center justify-center rounded-md border border-ink-200 bg-white text-ink-600"
                            >
                              <Minus className="size-3" aria-hidden />
                            </button>
                            <span className="w-4 text-center text-[11px] font-semibold text-ink-900">
                              {qty}
                            </span>
                          </div>
                        ) : null}
                        <button
                          type="button"
                          aria-label={`Add one ${item.name}`}
                          onClick={() => changeQty(item.id, 1)}
                          className="flex size-6 items-center justify-center rounded-md bg-brand-600 text-white hover:bg-brand-700"
                        >
                          <Plus className="size-3" aria-hidden />
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="flex flex-col rounded-lg border border-ink-100 bg-ink-50/50 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                Order summary
              </p>
              <div className="mt-2 flex-1 space-y-1.5">
                {selectedItems.length === 0 ? (
                  <p className="flex h-full min-h-24 flex-col items-center justify-center gap-2 text-center text-[10.5px] text-ink-400">
                    <UtensilsCrossed className="size-5 text-ink-400" aria-hidden />
                    Pick items to start an order
                  </p>
                ) : (
                  selectedItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-2 text-[11px]"
                    >
                      <span className="text-ink-600">
                        {item.qty}× {item.name}
                      </span>
                      <span className="font-medium text-ink-800">
                        {formatINR(item.qty * item.price)}
                      </span>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-3 border-t border-ink-200 pt-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10px] text-ink-400">Total (incl. GST)</span>
                  <span className="text-base font-semibold text-ink-900">
                    {formatINR(Math.round(builderTotal * 1.05))}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={submitOrder}
                  disabled={selectedItems.length === 0}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-[11.5px] font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-400"
                >
                  Send to kitchen
                  <ArrowRight className="size-3.5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <Panel bodyClassName="">
        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[680px] text-left">
            <thead className="bg-ink-50/70 text-[9.5px] uppercase tracking-wider text-ink-400">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Order</th>
                <th className="px-4 py-2.5 font-semibold">Where</th>
                <th className="px-4 py-2.5 font-semibold">Items</th>
                <th className="px-4 py-2.5 text-right font-semibold">Total</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-50">
              {visible.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  onAdvance={advanceOrder}
                  onVoid={voidOrder}
                />
              ))}
            </tbody>
          </table>
          {visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-xs text-ink-400">
              No orders match this filter.
            </p>
          ) : null}
        </div>

        {/* Mobile cards */}
        <div className="divide-y divide-ink-100 md:hidden">
          {visible.map((order) => (
            <div key={order.id} className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-semibold text-ink-900">
                  #{order.number}
                  <span className="ml-2 font-normal text-ink-400">
                    {order.table} · {order.placedAt}
                  </span>
                </p>
                <OrderStatusPill status={order.status} />
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink-600">
                {order.items
                  .map((item) => `${item.qty}× ${item.name}`)
                  .join(", ")}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[12px] font-semibold text-ink-900">
                  {formatINR(orderTotal(order))}
                </span>
                <div className="flex items-center gap-1.5">
                  {order.status === "new" ? (
                    <button
                      type="button"
                      onClick={() => voidOrder(order.id)}
                      aria-label={`Void order ${order.number}`}
                      className="flex size-7 items-center justify-center rounded-md border border-ink-200 text-ink-400"
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => advanceOrder(order.id)}
                    disabled={order.status === "paid"}
                    className="rounded-md border border-ink-200 px-2.5 py-1.5 text-[10px] font-semibold text-ink-700 disabled:opacity-50"
                  >
                    {order.status === "paid"
                      ? `Paid · ${order.payment}`
                      : statusActionLabel[order.status]}
                  </button>
                </div>
              </div>
            </div>
          ))}
          {visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-xs text-ink-400">
              No orders match this filter.
            </p>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}

function OrderRow({
  order,
  onAdvance,
  onVoid,
}: {
  order: DemoOrder;
  onAdvance: (id: string) => void;
  onVoid: (id: string) => void;
}) {
  return (
    <tr className="bg-white hover:bg-ink-50/40">
      <td className="px-4 py-3">
        <p className="text-[11.5px] font-semibold text-ink-900">
          #{order.number}
        </p>
        <p className="text-[9.5px] text-ink-400">{order.placedAt}</p>
      </td>
      <td className="px-4 py-3">
        <p className="text-[11.5px] text-ink-700">{order.table}</p>
        <p className="text-[9.5px] text-ink-400">{order.channel}</p>
      </td>
      <td className="max-w-[240px] px-4 py-3">
        <p className="truncate text-[11.5px] text-ink-600">
          {order.items.map((item) => `${item.qty}× ${item.name}`).join(", ")}
        </p>
      </td>
      <td className="px-4 py-3 text-right text-[11.5px] font-semibold text-ink-900">
        {formatINR(orderTotal(order))}
      </td>
      <td className="px-4 py-3">
        <OrderStatusPill status={order.status} />
        {order.payment ? (
          <p className="mt-1 text-[9px] text-ink-400">{order.payment}</p>
        ) : null}
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1.5">
          {order.status === "new" ? (
            <button
              type="button"
              onClick={() => onVoid(order.id)}
              aria-label={`Void order ${order.number}`}
              className="flex size-7 items-center justify-center rounded-md border border-ink-200 text-ink-400 hover:border-rose-200 hover:text-rose-500"
            >
              <Trash2 className="size-3.5" aria-hidden />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => onAdvance(order.id)}
            disabled={order.status === "paid"}
            className="rounded-md border border-ink-200 px-2.5 py-1.5 text-[10px] font-semibold text-ink-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 disabled:cursor-default disabled:opacity-50"
          >
            {order.status === "paid"
              ? `Paid · ${order.payment ?? "done"}`
              : statusActionLabel[order.status]}
          </button>
        </div>
      </td>
    </tr>
  );
}
