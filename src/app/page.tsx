import { Hero } from "@/components/home/hero";
import { TrustMarquee } from "@/components/home/trust-marquee";
import { ServicesSection } from "@/components/home/services-section";
import { SystemSection } from "@/components/home/system-section";
import { WhySection } from "@/components/home/why-section";
import { ProcessSection } from "@/components/home/process-section";
import { WorkSection } from "@/components/home/work-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { PricingSection } from "@/components/home/pricing-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaBand } from "@/components/cta-band";
import { siteConfig } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phoneHref,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location.city,
    addressRegion: siteConfig.location.state,
    addressCountry: "IN",
  },
  areaServed: "Nagpur, Maharashtra, India",
  openingHours: "Mo-Sa 10:00-19:00",
  knowsAbout: [
    "Website development",
    "Local SEO",
    "Restaurant management software",
    "QR menu systems",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <TrustMarquee />
      <ServicesSection />
      <SystemSection />
      <WhySection />
      <ProcessSection />
      <WorkSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
