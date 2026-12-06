import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply to website projects, care plans and restaurant system subscriptions from Apsollutions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of service"
      updated="5 December 2026"
      intro="These are the ground rules for working together. Each project also has a written proposal, and if the two ever conflict, the signed proposal wins."
      sections={[
        {
          heading: "Quotes and scope",
          body: (
            <p>
              Every project begins with a written proposal listing what is
              included, the delivery date and the fixed price. Work outside that
              scope is quoted separately and only begins after you approve it.
              Estimates for custom work are indicative until scoped.
            </p>
          ),
        },
        {
          heading: "Payments",
          body: (
            <ul>
              <li>
                Website projects: 50% to begin, 50% before launch. Invoices are
                due within 7 days.
              </li>
              <li>
                Restaurant system: billed monthly or annually in advance, plus a
                one-time setup fee where applicable.
              </li>
              <li>
                Care plans and subscriptions may be cancelled with 30 days&apos;
                notice; fees already paid are not refunded pro-rata.
              </li>
              <li>
                All prices are exclusive of applicable taxes unless stated
                otherwise.
              </li>
            </ul>
          ),
        },
        {
          heading: "Timelines",
          body: (
            <p>
              Delivery dates assume that content, feedback and approvals are
              provided promptly. If material is delayed by more than 14 days, we
              may reschedule the launch and, for projects delayed beyond 60 days,
              close the project with work completed invoiced.
            </p>
          ),
        },
        {
          heading: "Your responsibilities",
          body: (
            <ul>
              <li>Provide accurate business information, menus and pricing.</li>
              <li>Ensure you have rights to any logos, photos or text you supply.</li>
              <li>Respond to review requests within a reasonable time.</li>
              <li>
                Use the restaurant system lawfully and keep staff logins secure.
              </li>
            </ul>
          ),
        },
        {
          heading: "Ownership",
          body: (
            <p>
              On full payment, you own the website design, content and the domain
              registered in your name. We retain ownership of our underlying
              tools, components and the restaurant platform, and grant you a
              non-exclusive licence to use them for the duration of your
              subscription. Your business data can be exported at any time.
            </p>
          ),
        },
        {
          heading: "Support and availability",
          body: (
            <p>
              Included support periods are stated in each package. We aim for
              99.9% uptime for the restaurant system, excluding scheduled
              maintenance and outages caused by third-party providers. Urgent
              issues are prioritised; response times are targets, not guarantees.
            </p>
          ),
        },
        {
          heading: "Cancellation",
          body: (
            <p>
              You may cancel a project before work begins for a full refund of
              any advance. After work begins, the advance covers work completed
              and is non-refundable. Subscriptions can be cancelled any time and
              remain active until the end of the paid period.
            </p>
          ),
        },
        {
          heading: "Liability",
          body: (
            <p>
              We are not liable for indirect or consequential losses, including
              lost profits or lost data, except where the law requires otherwise.
              Our total liability for any claim is limited to the fees paid for
              the affected service in the previous three months.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India, with courts in Nagpur,
              Maharashtra having exclusive jurisdiction. Questions can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
