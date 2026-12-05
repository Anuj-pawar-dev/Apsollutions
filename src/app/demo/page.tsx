import type { Metadata } from "next";
import { ArrowRight, CalendarCheck, Receipt, ShieldCheck, Utensils } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { RestaurantDemo } from "@/components/demo/restaurant-demo";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Live demo — cafe & restaurant system",
  description:
    "Try the Apsollutions restaurant system in your browser: take an order, update the menu, manage tables and settle a bill. No signup required.",
  alternates: { canonical: "/demo" },
};

const thingsToTry = [
  {
    title: "Take an order",
    description:
      "Open Orders → New order, pick a table and add items. Watch it appear in the live list.",
    icon: Utensils,
  },
  {
    title: "86 an item",
    description:
      "In Menu, switch off “Grilled Sandwich”. It disappears from the order screen instantly.",
    icon: ShieldCheck,
  },
  {
    title: "Seat a walk-in",
    description:
      "In Tables, select a free table and hit “Seat guests” — or seat an upcoming reservation.",
    icon: CalendarCheck,
  },
  {
    title: "Settle a bill",
    description:
      "Move an order to Paid or settle a table. Sales and averages update on the overview.",
    icon: Receipt,
  },
];

export default function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Live demo"
        title={
          <>
            Poke around.{" "}
            <span className="gradient-text">You can&apos;t break anything.</span>
          </>
        }
        description="This is the real order screen, loaded with a sample cafe. Change a price, take an order, move a table. Nothing is saved and no signup is needed."
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Book a guided demo
            </ButtonLink>
            <ButtonLink href="/restaurant-system" size="lg" variant="secondary">
              See all features
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="container-x">
          <Reveal>
            <RestaurantDemo />
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {thingsToTry.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-ink-200 bg-white p-4"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <item.icon className="size-4" aria-hidden />
                </span>
                <h2 className="mt-3 text-[13px] font-semibold text-ink-900">
                  {item.title}
                </h2>
                <p className="mt-1 text-[11.5px] leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border border-ink-200 bg-ink-50/60 px-4 py-3 sm:flex-row">
            <p className="text-[12px] text-ink-500">
              <span className="font-semibold text-ink-800">A note on data:</span>{" "}
              this demo runs entirely in your browser. Your real outlet gets its
              own private workspace, staff roles and daily backups.
            </p>
            <ButtonLink href="/contact" size="sm" variant="secondary" className="shrink-0 bg-white">
              Start a 14-day trial
              <ArrowRight className="size-3.5" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title="Like it with your own menu?"
        description="Send us your menu and we'll set up a private trial outlet — your dishes, prices, tables and taxes — before you pay anything."
      />
    </>
  );
}
