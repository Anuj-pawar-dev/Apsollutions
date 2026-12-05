import type { Metadata } from "next";
import { Check, Quote } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { aboutTimeline, stats, team, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Apsollutions",
  description:
    "Apsollutions is a small website and software studio in Nagpur, building practical digital tools for local businesses since 2021.",
  alternates: { canonical: "/about" },
};

const tools = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Razorpay",
  "WhatsApp Business API",
  "Google Analytics",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A small Nagpur team,{" "}
            <span className="gradient-text">allergic to fluff.</span>
          </>
        }
        description="We started because a friend's cafe was losing orders on paper slips. Four years later we build websites and software for 40+ local businesses — still with the same test: does it make the owner's day easier?"
        actions={
          <>
            <ButtonLink href="/contact" size="lg" withArrow>
              Talk to us
            </ButtonLink>
            <ButtonLink href="/work" size="lg" variant="secondary">
              See our work
            </ButtonLink>
          </>
        }
      />

      {/* Story + timeline */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Our story"
              align="left"
              title="Built in a cafe, not a coworking brochure."
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-500 sm:text-[15px]">
              <p>
                In 2021, a friend who ran a 42-seat cafe in Baner asked for
                help. His waiters were writing orders on pads, the kitchen was
                shouting for tickets, and every month ended with a calculator
                and an argument about missing bills. We built a simple order
                screen over a weekend. It never went back to paper.
              </p>
              <p>
                Word spread to the shops around him — a dentist, a salon, an
                organic store. They all had the same problem in different
                clothes: a website that looked fine but brought no customers,
                or no website at all, and software designed for chains with a
                head office.
              </p>
              <p>
                Today Apsollutions is a five-person team working out of Nagpur. We
                do two things properly: the website that makes a local business
                look and feel credible, and the system that runs its counter.
                We keep the client list small on purpose, so the person who
                built your site is still the person who answers your message.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                "Founded in 2021",
                "40+ businesses",
                "Nagpur, Maharashtra",
                "GST registered",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-[11px] font-medium text-ink-600"
                >
                  <Check className="size-3.5 text-emerald-600" strokeWidth={3} aria-hidden />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-ink-200 bg-ink-50/50 p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                How we got here
              </p>
              <ol className="mt-6 space-y-6">
                {aboutTimeline.map((item, index) => (
                  <li key={item.year} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-600 font-mono text-[10px] font-semibold text-white shadow-sm">
                        {item.year}
                      </span>
                      {index < aboutTimeline.length - 1 ? (
                        <span className="mt-1 w-px flex-1 bg-ink-200" />
                      ) : null}
                    </div>
                    <div className="pb-1">
                      <h3 className="text-sm font-semibold text-ink-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="border-y border-ink-100 bg-brand-950 py-16 sm:py-20">
        <div className="container-narrow text-center">
          <Quote className="mx-auto size-8 text-brand-500" aria-hidden />
          <p className="mt-5 text-xl leading-relaxed font-medium text-white sm:text-2xl">
            “A local business shouldn&apos;t need an agency, a marketing degree
            and a monthly retainer just to look credible online.”
          </p>
          <p className="mt-5 text-sm text-brand-200">
            Aditya Pawar, Founder
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="What we believe"
              title="Four rules we don't break."
              description="They're not framed on the wall, but they decide how we quote, build and support."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="flex h-full gap-4 rounded-2xl border border-ink-200 bg-white p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <value.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink-900">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-ink-100 bg-ink-50/60 py-14">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-ink-900">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs text-ink-500">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="The team"
              title="Small enough to know your name."
              description="No account managers, no hand-offs. The people below are the ones who build, launch and support your project."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <Reveal key={member.name} delay={index * 70}>
                <div className="h-full rounded-2xl border border-ink-200 bg-white p-6">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-600 bg-gradient-to-br from-brand-600 to-brand-800 text-base font-semibold text-white">
                    {member.initials}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink-900">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-brand-600">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
                    {member.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-ink-400">
            Plus a designer and two developers who prefer not to be photographed.
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="border-t border-ink-100 bg-ink-50/60 py-14">
        <div className="container-x">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
            Tools we build with
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="text-sm font-semibold tracking-tight text-ink-400"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 sm:pt-24">
        <CtaBand
          title="Come say hello."
          description="Whether you need a new website, a restaurant system or a second opinion on a quote, the first conversation is free and jargon-free."
        />
      </div>
    </>
  );
}
