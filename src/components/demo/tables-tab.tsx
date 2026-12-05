"use client";

import { useState } from "react";
import {
  CalendarClock,
  Check,
  Clock,
  IndianRupee,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { useDemo } from "./demo-context";
import {
  currentTime,
  formatINR,
  type DemoTable,
  type TableStatus,
} from "./demo-data";
import { Panel, tableStyles } from "./demo-ui";

const zones: DemoTable["zone"][] = ["Indoor", "Outdoor", "Window"];

export function TablesTab() {
  const { tables, reservations, updateTable, seatReservation, notify } =
    useDemo();
  const [selectedId, setSelectedId] = useState<string>("t1");

  const selected = tables.find((table) => table.id === selectedId) ?? tables[0];

  const counts = (status: TableStatus) =>
    tables.filter((table) => table.status === status).length;

  const setStatus = (status: TableStatus) => {
    if (status === "occupied") {
      updateTable(selected.id, {
        status,
        guests: selected.guests ?? 2,
        since: currentTime(),
        note: "Seated just now",
      });
      notify(`${selected.label} seated · ${selected.guests ?? 2} guests`);
      return;
    }

    if (status === "reserved") {
      updateTable(selected.id, {
        status,
        reservationName: "Walk-in",
        reservationTime: "8:45 pm",
        guests: undefined,
        since: undefined,
        total: undefined,
        note: undefined,
      });
      notify(`${selected.label} reserved for 8:45 pm`);
      return;
    }

    updateTable(selected.id, {
      status,
      guests: undefined,
      since: undefined,
      total: undefined,
      note: status === "cleaning" ? "Being cleaned" : undefined,
      reservationName: undefined,
      reservationTime: undefined,
    });
    notify(
      status === "free"
        ? `${selected.label} is free again`
        : `${selected.label} marked for cleaning`,
    );
  };

  const settleBill = () => {
    updateTable(selected.id, {
      status: "cleaning",
      guests: undefined,
      since: undefined,
      note: "Bill settled · cleaning",
      total: undefined,
    });
    notify(
      `Bill settled${selected.total ? ` · ${formatINR(selected.total)}` : ""}`,
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-ink-900">Floor plan</h2>
          <p className="mt-0.5 text-[11px] text-ink-400">
            Select a table to seat guests, reserve it or settle the bill.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["free", "Free"],
              ["occupied", "Occupied"],
              ["reserved", "Reserved"],
              ["cleaning", "Cleaning"],
            ] as [TableStatus, string][]
          ).map(([status, label]) => (
            <span
              key={status}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-2 py-1 text-[9.5px] font-medium text-ink-500"
            >
              <span className={`size-1.5 rounded-full ${tableStyles[status].dot}`} />
              {label} {counts(status)}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.45fr_0.85fr]">
        <Panel bodyClassName="p-3 sm:p-4">
          <div className="space-y-4">
            {zones.map((zone) => {
              const zoneTables = tables.filter((table) => table.zone === zone);
              return (
                <div key={zone}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                      {zone}
                    </p>
                    <span className="text-[9px] text-ink-400">
                      {zoneTables.filter((table) => table.status === "occupied").length}{" "}
                      / {zoneTables.length} seated
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {zoneTables.map((table) => {
                      const style = tableStyles[table.status];
                      const isSelected = table.id === selectedId;
                      return (
                        <button
                          key={table.id}
                          type="button"
                          onClick={() => setSelectedId(table.id)}
                          aria-pressed={isSelected}
                          className={`relative flex flex-col items-start rounded-xl border p-2.5 text-left transition-all ${style.card} ${
                            isSelected
                              ? "ring-2 ring-brand-500 ring-offset-1"
                              : ""
                          }`}
                        >
                          <div className="flex w-full items-start justify-between">
                            <span className="text-[12px] font-semibold text-ink-900">
                              {table.label}
                            </span>
                            <span className="flex items-center gap-1 text-[9px] text-ink-400">
                              <Users className="size-2.5" aria-hidden />
                              {table.seats}
                            </span>
                          </div>
                          <span
                            className={`mt-0.5 inline-flex items-center gap-1 text-[9px] font-medium ${style.soft} rounded px-1.5 py-0.5`}
                          >
                            <span className={`size-1 rounded-full ${style.dot}`} />
                            {style.label}
                          </span>
                          <span className="mt-1.5 block h-7 text-[9px] leading-snug text-ink-400">
                            {table.status === "occupied" ? (
                              <>
                                {table.guests} guests · {table.since}
                                {table.total ? (
                                  <span className="block font-medium text-ink-700">
                                    {formatINR(table.total)}
                                  </span>
                                ) : null}
                              </>
                            ) : table.status === "reserved" ? (
                              <>
                                {table.reservationName}
                                <span className="block">{table.reservationTime}</span>
                              </>
                            ) : table.status === "cleaning" ? (
                              "Cleaning in progress"
                            ) : (
                              "Ready for guests"
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <div className="space-y-3">
          <Panel bodyClassName="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wider text-ink-400">
                  Selected table
                </p>
                <p className="mt-1 text-lg font-semibold text-ink-900">
                  {selected.label}
                  <span className="ml-2 text-[11px] font-normal text-ink-400">
                    {selected.seats} seats · {selected.zone}
                  </span>
                </p>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${tableStyles[selected.status].soft}`}
              >
                {tableStyles[selected.status].label}
              </span>
            </div>

            <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-ink-100 pt-3 text-[10.5px]">
              <div>
                <dt className="text-ink-400">Guests</dt>
                <dd className="font-medium text-ink-800">
                  {selected.guests ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">Seated since</dt>
                <dd className="font-medium text-ink-800">
                  {selected.since ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">Open bill</dt>
                <dd className="font-medium text-ink-800">
                  {selected.total ? formatINR(selected.total) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-ink-400">Note</dt>
                <dd className="truncate font-medium text-ink-800">
                  {selected.note ?? "—"}
                </dd>
              </div>
            </dl>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setStatus("occupied")}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-2 py-2 text-[10.5px] font-semibold text-white hover:bg-brand-700"
              >
                <Users className="size-3.5" aria-hidden />
                Seat guests
              </button>
              <button
                type="button"
                onClick={() => setStatus("reserved")}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-ink-200 px-2 py-2 text-[10.5px] font-semibold text-ink-700 hover:bg-ink-50"
              >
                <CalendarClock className="size-3.5" aria-hidden />
                Reserve
              </button>
              <button
                type="button"
                onClick={() => setStatus("cleaning")}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-ink-200 px-2 py-2 text-[10.5px] font-semibold text-ink-700 hover:bg-ink-50"
              >
                <Sparkles className="size-3.5" aria-hidden />
                Cleaning
              </button>
              <button
                type="button"
                onClick={() => setStatus("free")}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-ink-200 px-2 py-2 text-[10.5px] font-semibold text-ink-700 hover:bg-ink-50"
              >
                <Check className="size-3.5" aria-hidden />
                Free table
              </button>
            </div>
            {selected.status === "occupied" ? (
              <button
                type="button"
                onClick={settleBill}
                className="mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-2 py-2 text-[10.5px] font-semibold text-white hover:bg-emerald-700"
              >
                <IndianRupee className="size-3.5" aria-hidden />
                Settle bill {selected.total ? `· ${formatINR(selected.total)}` : ""}
              </button>
            ) : null}
          </Panel>

          <Panel
            title="Reservations"
            action={
              <span className="flex items-center gap-1 text-[9px] text-ink-400">
                <Clock className="size-3" aria-hidden />
                Tonight
              </span>
            }
            bodyClassName="divide-y divide-ink-50"
          >
            {reservations.map((reservation) => (
              <div
                key={reservation.id}
                className="flex items-center gap-2.5 px-4 py-2.5"
              >
                <div className="w-10 shrink-0">
                  <p className="text-[10.5px] font-semibold text-ink-800">
                    {reservation.time}
                  </p>
                  <p className="text-[9px] text-ink-400">
                    {reservation.guests} pax
                  </p>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium text-ink-700">
                    {reservation.name}
                  </p>
                  <p className="text-[9px] text-ink-400">
                    {tables.find((table) => table.id === reservation.tableId)
                      ?.label ?? "No table yet"}{" "}
                    · {reservation.status}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => seatReservation(reservation.id)}
                  disabled={reservation.status === "seated"}
                  className="rounded-md border border-ink-200 px-2 py-1 text-[9px] font-semibold text-ink-600 hover:border-brand-300 hover:text-brand-700 disabled:cursor-default disabled:opacity-40"
                >
                  {reservation.status === "seated" ? "Seated" : "Seat"}
                </button>
              </div>
            ))}
            <div className="flex items-center gap-1.5 px-4 py-2.5 text-[9px] text-ink-400">
              <Utensils className="size-3" aria-hidden />
              Reservations sync with the website booking form.
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
