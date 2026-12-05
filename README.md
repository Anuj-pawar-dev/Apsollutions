<<<<<<< HEAD
# Apsollutions

Marketing website for **Apsollutions** — websites for local businesses and a cafe/restaurant management system — plus a fully interactive demo of the restaurant dashboard.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**.

---

## What's inside

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, services, restaurant system, process, work, testimonials, pricing preview, FAQ |
| `/services` | Website services, packages, local SEO, care plans, add-ons |
| `/restaurant-system` | Product page: features, before/after, 3-day rollout, plans, hardware |
| `/demo` | Interactive dashboard — overview, orders, menu, tables (all client-side) |
| `/pricing` | Packages, comparison table, system plans, add-ons, terms |
| `/work` | Three case studies plus a smaller project list |
| `/about` | Story, timeline, values, team |
| `/contact` | Validated enquiry form, direct contact channels, next steps |
| `/privacy`, `/terms` | Plain-language legal pages |
| `/api/enquiry` | Validates form submissions and forwards them to a webhook |

Also included: responsive header/mobile menu, sitemap, robots.txt, 404 page, local-business JSON-LD, branded favicon.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production checks:

```bash
npx tsc --noEmit
npx eslint .
npm run build
npm start
```

## Editing your content

Everything marketing-related lives in two files:

- **`src/lib/site.ts`** — business name, phone, WhatsApp number, email, city, hours, social links, site URL, copyright year.
- **`src/lib/content.ts`** — services, system features, process steps, packages and prices, add-ons, stats, case studies, testimonials, FAQs, team, values.

The demo's sample data is in `src/components/demo/demo-data.ts` (menu, orders, tables, reservations).

Colours, fonts and shared styling live in `src/app/globals.css` (Tailwind v4 `@theme` tokens).

## Contact form

Out of the box the form validates, then falls back to **email + WhatsApp** with the message pre-filled — no backend account needed.

To deliver enquiries straight to an inbox, point `ENQUIRY_WEBHOOK_URL` at any endpoint that accepts JSON (Formspree, Zapier, Make, n8n, a Google Apps Script web app, or your own handler):

```bash
cp .env.example .env.local
# then set ENQUIRY_WEBHOOK_URL
```

The API route sends `name`, `business`, `phone`, `email`, `service`, `budget`, `message`, `source` and `submittedAt`. If your endpoint requires a bearer token, set `ENQUIRY_WEBHOOK_SECRET`.

## Deploy

Deploys as-is on Vercel (recommended) or any Node host (`npm run build && npm start`). All marketing pages are prerendered; only `/api/enquiry` runs on demand.

1. Add your domain in the host dashboard.
2. Update `siteConfig.url` in `src/lib/site.ts` to the real domain.
3. Add the webhook environment variable if you want inbox delivery.

## Replace before launch

The site is fully built but uses placeholder business content. Swap these:

- [ ] Phone, WhatsApp number and email in `src/lib/site.ts`
- [ ] Social media links (currently point to the platforms' home pages)
- [ ] Domain in `siteConfig.url` (used in metadata and sitemap)
- [ ] Prices and package inclusions in `src/lib/content.ts`
- [ ] Client names, case studies, testimonials and their metrics (all illustrative)
- [ ] Team names and photos/initials
- [ ] GST number, legal entity name and legal page review
- [ ] Demo restaurant name/location if you want it to match a real client
- [ ] Google Analytics / Search Console IDs if you want tracking

No street address is displayed anywhere by design; the footer and contact page show the city only.

## Notes

- Demo data is fictional and stored in React state — refreshing resets it. Nothing is sent to a server.
- All illustrations, dashboard previews and case study visuals are CSS/SVG; there are no image assets to optimise or license.
- Animations respect `prefers-reduced-motion`.

# Apsollutions
>>>>>>> origin/main
