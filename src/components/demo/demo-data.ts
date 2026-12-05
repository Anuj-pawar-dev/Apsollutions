export type OrderStatus = "new" | "preparing" | "served" | "paid";
export type OrderChannel = "Dine-in" | "Takeaway" | "Online";
export type PaymentMethod = "UPI" | "Card" | "Cash";

export type OrderItem = { name: string; qty: number; price: number };

export type DemoOrder = {
  id: string;
  number: number;
  table: string;
  channel: OrderChannel;
  items: OrderItem[];
  status: OrderStatus;
  placedAt: string;
  payment?: PaymentMethod;
};

export type MenuCategory = "Coffee" | "Breakfast" | "Mains" | "Desserts" | "Drinks";

export type DemoMenuItem = {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  veg: boolean;
  available: boolean;
  soldToday: number;
};

export type TableStatus = "free" | "occupied" | "reserved" | "cleaning";

export type DemoTable = {
  id: string;
  label: string;
  seats: number;
  zone: "Indoor" | "Outdoor" | "Window";
  status: TableStatus;
  guests?: number;
  since?: string;
  total?: number;
  note?: string;
  reservationName?: string;
  reservationTime?: string;
};

export type DemoReservation = {
  id: string;
  time: string;
  name: string;
  guests: number;
  tableId?: string;
  status: "confirmed" | "pending" | "seated";
};

export const CATEGORIES: MenuCategory[] = [
  "Coffee",
  "Breakfast",
  "Mains",
  "Desserts",
  "Drinks",
];

export const initialMenu: DemoMenuItem[] = [
  { id: "m1", name: "Cappuccino", price: 180, category: "Coffee", veg: true, available: true, soldToday: 34 },
  { id: "m2", name: "Latte", price: 190, category: "Coffee", veg: true, available: true, soldToday: 22 },
  { id: "m3", name: "Cold Brew", price: 220, category: "Coffee", veg: true, available: true, soldToday: 17 },
  { id: "m4", name: "Masala Chai", price: 90, category: "Coffee", veg: true, available: true, soldToday: 41 },
  { id: "m5", name: "Avocado Toast", price: 260, category: "Breakfast", veg: true, available: true, soldToday: 19 },
  { id: "m6", name: "Butter Croissant", price: 140, category: "Breakfast", veg: true, available: true, soldToday: 26 },
  { id: "m7", name: "Masala Omelette", price: 210, category: "Breakfast", veg: false, available: true, soldToday: 14 },
  { id: "m8", name: "Pasta Alfredo", price: 340, category: "Mains", veg: true, available: true, soldToday: 21 },
  { id: "m9", name: "Grilled Sandwich", price: 220, category: "Mains", veg: true, available: false, soldToday: 12 },
  { id: "m10", name: "Chicken Burger", price: 320, category: "Mains", veg: false, available: true, soldToday: 16 },
  { id: "m11", name: "Chocolate Cake", price: 180, category: "Desserts", veg: true, available: true, soldToday: 9 },
  { id: "m12", name: "Tiramisu", price: 240, category: "Desserts", veg: true, available: true, soldToday: 6 },
  { id: "m13", name: "Fresh Lime Soda", price: 110, category: "Drinks", veg: true, available: true, soldToday: 28 },
  { id: "m14", name: "Iced Tea", price: 130, category: "Drinks", veg: true, available: true, soldToday: 15 },
];

export const initialOrders: DemoOrder[] = [
  {
    id: "o1046",
    number: 1046,
    table: "Table 4",
    channel: "Dine-in",
    items: [
      { name: "Cappuccino", qty: 2, price: 180 },
      { name: "Butter Croissant", qty: 1, price: 140 },
    ],
    status: "preparing",
    placedAt: "7:38 pm",
  },
  {
    id: "o1045",
    number: 1045,
    table: "Table 8",
    channel: "Dine-in",
    items: [
      { name: "Pasta Alfredo", qty: 1, price: 340 },
      { name: "Fresh Lime Soda", qty: 1, price: 110 },
    ],
    status: "served",
    placedAt: "7:26 pm",
  },
  {
    id: "o1044",
    number: 1044,
    table: "Takeaway",
    channel: "Takeaway",
    items: [{ name: "Cold Brew", qty: 3, price: 220 }],
    status: "served",
    placedAt: "7:12 pm",
  },
  {
    id: "o1043",
    number: 1043,
    table: "Table 3",
    channel: "Dine-in",
    items: [
      { name: "Masala Omelette", qty: 1, price: 210 },
      { name: "Masala Chai", qty: 1, price: 90 },
      { name: "Avocado Toast", qty: 1, price: 260 },
    ],
    status: "preparing",
    placedAt: "7:05 pm",
  },
  {
    id: "o1042",
    number: 1042,
    table: "Table 10",
    channel: "Dine-in",
    items: [
      { name: "Chocolate Cake", qty: 1, price: 180 },
      { name: "Cappuccino", qty: 1, price: 180 },
    ],
    status: "paid",
    placedAt: "6:58 pm",
    payment: "UPI",
  },
  {
    id: "o1041",
    number: 1041,
    table: "Table 9",
    channel: "Dine-in",
    items: [
      { name: "Chicken Burger", qty: 1, price: 320 },
      { name: "Iced Tea", qty: 1, price: 130 },
    ],
    status: "paid",
    placedAt: "6:40 pm",
    payment: "Card",
  },
];

export const initialTables: DemoTable[] = [
  { id: "t1", label: "T1", seats: 2, zone: "Indoor", status: "occupied", guests: 2, since: "7:10 pm", total: 500, note: "Order #1046" },
  { id: "t2", label: "T2", seats: 4, zone: "Indoor", status: "free" },
  { id: "t3", label: "T3", seats: 4, zone: "Indoor", status: "occupied", guests: 3, since: "6:45 pm", total: 560, note: "Order #1043" },
  { id: "t4", label: "T4", seats: 2, zone: "Indoor", status: "free" },
  { id: "t5", label: "T5", seats: 6, zone: "Indoor", status: "reserved", reservationName: "Kulkarni", reservationTime: "8:30 pm" },
  { id: "t6", label: "T6", seats: 4, zone: "Indoor", status: "occupied", guests: 2, since: "6:30 pm", total: 360, note: "Bill requested" },
  { id: "t7", label: "T7", seats: 4, zone: "Outdoor", status: "cleaning" },
  { id: "t8", label: "T8", seats: 4, zone: "Outdoor", status: "occupied", guests: 4, since: "7:15 pm", total: 450, note: "Order #1045" },
  { id: "t9", label: "T9", seats: 2, zone: "Outdoor", status: "free" },
  { id: "t10", label: "T10", seats: 2, zone: "Window", status: "occupied", guests: 2, since: "6:05 pm", total: 360, note: "Paid · UPI" },
  { id: "t11", label: "T11", seats: 4, zone: "Window", status: "free" },
  { id: "t12", label: "T12", seats: 2, zone: "Window", status: "reserved", reservationName: "Nair", reservationTime: "9:00 pm" },
];

export const initialReservations: DemoReservation[] = [
  { id: "r1", time: "8:30 pm", name: "Kulkarni", guests: 6, tableId: "t5", status: "confirmed" },
  { id: "r2", time: "9:00 pm", name: "Nair", guests: 2, tableId: "t12", status: "confirmed" },
  { id: "r3", time: "9:15 pm", name: "Deshpande", guests: 4, status: "pending" },
  { id: "r4", time: "9:45 pm", name: "Shaikh", guests: 8, status: "pending" },
];

export const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const orderTotal = (order: Pick<DemoOrder, "items">) =>
  order.items.reduce((sum, item) => sum + item.qty * item.price, 0);

export const currentTime = () => {
  const now = new Date();
  const hours = now.getHours() % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes} ${now.getHours() >= 12 ? "pm" : "am"}`;
};
