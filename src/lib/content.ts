import {
  BarChart3,
  BellRing,
  CalendarCheck,
  ChefHat,
  ClipboardList,
  CreditCard,
  Globe2,
  IndianRupee,
  LayoutDashboard,
  MapPin,
  MonitorSmartphone,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Users,
  UtensilsCrossed,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  startingAt: string;
  href: string;
  cta: string;
};

export const services: Service[] = [
  {
    slug: "websites",
    title: "Business websites",
    tagline: "Built to be found, trusted and contacted",
    description:
      "A fast, mobile-first website that shows what you do, where you are and how to reach you — then makes calling, visiting or booking effortless.",
    icon: Globe2,
    features: [
      "5–7 page responsive design",
      "Click-to-call, WhatsApp & enquiry forms",
      "Google Maps, timings & directions",
      "On-page SEO and fast loading",
    ],
    startingAt: "₹14,999",
    href: "/services",
    cta: "Explore website packages",
  },
  {
    slug: "restaurant-system",
    title: "Cafe & restaurant system",
    tagline: "Menus, tables, orders and bills in one place",
    description:
      "Replace your notebook, billing app and WhatsApp order thread with one simple system your staff can learn in a day.",
    icon: UtensilsCrossed,
    features: [
      "QR menu and online ordering",
      "Table, reservation & KOT management",
      "GST bills, UPI and card payments",
      "Daily sales, stock and staff reports",
    ],
    startingAt: "₹1,499/mo",
    href: "/restaurant-system",
    cta: "See the restaurant system",
  },
  {
    slug: "local-seo",
    title: "Local SEO & Google profile",
    tagline: "Show up when nearby customers search",
    description:
      "Get discovered for “near me” searches with a properly built Google Business Profile, local pages, reviews and consistent business listings.",
    icon: MapPin,
    features: [
      "Google Business Profile setup & optimisation",
      "Local keyword strategy",
      "Review generation and reply templates",
      "Monthly ranking & call reports",
    ],
    startingAt: "₹4,999/mo",
    href: "/services",
    cta: "Talk about local SEO",
  },
  {
    slug: "care",
    title: "Care & growth",
    tagline: "Stay online, updated and secure",
    description:
      "Hosting, backups, security updates and small content changes handled for you — with a plain-language monthly report.",
    icon: ShieldCheck,
    features: [
      "Managed hosting & SSL",
      "Weekly backups and security updates",
      "Content and menu changes",
      "Monthly performance report",
    ],
    startingAt: "₹999/mo",
    href: "/services",
    cta: "See care plans",
  },
];

export type SystemFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const systemFeatures: SystemFeature[] = [
  {
    title: "QR digital menu",
    description:
      "One QR code on every table. Update prices or mark items sold out instantly — no reprinting.",
    icon: QrCode,
  },
  {
    title: "Order taking & KOT",
    description:
      "Waiters punch orders on a phone or tablet. The kitchen gets a printed or screen ticket immediately.",
    icon: ClipboardList,
  },
  {
    title: "Table & floor management",
    description:
      "See every table at a glance — free, seated, reserved or waiting for the bill. No more guesswork.",
    icon: LayoutDashboard,
  },
  {
    title: "Billing & GST invoices",
    description:
      "Split bills, apply discounts, print GST invoices and share a digital receipt on WhatsApp.",
    icon: ReceiptText,
  },
  {
    title: "Reservations",
    description:
      "Take bookings from your site or phone, block tables and send reminders automatically.",
    icon: CalendarCheck,
  },
  {
    title: "Inventory & recipes",
    description:
      "Track stock against recipes to know what each dish really costs and what to reorder.",
    icon: Store,
  },
  {
    title: "Payments that fit",
    description:
      "Cash, UPI, cards and split payments recorded against every bill. End-of-day totals in one tap.",
    icon: CreditCard,
  },
  {
    title: "Reports that matter",
    description:
      "Daily sales, best sellers, peak hours, staff performance and wastage — without spreadsheets.",
    icon: BarChart3,
  },
  {
    title: "Works when the internet doesn't",
    description:
      "Keep taking orders and billing offline. Everything syncs the moment you reconnect.",
    icon: Wifi,
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  points: string[];
  duration: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Free discovery call",
    description:
      "A 30-minute conversation about your business, your customers and what a good day looks like for you.",
    points: [
      "We listen before we propose",
      "Honest advice on what you need (and don't)",
      "No obligation, no sales script",
    ],
    duration: "30 minutes",
    icon: Smartphone,
  },
  {
    step: "02",
    title: "Plan & fixed proposal",
    description:
      "You get a written scope, timeline and fixed price. No hourly surprises, no vague “it depends”.",
    points: [
      "Page-by-page or feature-by-feature scope",
      "Fixed price and delivery date",
      "Everything explained in plain language",
    ],
    duration: "Within 48 hours",
    icon: ClipboardList,
  },
  {
    step: "03",
    title: "Design & build",
    description:
      "We build in short cycles and show you real screens early, so feedback happens before launch — not after.",
    points: [
      "Preview link you can share with your team",
      "Mobile, tablet and desktop checked",
      "Your content, photos and menu written in",
    ],
    duration: "7–14 days",
    icon: MonitorSmartphone,
  },
  {
    step: "04",
    title: "Launch & training",
    description:
      "We connect your domain, set up email and analytics, then train you and your staff until everyone is comfortable.",
    points: [
      "Domain, SSL, email and analytics set up",
      "Hands-on staff training (site or system)",
      "Short how-to videos and a written guide",
    ],
    duration: "Launch day",
    icon: Sparkles,
  },
  {
    step: "05",
    title: "Support & growth",
    description:
      "Monthly care keeps things fast and secure. When you're ready for more, we add bookings, SEO or a second outlet.",
    points: [
      "WhatsApp and phone support",
      "Monthly report with real numbers",
      "Roadmap for the next improvement",
    ],
    duration: "Ongoing",
    icon: Wrench,
  },
];

export type Package = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  note?: string;
};

export const websitePackages: Package[] = [
  {
    name: "Starter site",
    price: "₹14,999",
    description:
      "For a new shop, clinic or studio that needs a clean, credible presence online.",
    features: [
      "3-page mobile-first website",
      "Contact form, click-to-call & WhatsApp",
      "Google Maps, timings and directions",
      "Basic on-page SEO",
      "Free SSL and contact email",
      "1 revision round",
      "Launch in 7 working days",
      "30 days of post-launch support",
    ],
    cta: "Start with Starter",
    note: "Domain & hosting included for the first year.",
  },
  {
    name: "Growth site",
    price: "₹29,999",
    description:
      "For local businesses ready to be found on Google and turn visitors into enquiries.",
    features: [
      "Up to 7 custom-designed pages",
      "Menu, gallery or service catalogue",
      "Booking / enquiry funnel",
      "Local SEO and Google Business Profile setup",
      "Analytics and call tracking",
      "Speed and mobile optimisation",
      "3 revision rounds",
      "Launch in 10–14 working days",
      "60 days of post-launch support",
    ],
    cta: "Choose Growth",
    popular: true,
    note: "Most chosen by cafes, clinics and service businesses.",
  },
  {
    name: "Custom platform",
    price: "From ₹59,999",
    description:
      "For bookings, payments or a customer portal that needs to work exactly your way.",
    features: [
      "Customer accounts and logins",
      "Online payments and invoices",
      "Custom dashboard or admin panel",
      "Integrations (CRM, POS, WhatsApp API)",
      "Multi-location support",
      "Dedicated project manager",
      "Documented handover and training",
      "Priority support SLA",
    ],
    cta: "Request a quote",
    note: "Scoped and priced after a discovery call.",
  },
];

export const systemPlans: Package[] = [
  {
    name: "Essential",
    price: "₹1,499",
    period: "/month",
    description: "One outlet, everything you need to bill and serve faster.",
    features: [
      "1 outlet, unlimited orders",
      "QR digital menu",
      "Order taking and billing",
      "GST invoices and daily summary",
      "Up to 3 staff logins",
      "Email and WhatsApp support",
    ],
    cta: "Start with Essential",
    note: "One-time setup ₹4,999 · 14-day free trial.",
  },
  {
    name: "Growth",
    price: "₹2,999",
    period: "/month",
    description: "The full floor: tables, reservations, inventory and reports.",
    features: [
      "Everything in Essential",
      "Table and reservation management",
      "Kitchen order tickets (KOT printer)",
      "Inventory and recipe costing",
      "Up to 10 staff logins with roles",
      "WhatsApp bills and receipts",
      "Priority phone support",
    ],
    cta: "Choose Growth",
    popular: true,
    note: "Setup ₹7,999 — waived on annual billing.",
  },
  {
    name: "Multi-outlet",
    price: "Custom",
    description: "For groups running two or more cafes or restaurants.",
    features: [
      "Unlimited outlets and menus",
      "Central dashboard and consolidated reports",
      "Per-outlet pricing and permissions",
      "API access and data export",
      "On-site staff training",
      "Named account manager",
    ],
    cta: "Talk to us",
    note: "Priced per outlet, billed annually.",
  },
];

export const addOns = [
  { name: "Extra outlet", price: "₹699 / outlet / month" },
  { name: "On-site staff training", price: "₹1,999 per visit" },
  { name: "Logo & brand kit", price: "₹4,999 one-time" },
  { name: "Menu photography (half day)", price: "₹2,999" },
  { name: "Website content writing", price: "₹499 per page" },
  { name: "Extra language (Hindi / Marathi)", price: "₹3,999" },
];

export const stats = [
  { value: "40+", label: "Local businesses launched" },
  { value: "12,000+", label: "Orders processed every month" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "7 days", label: "Average time to launch" },
];

export const clientNames = [
  "Cafe Aroma",
  "Sunrise Dental",
  "GreenLeaf Organics",
  "Urban Cuts",
  "Hotel Shreyas",
  "Bloom Fitness",
];

export type CaseStudy = {
  name: string;
  category: string;
  location: string;
  summary: string;
  results: string[];
  accent: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    name: "Cafe Aroma",
    category: "Cafe & restaurant system",
    location: "Baner, Pune",
    summary:
      "A 42-seat cafe running QR menus, table service and billing on one screen — with the owner checking sales from home.",
    results: [
      "38% more repeat orders in 90 days",
      "Billing time down to about 40 seconds",
      "Zero menu reprints since launch",
    ],
    accent: "from-amber-500 to-orange-600",
    tags: ["QR menu", "Billing", "Tables", "Reports"],
  },
  {
    name: "Sunrise Dental Clinic",
    category: "Website + local SEO",
    location: "Wakad, Pune",
    summary:
      "Rebuilt around appointment booking instead of a digital brochure, with the Google profile properly set up.",
    results: [
      "2.4× more appointment calls",
      "Top 3 for “dentist in Wakad”",
      "22 new patients a month on average",
    ],
    accent: "from-sky-500 to-blue-700",
    tags: ["Website", "Bookings", "Local SEO"],
  },
  {
    name: "GreenLeaf Organics",
    category: "Website + online ordering",
    location: "Kothrud, Pune",
    summary:
      "A small organic store that wanted to sell beyond its street — now takes WhatsApp and online orders daily.",
    results: [
      "₹1.2 lakh in online sales in month one",
      "62% of orders arrive via WhatsApp",
      "Loads in under one second",
    ],
    accent: "from-emerald-500 to-teal-700",
    tags: ["Website", "Payments", "WhatsApp"],
  },
];

export const testimonials = [
  {
    quote:
      "We stopped juggling three different apps. Orders, tables and bills are on one screen, and my staff picked it up in a single day.",
    name: "Rohan Deshmukh",
    role: "Owner, Cafe Aroma",
    location: "Baner, Pune",
    initials: "RD",
  },
  {
    quote:
      "Our old website looked fine but never brought patients. Apsollutions rebuilt it around bookings and the phone started ringing within a month.",
    name: "Dr. Anjali Kulkarni",
    role: "Sunrise Dental Clinic",
    location: "Wakad, Pune",
    initials: "AK",
  },
  {
    quote:
      "They explained everything in plain language, delivered in nine days and still answer my messages months later. That's rare.",
    name: "Imran Shaikh",
    role: "Owner, Urban Cuts",
    location: "Kothrud, Pune",
    initials: "IS",
  },
  {
    quote:
      "The daily sales report is the first thing I check with my morning tea. I finally know which dishes actually make money.",
    name: "Sneha Patil",
    role: "Co-founder, Hotel Shreyas",
    location: "FC Road, Pune",
    initials: "SP",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How long does a website take?",
    answer:
      "A Starter site goes live in about 7 working days, and a Growth site in 10–14 working days. Custom platforms are scoped separately. The biggest variable is content — if your photos and text are ready, we can move quickly.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your business details, logo (or we can design one), a few good photos, your services or menu, and 30 minutes for a call. We write the first draft of the content for you and you correct it.",
  },
  {
    question: "Do I own the website and the data?",
    answer:
      "Yes. The domain is registered in your name, the code and content are handed over at launch, and your restaurant data can be exported at any time. You are never locked in.",
  },
  {
    question: "How do payments work?",
    answer:
      "Websites are 50% to begin and 50% at launch. The restaurant system is billed monthly or annually, with a small one-time setup fee and a 14-day free trial. Everything is invoiced with GST.",
  },
  {
    question: "Will the restaurant system work if my internet drops?",
    answer:
      "Yes. The order screen and billing keep working offline on the same device, and everything syncs automatically when the connection returns.",
  },
  {
    question: "Can you work with my existing website or menu app?",
    answer:
      "Often, yes. We can improve an existing site, migrate your menu and customers from another system, or connect your current POS where an API is available. We'll tell you honestly if starting fresh is cheaper.",
  },
  {
    question: "Do you provide training and support?",
    answer:
      "Every project includes a training session, short how-to videos and a written guide. Websites get 30–60 days of included support; care plans and system subscriptions continue after that.",
  },
  {
    question: "Do you work outside Pune?",
    answer:
      "Yes. We work remotely with businesses across India and have done on-site installations in Pune, Mumbai and Nashik. Training and setup can be done over video call if you prefer.",
  },
  {
    question: "Who writes the content and takes the photos?",
    answer:
      "We can do both. Content writing is ₹499 per page and includes SEO-friendly copy. Menu or product photography can be added as a half-day session.",
  },
  {
    question: "What happens if I want changes after launch?",
    answer:
      "Small text, price and photo changes are covered by your care plan. Bigger additions are quoted as a fixed mini-project, so you always know the cost before we start.",
  },
];

export const values = [
  {
    title: "Small business first",
    description:
      "We price and scope for shops, clinics and cafes — not enterprises. If something isn't worth your money, we say so.",
    icon: Store,
  },
  {
    title: "Plain language",
    description:
      "No jargon, no 40-page decks. You'll always know what you're paying for, what happens next and when it will be ready.",
    icon: Sparkles,
  },
  {
    title: "Measurable results",
    description:
      "Calls, enquiries, bookings, repeat orders. We set the number we're trying to move before we start building.",
    icon: BarChart3,
  },
  {
    title: "Long-term partnership",
    description:
      "Most of our clients stay for years. We answer messages, fix small things and grow with you instead of disappearing after launch.",
    icon: Users,
  },
];

export const differentiators = [
  {
    title: "One team for both",
    description:
      "Your website and your restaurant system are built by the same people, so the menu, bookings and branding actually match.",
    icon: MonitorSmartphone,
  },
  {
    title: "Fixed prices, fixed dates",
    description:
      "You approve the scope and the amount before we start. No hourly billing surprises at the end.",
    icon: IndianRupee,
  },
  {
    title: "Built for slow phones",
    description:
      "Every site is tested on budget Android phones and patchy 4G, because that's what most of your customers use.",
    icon: Smartphone,
  },
  {
    title: "You can edit it yourself",
    description:
      "Menu prices, timings and photos are yours to change in a simple dashboard — training included.",
    icon: ChefHat,
  },
  {
    title: "Local support",
    description:
      "Call or WhatsApp us in English, Hindi or Marathi. Real people in Pune, not a ticket queue.",
    icon: BellRing,
  },
  {
    title: "Ready to grow",
    description:
      "Start with a site, add bookings, online ordering or a second outlet whenever you're ready.",
    icon: Truck,
  },
];

export const integrations = [
  "Razorpay",
  "UPI",
  "WhatsApp Business",
  "Google Business Profile",
  "Zomato / Swiggy (menu sync)",
  "Tally",
  "Thermal printers",
  "QR scanners",
];

export const demoRestaurant = {
  name: "Cafe Aroma",
  location: "Baner, Pune",
  tagline: "Coffee, breakfast & small plates",
};

export const aboutTimeline = [
  {
    year: "2021",
    title: "Started with one cafe",
    description:
      "A friend's cafe was losing orders in a paper notebook. We built a simple order screen for them and it never went back.",
  },
  {
    year: "2022",
    title: "Websites for local businesses",
    description:
      "Word spread to the shops nearby. We started building fast, honest websites for clinics, salons and stores.",
  },
  {
    year: "2023",
    title: "The system grew up",
    description:
      "Tables, reservations, inventory and reports were added with feedback from 12 restaurants using it every day.",
  },
  {
    year: "2024",
    title: "40+ businesses",
    description:
      "A small team in Pune now supports cafes, clinics and stores across Maharashtra and beyond.",
  },
];

export const team = [
  {
    name: "Aditya Pawar",
    role: "Founder & product lead",
    bio: "Talks to every client, writes the scope and keeps an eye on the numbers that matter.",
    initials: "AP",
  },
  {
    name: "Priya Nair",
    role: "Design & front-end",
    bio: "Turns messy menus and brochures into clean pages that load fast on a ₹8,000 phone.",
    initials: "PN",
  },
  {
    name: "Sameer Joshi",
    role: "Systems & support",
    bio: "Installs printers, trains staff and answers the 9 pm “how do I void a bill?” messages.",
    initials: "SJ",
  },
];

export const trustBadges = [
  { label: "GST registered", icon: ShieldCheck },
  { label: "Fixed-price projects", icon: IndianRupee },
  { label: "Local support in Pune", icon: MapPin },
  { label: "14-day free trial", icon: Sparkles },
];
