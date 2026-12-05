import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  ReceiptText,
  type LucideIcon,
} from "lucide-react";

export const dashboardHighlights: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "QR menu & self-ordering",
    description:
      "Guests scan, browse and order from their phone. Prices and sold-out items update instantly.",
    icon: ClipboardList,
  },
  {
    title: "Live table & floor view",
    description:
      "See which tables are seated, waiting for food or ready for the bill — at a glance.",
    icon: LayoutDashboard,
  },
  {
    title: "Bills, GST & payments",
    description:
      "Split bills, print GST invoices and record UPI, card or cash in a couple of taps.",
    icon: ReceiptText,
  },
  {
    title: "Reports without spreadsheets",
    description:
      "Daily sales, best sellers, peak hours and staff performance — ready every morning.",
    icon: BarChart3,
  },
];
