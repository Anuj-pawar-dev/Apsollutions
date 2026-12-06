import type { Metadata } from "next";
import { Check, Info, Minus, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PackageCard } from "@/components/package-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import {
  addOns,
  faqs,
  systemPlans,
  websitePackages,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing — websites and restaurant system",
  description:
    "Transparent pricing for local business websites (from ₹14,999) and the cafe & restaurant system (from ₹1,499/month). No hourly billing, no hidden charges.",
  alternates: { canonical: "/pricing" },
};

const comparison: {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  custom: string | boolean;
}[] = [
  { feature: "Pages", starter: "3", growth: "Up to 7", custom: "Custom" },
  { feature: "Mobile-first design", starter: true, growth: true, custom: true },
  { feature: "Contact form, call & WhatsApp", starter: true, growth: true, custom: true },
  { feature: "Google Maps & business hours", starter: true, growth: true, custom: true },
  { feature: "Menu, gallery or catalogue", starter: false, growth: true, custom: true },
  { feature: "Booking or enquiry funnel", starter: false, growth: true, custom: true },
  { feature: "Local SEO setup", starter: "Basic", growth: "Full", custom: "Full" },
  { feature: "Google Business Profile", starter: false, growth: true, custom: true },
  { feature: "Analytics & call tracking", starter: false, growth: true, custom: true },
  { feature: "Customer accounts & payments", starter: false, growth: false, custom: true },
  { feature: "Custom admin dashboard", starter: false, growth: false, custom: true },
  { feature: "Revision rounds", starter: "1", growth: "3", custom: "Until approved" },
  { feature: "Delivery time", starter: "7 days", growth: "10–14 days", custom: "Scoped" },
  { feature: "Post-launch support", starter: "30 days", growth: "60 days", custom: "SLA" },
  { feature: "Price", starter: "₹14,999", growth: "₹29,999", custom: "From ₹59,999" },
];

const pricingFaqs = [faqs[0], faqs[2], faqs[3], faqs[8], faqs[9]];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") {
    return <span className="text-[12.5px] font-medium text-ink-700">{value}</span>;
  }
  return value ? (
    <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
      <Check className="size-3" strokeWidth={3} aria-hidden />
    </span>
  ) : (
    <span className="inline-flex size-5 items-center justify-center rounded-full bg-ink-50 text-ink-400">
      <Minus className="size-3" aria-hidden />
    </span>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="The price you see is the price you pay."
        description="No hourly billing, no surprise invoices, no “that's extra” halfway through. Choose a package or tell us what you need and we'll quote it in writing."
        align="center"
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Book a free consultation
            </ButtonLink>
            <ButtonLink href="/demo" size="lg" variant="secondary">
              See the system demo
            </ButtonLink>
          </>
        }
      >
        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2">
          {[
            "Fixed-price quotes",
            "Written invoices",
            "50/50 payment",
            "No lock-in",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-ink-600"
            >
              <ShieldCheck className="size-3.5 text-brand-600" aria-hidden />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Website packages */}
      <section className="bg-white py-20 sm:py-24" id="websites">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Website packages"
              title="One-time projects, built to last."
              description="Domain, hosting and SSL included for the first year. Every package includes training and a written handover."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {websitePackages.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 80} className={pkg.popular ? "md:-mt-3" : ""}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Comparison table */}
        <div className="container-x mt-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-ink-200">
              <div className="overflow-x-auto thin-scroll">
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <thead>
                    <tr className="bg-ink-50/80">
                      <th className="w-2/5 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-ink-400">
                        Compare websites
                      </th>
                      <th className="px-4 py-4 text-sm font-semibold text-ink-900">
                        Starter
                      </th>
                      <th className="bg-brand-50/60 px-4 py-4 text-sm font-semibold text-brand-800">
                        Growth
                      </th>
                      <th className="px-4 py-4 text-sm font-semibold text-ink-900">
                        Custom
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100 bg-white">
                    {comparison.map((row) => (
                      <tr key={row.feature} className="hover:bg-ink-50/40">
                        <th className="px-5 py-3 text-left text-[13px] font-medium text-ink-600">
                          {row.feature}
                        </th>
                        <td className="px-4 py-3">
                          <Cell value={row.starter} />
                        </td>
                        <td className="bg-brand-50/30 px-4 py-3">
                          <Cell value={row.growth} />
                        </td>
                        <td className="px-4 py-3">
                          <Cell value={row.custom} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-400">
              Something missing? Additional pages are ₹2,499 each and extra
              languages ₹3,999. We&apos;ll always confirm in writing first.
            </p>
          </Reveal>
        </div>
      </section>

      {/* System plans */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24" id="system">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Restaurant system"
              title="Monthly plans that don't take a cut."
              description="No commission on sales, no per-order fee, no charge for adding menu items. One flat price per outlet."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {systemPlans.map((pkg, index) => (
              <Reveal key={pkg.name} delay={index * 80} className={pkg.popular ? "md:-mt-3" : ""}>
                <PackageCard pkg={pkg} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 grid gap-3 rounded-2xl border border-ink-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Unlimited orders & bills",
                "Free menu setup & import",
                "Unlimited menu edits",
                "Your data exported any time",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-2 text-[12.5px] text-ink-600"
                >
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                    strokeWidth={3}
                    aria-hidden
                  />
                  {item}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-100 bg-brand-50/50 px-4 py-3 text-xs leading-relaxed text-brand-900">
            <Info className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
            14-day free trial, no card required. Annual billing gives you two
            months free and waives the setup fee.
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-white py-20 sm:py-24" id="add-ons">
        <div className="container-x grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Add-ons"
              align="left"
              title="Paid only when you actually need it."
              description="Most projects don't need any of these. If yours does, you'll see the number before we start."
            />
            <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50/60 p-4 text-xs leading-relaxed text-ink-500">
              <p className="font-semibold text-ink-800">What&apos;s not included</p>
              <p className="mt-1.5">
                Ad spend (Google/Meta), premium stock photos, domain renewal after
                year one (₹900–1,200/year) and third-party subscription fees.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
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
                    <tr key={item.name} className="bg-white hover:bg-ink-50/40">
                      <td className="px-5 py-3.5 text-ink-700">{item.name}</td>
                      <td className="px-5 py-3.5 text-right font-medium text-ink-900">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Payment terms */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-16">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "50% to start, 50% at launch",
                description:
                  "Paid by UPI or bank transfer. The balance is only due once you've seen the finished site.",
              },
              {
                title: "Fixed scope, in writing",
                description:
                  "You approve the proposal before we begin. Extra work is quoted separately — never added silently.",
              },
              {
                title: "A written invoice for everything",
                description:
                  "Every project and subscription is invoiced in writing, with the scope and amount spelled out.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-ink-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-narrow">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing questions"
              title="Straight answers."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10">
              <FaqAccordion items={pricingFaqs} />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Get a fixed quote in 48 hours."
        description="Tell us what you need. If a cheaper, simpler option would do the job, we'll tell you that too."
      />
    </>
  );
}
