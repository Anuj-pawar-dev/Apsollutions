import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { faqs } from "@/lib/content";
import { locationLabel, siteConfig, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Apsollutions",
  description:
    "Book a free consultation about your website or cafe management system. Call, WhatsApp or email Apsollutions in Nagpur — we reply within 12 working hours.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Call us",
    value: siteConfig.phoneDisplay,
    detail: "Mon–Sat, 10 am – 7 pm",
    href: `tel:${siteConfig.phoneHref}`,
    icon: Phone,
    accent: "bg-brand-50 text-brand-700",
  },
  {
    label: "WhatsApp",
    value: "Chat with a real person",
    detail: "Usually replies within a few hours",
    href: whatsappHref,
    icon: MessageCircle,
    accent: "bg-emerald-50 text-emerald-700",
    external: true,
  },
  {
    label: "Email",
    value: siteConfig.email,
    detail: `Replies ${siteConfig.responseTime}`,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    accent: "bg-ink-100 text-ink-700",
  },
];

const nextSteps = [
  {
    title: "We reply",
    description:
      "A real reply from the person who would build your project — not an automated sequence.",
  },
  {
    title: "Short call",
    description:
      "30 minutes to understand the business, the customers and what success looks like.",
  },
  {
    title: "Fixed proposal",
    description:
      "Scope, timeline and price in writing within 48 hours. No pressure to sign.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you&apos;re{" "}
            <span className="gradient-text">trying to fix.</span>
          </>
        }
        description="A new website, a cafe system, or a second opinion on a quote you already have. Send a message or call — the first conversation is free and jargon-free."
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:gap-12">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={60}>
              <div className="rounded-2xl border border-ink-200 bg-ink-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                  Direct lines
                </p>
                <ul className="mt-4 space-y-3">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-3.5 transition-colors hover:border-brand-200"
                      >
                        <span
                          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${channel.accent}`}
                        >
                          <channel.icon className="size-4" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-medium uppercase tracking-wider text-ink-400">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[13px] font-semibold text-ink-900 group-hover:text-brand-700">
                            {channel.value}
                          </span>
                          <span className="block text-[11px] text-ink-400">
                            {channel.detail}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-2xl border border-ink-200 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <MapPin className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-wider text-ink-400">
                      Based in
                    </p>
                    <p className="text-[13px] font-semibold text-ink-900">
                      {locationLabel}, India
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-ink-500">
                  We work remotely with businesses across India and meet local
                  clients in Nagpur by appointment. Calls, WhatsApp and screen
                  sharing cover everything else.
                </p>
                <div className="mt-3 flex items-center gap-1.5 border-t border-ink-100 pt-3 text-[11px] text-ink-400">
                  <Clock className="size-3.5" aria-hidden />
                  {siteConfig.hours}
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <p className="text-sm font-semibold text-ink-900">
                  Want to see it first?
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-500">
                  Click through the restaurant system demo before you talk to
                  anyone. It runs on sample data, right in your browser.
                </p>
                <ButtonLink
                  href="/demo"
                  size="sm"
                  variant="secondary"
                  className="mt-3 w-full bg-white"
                >
                  <PlayCircle className="size-4 text-brand-600" aria-hidden />
                  Open the demo
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-16">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-3">
            {nextSteps.map((step, index) => (
              <div key={step.title} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Before you write"
              align="left"
              title="Quick answers."
              description="Three things most people ask in the first message."
            />
            <div className="mt-6 rounded-xl border border-ink-200 bg-white p-4 text-[12px] leading-relaxed text-ink-500">
              <p className="font-semibold text-ink-800">Prefer to visit?</p>
              <p className="mt-1">
                We&apos;re based in Nagpur and happy to meet by appointment. Call
                ahead so we can give you our full attention.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={[faqs[1], faqs[2], faqs[3]]} />
          </Reveal>
        </div>
      </section>

      <div className="pb-4">
        <CtaBand
          title="One message is all it takes."
          description="Tell us the business and the problem. We'll tell you what we'd do, what it costs and how long it takes."
        />
      </div>
    </>
  );
}
