/**
 * Single source of truth for business details.
 * Replace the placeholder values below with your real information and the
 * whole site (header, footer, contact page, WhatsApp links, metadata) updates.
 */
export const siteConfig = {
  name: "Apsollutions",
  legalName: "Apsollutions",
  url: "https://apsollutions.in",
  copyrightYear: 2026,
  tagline: "Websites and software that grow local businesses",
  description:
    "Apsollutions builds fast, mobile-first websites for local businesses and a complete cafe & restaurant management system for orders, tables, menu and billing.",

  email: "support.apsollutions@gmail.com",
  phoneDisplay: "+91 9021664163",
  phoneHref: "+919021664163",
  whatsappNumber: "919021664163",
  whatsappMessage:
    "Hi Apsollutions, I'd like to discuss my business website.",

  location: {
    city: "Nagpur",
    state: "Maharashtra",
    country: "India",
  },
  hours: "Mon – Sat · 10:00 am – 7:00 pm IST",
  responseTime: "within 10 working hours",

  social: [
    { label: "Instagram", href: "https://www.instagram.com/apsollutions?lqvp=ZDR4Mjhvbm40bzFi" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;

export const locationLabel = `${siteConfig.location.city}, ${siteConfig.location.state}`;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Restaurant System", href: "/restaurant-system" },
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;
