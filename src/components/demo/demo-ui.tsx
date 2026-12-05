import type { ReactNode } from "react";
import type { OrderStatus, TableStatus } from "./demo-data";

const orderStyles: Record<OrderStatus, { className: string; label: string }> = {
  new: { className: "bg-amber-50 text-amber-700 ring-amber-200", label: "New" },
  preparing: {
    className: "bg-blue-50 text-blue-700 ring-blue-200",
    label: "Preparing",
  },
  served: {
    className: "bg-violet-50 text-violet-700 ring-violet-200",
    label: "Served",
  },
  paid: {
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    label: "Paid",
  },
};

export function OrderStatusPill({ status }: { status: OrderStatus }) {
  const style = orderStyles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${style.className}`}
    >
      <span className="size-1 rounded-full bg-current" />
      {style.label}
    </span>
  );
}

export const tableStyles: Record<
  TableStatus,
  { label: string; card: string; dot: string; soft: string }
> = {
  free: {
    label: "Free",
    card: "border-emerald-200 bg-emerald-50/60 hover:border-emerald-300",
    dot: "bg-emerald-500",
    soft: "bg-emerald-50 text-emerald-700",
  },
  occupied: {
    label: "Occupied",
    card: "border-brand-200 bg-brand-50/60 hover:border-brand-300",
    dot: "bg-brand-500",
    soft: "bg-brand-50 text-brand-700",
  },
  reserved: {
    label: "Reserved",
    card: "border-amber-200 bg-amber-50/60 hover:border-amber-300",
    dot: "bg-amber-500",
    soft: "bg-amber-50 text-amber-700",
  },
  cleaning: {
    label: "Cleaning",
    card: "border-ink-200 bg-ink-50 hover:border-ink-300",
    dot: "bg-ink-400",
    soft: "bg-ink-100 text-ink-600",
  },
};

export function Panel({
  title,
  action,
  children,
  className = "",
  bodyClassName = "",
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-ink-200/80 bg-white ${className}`}
    >
      {title ? (
        <div className="flex items-center justify-between gap-2 border-b border-ink-100 px-4 py-3">
          <h3 className="text-[12px] font-semibold text-ink-800">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className={bodyClassName || "p-4"}>{children}</div>
    </div>
  );
}
