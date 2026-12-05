import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Clock,
  CreditCard,
  HardDrive,
  MessageCircle,
  MonitorSmartphone,
  PlayCircle,
  Printer,
  QrCode,
  Quote,
  Smartphone,
  Star,
  Tablet,
  TrendingUp,
  Wifi,
  X,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { DashboardPreview } from "@/components/home/dashboard-preview";
import { PackageCard } from "@/components/package-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Badge, ButtonLink, SectionHeading } from "@/components/ui";
import { systemFeatures, systemPlans, demoRestaurant } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cafe & restaurant management system",
  description:
    "QR menus, table management, kitchen tickets, GST billing, inventory and reports in one simple system. Built for Indian cafes and restaurants. 14-day free trial.",
  alternates: { canonical: "/restaurant-system" },
};

const beforeAfter = {
  before: [
    "Orders written on slips that get lost",
    "Waiters shouting across the floor",
    "Reprinting menus every time a price changes",
    "No idea which dish actually makes money",
    "Bills added on a calculator at closing time",
    "Everything stops when the internet drops",
  ],
  after: [
    "Orders punched once, visible everywhere",
    "Tables, courses and bills tracked in real time",
    "Prices and stock updated in seconds",
    "Best sellers and margins in a daily report",
    "GST bill and UPI payment in about 40 seconds",
    "Billing keeps working offline, syncs later",
  ],
};

const rollout = [
  {
    day: "Day 0",
    title: "We import your menu",
    description:
      "Send photos or a PDF of your menu. We build it, add photos, prices, categories and taxes.",
    icon: QrCode,
  },
  {
    day: "Day 1",
    title: "Setup & hardware",
    description:
      "Outlet, tables, staff roles and printers configured. We test a real bill end to end.",
    icon: Printer,
  },
  {
    day: "Day 2",
    title: "Staff training",
    description:
      "A hands-on session on your own devices — order, edit, split, void and print.",
    icon: Tablet,
  },
  {
    day: "Day 3",
    title: "Go live with support",
    description:
      "We stay on call through your first service and fix anything that comes up.",
    icon: TrendingUp,
  },
];

const systemFaqs = [
  {
    question: "What happens if the internet goes down mid-service?",
    answer:
      "The order screen, tables and billing keep running on the device that has already loaded the app. Orders queue locally and sync automatically when the connection returns. You can keep taking cash and UPI payments offline.",
  },
  {
    question: "Where does the system run? Do I need new hardware?",
    answer:
      "It runs in any modern browser on the Android tablet, laptop or phone you already own. For printed bills you'll need a thermal printer (58 mm or 80 mm); we can supply and configure one for ₹4,999 if you don't have it.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Typically three working days: menu import, configuration, training and go-live. Multi-outlet groups take about a week. You can start the free trial before any payment.",
  },
  {
    question: "Can I move my existing menu and customer data?",
    answer:
      "Yes. We import menus from Excel, PDFs or photos, and migrate items, prices and customer lists from most popular billing apps. Your data is exportable at any time.",
  },
  {
    question: "Do the bills include GST?",
    answer:
      "Yes. You can configure 5% or 18% GST, service charge, discounts and rounding. Every bill gets a sequential number and a GST summary appears in your daily report.",
  },
  {
    question: "Can staff see only what they need?",
    answer:
      "Yes. Roles control access — captains take orders, cashiers bill, managers see reports. Every void, discount and refund is logged with the staff member's name.",
  },
];

const hardware = [
  { label: "58 / 80 mm thermal printers", icon: Printer },
  { label: "Kitchen order printers", icon: Printer },
  { label: "Android tablets & phones", icon: Tablet },
  { label: "Windows laptops", icon: MonitorSmartphone },
  { label: "QR standees & table cards", icon: QrCode },
  { label: "UPI & card machines", icon: CreditCard },
  { label: "Offline mode", icon: Wifi },
  { label: "WhatsApp receipts", icon: MessageCircle },
];

export default function RestaurantSystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Restaurant & cafe system"
        title={
          <>
            Run your cafe from{" "}
            <span className="gradient-text">one calm screen.</span>
          </>
        }
        description="Menus, QR ordering, tables, kitchen tickets, GST bills, stock and reports — designed with 12 working restaurants, not in a boardroom."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Start a 14-day free trial
            </ButtonLink>
            <ButtonLink href="/demo" size="lg" variant="secondary">
              <PlayCircle className="size-5 text-brand-600" aria-hidden />
              Try the demo
            </ButtonLink>
          </>
        }
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {[
            "Works offline",
            "GST invoices",
            "No card required",
            "Free menu setup",
          ].map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-ink-600"
            >
              <Check className="size-3.5 text-emerald-600" strokeWidth={3} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Before / after */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="The shift"
              title="From paper slips to a quiet, running floor."
              description="Most systems fail because they were built for a head office. This one was built for a Tuesday lunch rush."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-rose-100 bg-rose-50/40 p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                    <X className="size-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-ink-900">
                    Before Apsollutions
                  </h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {beforeAfter.before.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="mt-0.5 size-4 shrink-0 text-rose-400" aria-hidden />
                      <span className="text-sm leading-relaxed text-ink-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="h-full rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-ink-900">
                    With Apsollutions
                  </h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {beforeAfter.after.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-emerald-600"
                        strokeWidth={3}
                        aria-hidden
                      />
                      <span className="text-sm leading-relaxed text-ink-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Product view */}
      <section className="relative overflow-hidden border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 mask-fade-b" />
        <div className="container-x relative">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <Badge>
                <MonitorSmartphone className="size-3.5" aria-hidden />
                The dashboard
              </Badge>
              <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
                Everything the owner needs at 9 pm.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-500 sm:text-base">
                What sold today, which table is still open, how much went out in
                discounts and what needs reordering tomorrow. No spreadsheet, no
                asking the cashier.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Sales, orders and average bill updated live",
                  "Best sellers and slow movers by day, week and month",
                  "Voids, discounts and refunds logged by staff name",
                  "Menu and prices editable from your phone",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-600">
                    <span className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <Check className="size-2.5" strokeWidth={3.5} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/demo" size="md">
                  Open the interactive demo
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href="/contact" size="md" variant="secondary">
                  Start free trial
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <DashboardPreview compact />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Features"
              title="Built for the whole day, not just the bill."
              description="Nine things that matter in a real cafe or restaurant. Everything else is optional noise."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {systemFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 50}>
                <div className="group h-full rounded-2xl border border-ink-200 bg-white p-5 transition-all duration-300 hover:border-brand-200 hover:shadow-[0_20px_40px_-28px_rgba(37,99,235,0.4)]">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <feature.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-ink-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rollout */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Go live in 3 days"
              title="We do the boring part."
              description="You don't need to prepare a spreadsheet, hire a consultant or close the cafe. Send us your menu — we'll take it from there."
            />
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rollout.map((step, index) => (
              <Reveal key={step.day} delay={index * 80} as="li">
                <div className="relative h-full rounded-2xl border border-ink-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
                      {step.day}
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-lg bg-ink-50 text-ink-500">
                      <step.icon className="size-4" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-400">
            <Clock className="size-3.5" aria-hidden />
            Average setup time across our last 10 restaurants: 2.6 working days.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white py-20 sm:py-24" id="plans">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="System pricing"
              title="Simple monthly plans."
              description="No per-order fees, no commission on sales and no charge for adding a new menu item. Cancel any time."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {systemPlans.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 80} className={pkg.popular ? "md:-mt-3" : ""}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ink-400">
            All plans include free menu setup, unlimited orders, and data export.
            Prices exclusive of GST.
          </p>
        </div>
      </section>

      {/* Social proof + hardware */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <div className="rounded-2xl border border-ink-200 bg-white p-7 sm:p-9">
              <div className="flex gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-4 fill-current"
                    aria-hidden
                  />
                ))}
              </div>
              <Quote className="mt-5 size-7 text-brand-100" aria-hidden />
              <blockquote className="mt-3 text-lg leading-relaxed text-ink-800">
                “We were writing orders on pads and losing track of tables during
                the Sunday rush. Now the floor runs itself and I can see the day&apos;s
                numbers before I leave.”
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand-600 bg-gradient-to-br from-brand-600 to-brand-800 text-xs font-semibold text-white">
                  RD
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    Rohan Deshmukh
                  </p>
                  <p className="text-xs text-ink-400">
                    Owner, {demoRestaurant.name} · {demoRestaurant.location}
                  </p>
                </div>
              </div>
              <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-ink-100 pt-5 sm:grid-cols-4">
                {[
                  ["38%", "repeat orders"],
                  ["40 sec", "avg. billing"],
                  ["12k+", "orders / month"],
                  ["99.9%", "uptime"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-[10px] text-ink-400">{label}</dt>
                    <dd className="text-base font-semibold text-ink-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Hardware & integrations"
              align="left"
              title="Works with what you already have."
              description="No proprietary terminals or dongles. Use your existing tablet, laptop and printer — or ask us to source them."
            />
            <ul className="mt-6 grid grid-cols-2 gap-2.5">
              {hardware.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-[11.5px] font-medium text-ink-600"
                >
                  <item.icon className="size-4 shrink-0 text-brand-600" aria-hidden />
                  {item.label}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-100 bg-amber-50/60 px-4 py-3 text-[11.5px] leading-relaxed text-amber-900">
              <HardDrive className="mt-0.5 size-4 shrink-0" aria-hidden />
              We supply and configure 80 mm thermal printers for ₹4,999 including
              one year of warranty — or use your own if it supports ESC/POS.
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-ink-400">
              <Smartphone className="size-4" aria-hidden />
              Runs on any Android, iOS, Windows or macOS browser.
              <CalendarCheck className="ml-2 size-4" aria-hidden />
              Booking integrations available.
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="System questions"
              align="left"
              title="Before you switch, you probably want to know…"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              We&apos;ve migrated restaurants from notebooks, Excel and three
              different apps. If your setup is unusual, we&apos;ll say whether the
              system fits before you pay anything.
            </p>
            <ButtonLink href="/contact" size="md" className="mt-6" withArrow>
              Ask us anything
            </ButtonLink>
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={systemFaqs} />
          </Reveal>
        </div>
      </section>

      <div className="pt-4">
        <CtaBand
          title="See it working with your own menu."
          description="Send us your menu and we'll set up a private trial outlet with your dishes, prices and tables before your first payment."
        />
      </div>
    </>
  );
}
