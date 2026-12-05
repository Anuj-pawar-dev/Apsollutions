import type { Metadata } from "next";
import {
  BarChart3,
  Camera,
  Check,
  Gauge,
  GraduationCap,
  LineChart,
  MapPin,
  MessageSquareText,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PackageCard } from "@/components/package-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import {
  Badge,
  ButtonLink,
  CheckItem,
  SectionHeading,
} from "@/components/ui";
import { addOns, faqs, websitePackages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Website development for local businesses",
  description:
    "Mobile-first websites, local SEO and care plans for local businesses. Fixed prices, launched in 7–14 days, built by Apsollutions in Nagpur.",
  alternates: { canonical: "/services" },
};

const inclusions = [
  {
    title: "Mobile-first design",
    description: "Designed on a phone first, because that's where your customers are.",
    icon: Smartphone,
  },
  {
    title: "Loads in under 2 seconds",
    description: "Compressed images, clean code and a CDN — tested on slow 4G.",
    icon: Gauge,
  },
  {
    title: "On-page SEO",
    description: "Titles, descriptions, headings, schema and clean URLs done properly.",
    icon: Search,
  },
  {
    title: "Analytics & Search Console",
    description: "See visitors, calls and enquiries in plain-language reports.",
    icon: BarChart3,
  },
  {
    title: "SSL, backups & uptime",
    description: "Secure by default, backed up weekly and monitored every minute.",
    icon: ShieldCheck,
  },
  {
    title: "Training & handover",
    description: "A walkthrough, short videos and a written guide — no black boxes.",
    icon: GraduationCap,
  },
];

const seoDeliverables = [
  "Google Business Profile setup, categories and service areas",
  "20+ local directory listings with consistent name, address and phone",
  "Location and service pages written for how people actually search",
  "Review collection kit — QR card, WhatsApp template and reply drafts",
  "Monthly Google post, photo refresh and ranking report",
  "Call, direction and website-click tracking",
];

const carePlans = [
  {
    name: "Care",
    price: "₹999",
    description: "Keep the site online, secure and up to date.",
    features: [
      "Managed hosting and SSL",
      "Weekly automated backups",
      "Core and plugin security updates",
      "30 minutes of content changes a month",
      "Uptime monitoring",
      "Email support within 48 hours",
    ],
  },
  {
    name: "Care+",
    price: "₹1,999",
    description: "For businesses actively using the site to win work.",
    features: [
      "Everything in Care",
      "2 hours of design or content changes a month",
      "Monthly Google Business Profile post",
      "Quarterly speed and SEO audit",
      "Priority WhatsApp support, same working day",
      "Quarterly 30-minute strategy call",
    ],
    popular: true,
  },
];

const serviceFaqs = [
  faqs[0],
  faqs[1],
  faqs[2],
  faqs[5],
  faqs[8],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Website services"
        title={
          <>
            A website that works as hard as{" "}
            <span className="gradient-text">you do.</span>
          </>
        }
        description="Everything a local business needs online — the site, the Google profile, the reviews and the maintenance — handled by one team that picks up the phone."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Book a free consultation
            </ButtonLink>
            <ButtonLink href="/pricing" size="lg" variant="secondary">
              See pricing
            </ButtonLink>
          </>
        }
      >
        <ul className="mt-8 flex flex-wrap gap-2">
          {[
            "Fixed price",
            "7–14 day launch",
            "Domain & hosting included",
            "You own everything",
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

      {/* What's included */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="In every project"
              title="The basics we refuse to skip."
              description="These aren't paid add-ons. They're part of every site we ship, whether you choose the smallest package or the largest."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="flex h-full gap-4 rounded-2xl border border-ink-200 bg-white p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24" id="packages">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Website packages"
              title="Pick a starting point. We'll tell you if it's wrong."
              description="If your needs are smaller, we'll say so. If they're bigger, we'll quote honestly after a short call."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {websitePackages.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 80} className={pkg.popular ? "md:-mt-3" : ""}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ink-400">
            All prices exclusive of GST. Domain and hosting included for the first
            year. Additional pages ₹2,499 each.
          </p>
        </div>
      </section>

      {/* Local SEO */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Badge>
              <MapPin className="size-3.5" aria-hidden />
              Local SEO
            </Badge>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              Be the business that shows up first.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-500 sm:text-base">
              When someone searches “dentist near me” or “best coffee in Baner”,
              Google shows three local businesses. Getting into that map pack is
              usually worth more than any advertising for a local shop.
            </p>
            <ul className="mt-6 space-y-3">
              {seoDeliverables.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <div className="mt-7 rounded-xl border border-ink-200 bg-ink-50/70 p-5">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-semibold text-ink-900">₹4,999</span>
                <span className="text-sm text-ink-500">/month · 3-month minimum</span>
              </div>
              <p className="mt-1 text-xs text-ink-400">
                One-time audit and setup ₹2,499 if you prefer to go month by
                month. Existing site? No problem.
              </p>
            </div>
            <ButtonLink href="/contact" size="md" className="mt-6" withArrow>
              Get a free local SEO check
            </ButtonLink>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white card-shadow">
              <div className="border-b border-ink-100 bg-ink-50/70 px-5 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                  Google — “dentist near me”
                </p>
              </div>
              <div className="space-y-3 p-5">
                {[
                  {
                    name: "Sunrise Dental Clinic",
                    rating: "4.9 (128)",
                    tag: "Open · 1.2 km",
                    top: true,
                  },
                  {
                    name: "Smile Care Studio",
                    rating: "4.6 (74)",
                    tag: "Open · 2.4 km",
                  },
                  {
                    name: "City Dental Works",
                    rating: "4.4 (52)",
                    tag: "Closes 8 pm",
                  },
                ].map((result, index) => (
                  <div
                    key={result.name}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                      result.top
                        ? "border-brand-200 bg-brand-50/60"
                        : "border-ink-100"
                    }`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-semibold text-brand-700 ring-1 ring-ink-100">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                        {result.name}
                        {result.top ? (
                          <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
                        ) : null}
                      </p>
                      <p className="text-[11px] text-ink-400">
                        {result.rating} · {result.tag}
                      </p>
                      <div className="mt-2 flex gap-1.5">
                        <span className="rounded bg-white px-2 py-0.5 text-[9px] font-medium text-brand-700 ring-1 ring-brand-100">
                          Call
                        </span>
                        <span className="rounded bg-white px-2 py-0.5 text-[9px] font-medium text-ink-500 ring-1 ring-ink-100">
                          Directions
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 divide-x divide-ink-100 border-t border-ink-100 bg-ink-50/40 text-center">
                {[
                  { value: "+112%", label: "Calls in 90 days" },
                  { value: "Top 3", label: "Map pack" },
                  { value: "38", label: "New reviews" },
                ].map((metric) => (
                  <div key={metric.label} className="px-2 py-3">
                    <p className="text-sm font-semibold text-ink-900">
                      {metric.value}
                    </p>
                    <p className="text-[9px] text-ink-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-[11px] text-ink-400">
              Illustrative report from a local clinic client. Results vary by
              category and competition.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Care plans */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Care & support"
              title="Launch day is the start, not the finish."
              description="Software needs updates, content needs changing and things occasionally break. Our care plans handle it for less than a coffee a day."
            />
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {carePlans.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 80}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${
                    plan.popular
                      ? "border-brand-600 bg-white ring-4 ring-brand-600/10"
                      : "border-ink-200 bg-white"
                  }`}
                >
                  {plan.popular ? (
                    <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Recommended
                    </span>
                  ) : null}
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-base font-semibold text-ink-900">
                      {plan.name}
                    </h3>
                    <p className="text-2xl font-semibold text-ink-900">
                      {plan.price}
                      <span className="text-xs font-normal text-ink-400">
                        /month
                      </span>
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-ink-500">{plan.description}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <CheckItem key={feature}>{feature}</CheckItem>
                    ))}
                  </ul>
                  <ButtonLink
                    href="/contact"
                    variant={plan.popular ? "primary" : "secondary"}
                    className="mt-6 w-full"
                  >
                    Choose {plan.name}
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-center text-xs text-ink-400">
            No lock-in. Cancel with 30 days&apos; notice. Emergency fixes outside
            a plan are billed at ₹750 per issue.
          </p>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Add-ons"
                  align="left"
                  title="Extras, only if you need them."
                  description="Bundled into a package where possible, quoted separately when they're not."
                />
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    { label: "Photography", icon: Camera },
                    { label: "Content writing", icon: MessageSquareText },
                    { label: "Analytics setup", icon: LineChart },
                    { label: "Maintenance", icon: Wrench },
                    { label: "Google posts", icon: Sparkles },
                  ].map((item) => (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-[11px] font-medium text-ink-600"
                    >
                      <item.icon className="size-3.5 text-brand-600" aria-hidden />
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-ink-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-ink-50 text-[11px] uppercase tracking-wider text-ink-600">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Add-on</th>
                      <th className="px-5 py-3 text-right font-semibold">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {addOns.map((item) => (
                      <tr key={item.name} className="bg-white">
                        <td className="px-5 py-3.5 text-ink-700">{item.name}</td>
                        <td className="px-5 py-3.5 text-right font-medium text-ink-900">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink-100 bg-ink-50/60 py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Good to know"
              align="left"
              title="Questions we hear most."
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              Still unclear on something? Call us — there&apos;s no sales script
              waiting on the other end.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={serviceFaqs} />
          </Reveal>
        </div>
      </section>

      <div className="pt-20 sm:pt-24">
        <CtaBand
          title="Not sure which package fits?"
          description="Send us your business name and what you do. We'll reply with an honest recommendation and a fixed quote — usually within a day."
        />
      </div>
    </>
  );
}
