import { CalendarDays, Clock, Coffee, Leaf, Star, Users } from "lucide-react";

export function WorkPreview({
  variant,
  accent,
}: {
  variant: number;
  accent: string;
}) {
  return (
    <div className={`relative h-full min-h-[320px] overflow-hidden bg-gradient-to-br ${accent} p-5 sm:p-7`}>
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="pointer-events-none absolute -right-10 -bottom-10 size-48 rounded-full bg-white/10 blur-2xl" />

      <div className="relative h-full overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50/80 px-3 py-2">
          <span className="size-2 rounded-full bg-rose-300" />
          <span className="size-2 rounded-full bg-amber-300" />
          <span className="size-2 rounded-full bg-emerald-300" />
          <span className="ml-2 rounded bg-white px-2 py-0.5 text-[8px] text-ink-400 ring-1 ring-ink-100">
            www.cafearoma.in
          </span>
        </div>

        {variant === 0 ? (
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Coffee className="size-3.5" aria-hidden />
                </span>
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-wider text-amber-700">
                    Cafe Aroma
                  </p>
                  <p className="text-[7px] text-ink-400">Baner, Pune</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[7px] font-semibold text-emerald-700">
                Open now
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["₹18,240", "86", "9/12"].map((value, index) => (
                <div key={value} className="rounded-md border border-ink-100 p-2">
                  <p className="text-[6.5px] uppercase tracking-wide text-ink-400">
                    {["Sales today", "Orders", "Tables"][index]}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-ink-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex h-16 items-end gap-1 rounded-md border border-ink-100 p-2">
              {[40, 58, 34, 72, 52, 84, 66, 92, 61].map((height, index) => (
                <div
                  key={index}
                  className={`flex-1 rounded-t-sm ${index === 7 ? "bg-amber-500" : "bg-amber-200"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[
                ["#1042", "Table 4 · 2 items", "₹520", "Preparing"],
                ["#1041", "Table 9 · 3 items", "₹840", "Paid"],
              ].map(([id, items, total, status]) => (
                <div
                  key={id}
                  className="flex items-center gap-2 rounded-md border border-ink-100 px-2 py-1.5"
                >
                  <span className="text-[7px] font-semibold text-ink-400">{id}</span>
                  <span className="flex-1 text-[7.5px] text-ink-600">{items}</span>
                  <span className="text-[7.5px] font-semibold text-ink-900">{total}</span>
                  <span className="rounded bg-amber-50 px-1 py-0.5 text-[6.5px] font-medium text-amber-700">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {variant === 1 ? (
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex size-6 items-center justify-center rounded-md bg-[#0369a1] text-[9px] font-bold text-white">
                  S
                </span>
                <div>
                  <p className="text-[8px] font-semibold text-ink-900">
                    Sunrise Dental Clinic
                  </p>
                  <p className="text-[6.5px] text-ink-400">Wakad, Pune</p>
                </div>
              </div>
              <span className="rounded bg-[#0369a1] px-2 py-1 text-[6.5px] font-semibold text-white">
                Book appointment
              </span>
            </div>
            <div className="mt-4 grid grid-cols-[1.2fr_0.8fr] gap-2">
              <div>
                <p className="text-[11px] leading-tight font-semibold text-ink-900">
                  Gentle dental care for the whole family.
                </p>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-ink-100" />
                  <div className="h-1.5 w-3/4 rounded-full bg-ink-100" />
                </div>
                <div className="mt-2 flex gap-1">
                  <span className="rounded bg-[#0369a1] px-1.5 py-0.5 text-[6px] text-white">
                    Call now
                  </span>
                  <span className="rounded border border-ink-200 px-1.5 py-0.5 text-[6px] text-ink-500">
                    Directions
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-1">
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-2 fill-current" aria-hidden />
                    ))}
                  </div>
                  <span className="text-[6px] text-ink-400">4.9 · 128 reviews</span>
                </div>
              </div>
              <div className="rounded-md border border-ink-100 bg-sky-50/50 p-2">
                <p className="flex items-center gap-1 text-[7px] font-semibold text-ink-800">
                  <CalendarDays className="size-2.5 text-sky-600" aria-hidden />
                  December
                </p>
                <div className="mt-1.5 grid grid-cols-4 gap-1">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span
                      key={index}
                      className={`flex h-4 items-center justify-center rounded text-[6px] ${
                        index === 5
                          ? "bg-[#0369a1] text-white"
                          : "bg-white text-ink-400"
                      }`}
                    >
                      {index + 9}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {["Root canal", "Braces", "Cleaning"].map((service) => (
                <div key={service} className="rounded-md bg-ink-50 px-2 py-1.5 text-[6.5px] text-ink-600">
                  {service}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {variant === 2 ? (
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex size-6 items-center justify-center rounded-md bg-[#047857] text-white">
                  <Leaf className="size-3" aria-hidden />
                </span>
                <p className="text-[8px] font-semibold text-ink-900">
                  GreenLeaf Organics
                </p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[6.5px] text-emerald-700">
                <Clock className="size-2" aria-hidden /> 30 min delivery
              </span>
            </div>
            <p className="mt-3 text-[10px] font-semibold text-ink-900">
              Fresh from the farm, every morning.
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {["Tomatoes", "Spinach", "Honey", "Millets", "Ghee", "Almonds"].map(
                (product, index) => (
                  <div
                    key={product}
                    className="rounded-md border border-ink-100 p-1.5"
                  >
                    <div
                      className={`h-8 rounded ${["bg-red-100", "bg-emerald-100", "bg-amber-100", "bg-orange-100", "bg-yellow-100", "bg-stone-100"][index]}`}
                    />
                    <p className="mt-1 text-[6.5px] font-medium text-ink-700">
                      {product}
                    </p>
                    <p className="text-[6.5px] text-ink-400">
                      ₹{["40", "25", "320", "180", "540", "720"][index]}
                    </p>
                  </div>
                ),
              )}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-md bg-[#047857] px-2 py-1.5 text-white">
              <span className="flex items-center gap-1 text-[7px]">
                <Users className="size-2.5" aria-hidden /> 1,240 orders this month
              </span>
              <span className="text-[7px] font-semibold">Order on WhatsApp</span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
