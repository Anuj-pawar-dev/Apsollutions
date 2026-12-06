import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { PackageCard } from "@/components/package-card";
import { SectionHeading } from "@/components/ui";
import { websitePackages } from "@/lib/content";

export function PricingSection() {
  return (
    <section className="border-y border-ink-100 bg-ink-50/60 py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Clear packages. No hourly billing."
            description="Every price below is the price you pay. Domain, hosting and SSL are included for the first year on all website packages."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {websitePackages.map((pkg, index) => (
            <Reveal key={pkg.name} delay={index * 80} className={pkg.popular ? "md:-mt-3" : ""}>
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-200 bg-white px-5 py-4 sm:flex-row">
          <p className="text-center text-[13px] text-ink-500 sm:text-left">
            Running a cafe or restaurant? System plans start at{" "}
            <span className="font-semibold text-ink-900">₹1,499/month</span> with
            a 14-day free trial.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            Compare all pricing
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <p className="mt-4 text-center text-[11px] text-ink-400">
          Prices exclusive of applicable taxes. Custom requirements are quoted
          in writing before any work begins.
        </p>
      </div>
    </section>
  );
}
