"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { useDemo } from "./demo-context";
import {
  CATEGORIES,
  formatINR,
  type MenuCategory,
} from "./demo-data";
import { Panel } from "./demo-ui";

export function MenuTab() {
  const { menu, toggleAvailability, addMenuItem } = useDemo();
  const [category, setCategory] = useState<MenuCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [newCategory, setNewCategory] = useState<MenuCategory>("Coffee");
  const [veg, setVeg] = useState(true);

  const visible = menu.filter((item) => {
    const inCategory = category === "All" || item.category === category;
    return inCategory && item.name.toLowerCase().includes(query.toLowerCase());
  });

  const stats = useMemo(
    () => ({
      total: menu.length,
      available: menu.filter((item) => item.available).length,
      out: menu.filter((item) => !item.available).length,
      average: Math.round(
        menu.reduce((sum, item) => sum + item.price, 0) / menu.length,
      ),
    }),
    [menu],
  );

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (name.trim().length < 2 || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      return;
    }
    addMenuItem({
      name: name.trim(),
      price: Math.round(numericPrice),
      category: newCategory,
      veg,
    });
    setName("");
    setPrice("");
    setFormOpen(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-ink-900">Menu</h2>
          <p className="mt-0.5 text-[11px] text-ink-400">
            Changes here appear instantly on the QR menu and order screen.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen((value) => !value)}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-[11.5px] font-semibold text-white hover:bg-brand-700"
        >
          {formOpen ? <X className="size-3.5" aria-hidden /> : <Plus className="size-3.5" aria-hidden />}
          {formOpen ? "Close" : "Add item"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["Menu items", stats.total],
          ["Available", stats.available],
          ["Out of stock", stats.out],
          ["Average price", formatINR(stats.average)],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg border border-ink-200/80 bg-white px-3 py-2"
          >
            <p className="text-[9.5px] text-ink-400">{label}</p>
            <p className="text-sm font-semibold text-ink-900">{value}</p>
          </div>
        ))}
      </div>

      {formOpen ? (
        <form
          onSubmit={submit}
          className="grid gap-2 rounded-xl border border-brand-200 bg-brand-50/40 p-3 sm:grid-cols-[1.3fr_0.7fr_0.8fr_auto]"
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Item name"
            aria-label="New item name"
            className="rounded-lg border border-ink-200 bg-white px-2.5 py-2 text-[11.5px] text-ink-800 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
          <input
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            inputMode="numeric"
            placeholder="Price ₹"
            aria-label="New item price"
            className="rounded-lg border border-ink-200 bg-white px-2.5 py-2 text-[11.5px] text-ink-800 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
          <div className="flex gap-1">
            <select
              value={newCategory}
              onChange={(event) =>
                setNewCategory(event.target.value as MenuCategory)
              }
              aria-label="Category"
              className="min-w-0 flex-1 rounded-lg border border-ink-200 bg-white px-1.5 py-2 text-[11px] text-ink-800"
            >
              {CATEGORIES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setVeg((value) => !value)}
              aria-pressed={veg}
              className={`flex size-9 shrink-0 items-center justify-center rounded-lg border bg-white ${
                veg ? "border-emerald-300" : "border-rose-300"
              }`}
              title={veg ? "Vegetarian" : "Non-vegetarian"}
            >
              <span
                className={`size-2 rounded-full ${
                  veg ? "bg-emerald-500" : "bg-rose-500"
                }`}
              />
            </button>
          </div>
          <button
            type="submit"
            className="rounded-lg bg-ink-900 px-3 py-2 text-[11.5px] font-semibold text-white hover:bg-ink-800"
          >
            Save item
          </button>
        </form>
      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {(["All", ...CATEGORIES] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setCategory(option)}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[10.5px] font-medium ${
                category === option
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-200 bg-white text-ink-500 hover:border-ink-300"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="relative sm:w-52">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-ink-400"
            aria-hidden
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the menu"
            aria-label="Search the menu"
            className="w-full rounded-lg border border-ink-200 bg-white py-2 pr-2.5 pl-8 text-[11.5px] text-ink-800 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
        </div>
      </div>

      <Panel bodyClassName="p-3">
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition-colors ${
                item.available
                  ? "border-ink-100 bg-white"
                  : "border-ink-100 bg-ink-50/60"
              }`}
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-[13px] ${
                  item.available ? "bg-brand-50" : "bg-ink-100 grayscale"
                }`}
                aria-hidden
              >
                {item.category === "Coffee"
                  ? "☕"
                  : item.category === "Breakfast"
                    ? "🥐"
                    : item.category === "Mains"
                      ? "🍝"
                      : item.category === "Desserts"
                        ? "🍰"
                        : "🥤"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-[11.5px] font-medium text-ink-800">
                  <span
                    className={`inline-block size-1.5 shrink-0 rounded-full ${
                      item.veg ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                  />
                  {item.name}
                </p>
                <p className="text-[9.5px] text-ink-400">
                  {formatINR(item.price)} · {item.soldToday} sold today
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={item.available}
                aria-label={`${item.name} in stock`}
                onClick={() => toggleAvailability(item.id)}
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                  item.available ? "bg-emerald-500" : "bg-ink-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-all ${
                    item.available ? "left-4.5" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="py-10 text-center text-xs text-ink-400">
            Nothing matches that search.
          </p>
        ) : null}
      </Panel>
      <p className="text-[10px] text-ink-400">
        Toggling stock is logged with your name and time — useful when the
        kitchen runs out mid-service.
      </p>
    </div>
  );
}
