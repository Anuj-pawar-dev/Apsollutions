"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import {
  currentTime,
  initialMenu,
  initialOrders,
  initialReservations,
  initialTables,
  orderTotal,
  type DemoMenuItem,
  type DemoOrder,
  type DemoReservation,
  type DemoTable,
  type MenuCategory,
  type OrderChannel,
  type OrderItem,
  type OrderStatus,
} from "./demo-data";

type NewOrderInput = {
  table: string;
  channel: OrderChannel;
  items: OrderItem[];
};

type DemoContextValue = {
  orders: DemoOrder[];
  menu: DemoMenuItem[];
  tables: DemoTable[];
  reservations: DemoReservation[];
  metrics: {
    sales: number;
    ordersToday: number;
    avgOrder: number;
    occupied: number;
    totalTables: number;
    activeOrders: number;
  };
  toast: { id: number; message: string } | null;
  notify: (message: string) => void;
  createOrder: (input: NewOrderInput) => void;
  advanceOrder: (id: string) => void;
  voidOrder: (id: string) => void;
  toggleAvailability: (id: string) => void;
  addMenuItem: (input: {
    name: string;
    price: number;
    category: MenuCategory;
    veg: boolean;
  }) => void;
  updateTable: (id: string, patch: Partial<DemoTable>) => void;
  seatReservation: (id: string) => void;
  resetDemo: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

const nextStatus: Record<OrderStatus, OrderStatus> = {
  new: "preparing",
  preparing: "served",
  served: "paid",
  paid: "paid",
};

const statusActionLabel: Record<OrderStatus, string> = {
  new: "Send to kitchen",
  preparing: "Mark served",
  served: "Collect payment",
  paid: "Paid",
};

export function DemoProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<DemoOrder[]>(initialOrders);
  const [menu, setMenu] = useState<DemoMenuItem[]>(initialMenu);
  const [tables, setTables] = useState<DemoTable[]>(initialTables);
  const [reservations, setReservations] =
    useState<DemoReservation[]>(initialReservations);
  const [counter, setCounter] = useState(1047);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(
    null,
  );

  const notify = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const createOrder = useCallback(
    ({ table, channel, items }: NewOrderInput) => {
      if (items.length === 0) return;
      const number = counter;
      setCounter((value) => value + 1);
      setOrders((current) => [
        {
          id: `o${number}`,
          number,
          table,
          channel,
          items,
          status: "new",
          placedAt: currentTime(),
        },
        ...current,
      ]);

      if (channel === "Dine-in") {
        setTables((current) =>
          current.map((item) =>
            item.label === table
              ? {
                  ...item,
                  status: "occupied",
                  since: currentTime(),
                  total: orderTotal({ items }),
                  guests: item.guests ?? 2,
                  note: `Order #${number}`,
                }
              : item,
          ),
        );
      }

      notify(`Order #${number} sent to the kitchen`);
    },
    [counter, notify],
  );

  const advanceOrder = useCallback(
    (id: string) => {
      setOrders((current) =>
        current.map((order) => {
          if (order.id !== id) return order;
          const next = nextStatus[order.status];
          if (next === order.status) return order;

          if (next === "paid") {
            notify(
              `Payment received · ₹${orderTotal(order).toLocaleString("en-IN")} · ${order.table}`,
            );
          } else if (next === "served") {
            notify(`#${order.number} marked served · ${order.table}`);
          } else {
            notify(`#${order.number} sent to the kitchen`);
          }

          return {
            ...order,
            status: next,
            ...(next === "paid" ? { payment: "UPI" as const } : {}),
          };
        }),
      );
    },
    [notify],
  );

  const voidOrder = useCallback(
    (id: string) => {
      setOrders((current) => current.filter((order) => order.id !== id));
      notify("Order voided");
    },
    [notify],
  );

  const toggleAvailability = useCallback(
    (id: string) => {
      setMenu((current) =>
        current.map((item) => {
          if (item.id !== id) return item;
          notify(
            `${item.name} is now ${item.available ? "out of stock" : "available"}`,
          );
          return { ...item, available: !item.available };
        }),
      );
    },
    [notify],
  );

  const addMenuItem = useCallback(
    ({
      name,
      price,
      category,
      veg,
    }: {
      name: string;
      price: number;
      category: MenuCategory;
      veg: boolean;
    }) => {
      setMenu((current) => [
        ...current,
        {
          id: `m${Date.now()}`,
          name,
          price,
          category,
          veg,
          available: true,
          soldToday: 0,
        },
      ]);
      notify(`${name} added to the menu`);
    },
    [notify],
  );

  const updateTable = useCallback((id: string, patch: Partial<DemoTable>) => {
    setTables((current) =>
      current.map((table) =>
        table.id === id ? { ...table, ...patch } : table,
      ),
    );
  }, []);

  const seatReservation = useCallback(
    (id: string) => {
      const reservation = reservations.find((item) => item.id === id);
      if (!reservation) return;

      setReservations((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status: "seated" } : item,
        ),
      );

      if (reservation.tableId) {
        setTables((current) =>
          current.map((table) =>
            table.id === reservation.tableId
              ? {
                  ...table,
                  status: "occupied",
                  guests: reservation.guests,
                  since: currentTime(),
                  reservationName: undefined,
                  reservationTime: undefined,
                  note: "Seated from reservation",
                }
              : table,
          ),
        );
      }

      notify(`${reservation.name} seated · ${reservation.guests} guests`);
    },
    [notify, reservations],
  );

  const resetDemo = useCallback(() => {
    setOrders(initialOrders);
    setMenu(initialMenu);
    setTables(initialTables);
    setReservations(initialReservations);
    setCounter(1047);
    notify("Demo reset to its starting state");
  }, [notify]);

  const metrics = useMemo(() => {
    const paidTotal = orders
      .filter((order) => order.status === "paid")
      .reduce((sum, order) => sum + orderTotal(order), 0);
    const sales = 12_000 + paidTotal;
    const ordersToday = 74 + orders.length;
    return {
      sales,
      ordersToday,
      avgOrder: Math.round(sales / ordersToday),
      occupied: tables.filter((table) => table.status === "occupied").length,
      totalTables: tables.length,
      activeOrders: orders.filter((order) => order.status !== "paid").length,
    };
  }, [orders, tables]);

  const value = useMemo<DemoContextValue>(
    () => ({
      orders,
      menu,
      tables,
      reservations,
      metrics,
      toast,
      notify,
      createOrder,
      advanceOrder,
      voidOrder,
      toggleAvailability,
      addMenuItem,
      updateTable,
      seatReservation,
      resetDemo,
    }),
    [
      orders,
      menu,
      tables,
      reservations,
      metrics,
      toast,
      notify,
      createOrder,
      advanceOrder,
      voidOrder,
      toggleAvailability,
      addMenuItem,
      updateTable,
      seatReservation,
      resetDemo,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error("useDemo must be used inside DemoProvider");
  }
  return context;
}

export { statusActionLabel };
export type { NewOrderInput };
