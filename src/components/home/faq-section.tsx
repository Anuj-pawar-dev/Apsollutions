import { MessageCircle, Phone } from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui";
import { faqs } from "@/lib/content";
import { siteConfig, whatsappHref } from "@/lib/site";

export function FaqSection() {
  return (
    <section className="bg-white py-20 sm:py-24" id="faq">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            Questions
          </p>
          <h2 className="text-3xl font-semibold text-ink-900 sm:text-4xl">
            The things people ask before starting.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-500">
            If your question isn&apos;t here, message us on WhatsApp — you&apos;ll
            usually get a reply from a real person within a few hours.
          </p>

          <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-50/70 p-5">
            <p className="text-sm font-semibold text-ink-900">
              Still unsure where to start?
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
              Send a one-line description of your business. We&apos;ll tell you
              what you need — and what you don&apos;t.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp us
              </a>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-ink-800 transition-colors hover:bg-ink-50"
              >
                <Phone className="size-4 text-brand-600" aria-hidden />
                {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>

          <ButtonLink href="/contact" variant="ghost" size="md" className="mt-5 px-0" withArrow>
            See all contact options
          </ButtonLink>
        </Reveal>

        <Reveal delay={100}>
          <FaqAccordion items={faqs.slice(0, 7)} />
        </Reveal>
      </div>
    </section>
  );
}
