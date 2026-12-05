import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Apsollutions collects, uses and protects the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      updated="5 December 2026"
      intro="We collect as little as possible. This page explains what happens to the information you send us, in plain English."
      sections={[
        {
          heading: "What we collect",
          body: (
            <>
              <p>
                When you submit the enquiry form, we receive the details you
                type: your name, phone number, optional email and business name,
                the service and budget range you select, and your message.
              </p>
              <p>
                We also collect anonymous usage statistics — pages visited,
                approximate location by city, device type and referral source —
                to understand which parts of the site are useful. We do not
                collect sensitive personal data.
              </p>
            </>
          ),
        },
        {
          heading: "Why we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and prepare a quote.</li>
              <li>To deliver and support a project you have engaged us for.</li>
              <li>To send invoices and service updates you have asked for.</li>
              <li>To improve the website based on aggregated, anonymous usage.</li>
            </ul>
          ),
        },
        {
          heading: "Who can see it",
          body: (
            <p>
              Only the Apsollutions team working on your enquiry or project.
              We use reputable service providers for hosting, email and
              analytics, who process data on our behalf. We never sell your data
              and we do not share it for advertising.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              Enquiries that do not become projects are deleted within 12
              months. Client project records and invoices are kept for as long
              as required for tax and support purposes. You can ask us to delete
              your enquiry sooner at any time.
            </p>
          ),
        },
        {
          heading: "Cookies",
          body: (
            <p>
              This site uses essential cookies needed for it to function. If you
              enable analytics, we use privacy-friendly analytics that do not
              track you across other websites. You can block cookies in your
              browser without losing access to the site.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask us for a copy of the information we hold about you,
              ask us to correct it, or ask us to delete it. Email{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and we
              will respond within 30 days.
            </p>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <p>
              If this policy changes in a meaningful way, we will update the date
              at the top of this page and, where appropriate, tell active clients
              by email.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about privacy can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
              <a href={`tel:${siteConfig.phoneHref}`}>
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
