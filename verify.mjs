import { chromium } from "playwright";

const base = "http://localhost:3000";
const browser = await chromium.launch();
const results = [];
const check = (name, passed, detail = "") =>
  results.push(`${passed ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);

const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));

// 1. Scroll reveal
await page.goto(base + "/", { waitUntil: "networkidle" });
const reveal = page.locator(".reveal").first();
await reveal.scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
const opacity = await reveal.evaluate((el) => getComputedStyle(el).opacity);
check("reveal becomes visible on scroll", Number(opacity) > 0.9, `opacity=${opacity}`);

// 2. Demo order lifecycle
await page.goto(base + "/demo", { waitUntil: "networkidle" });
const salesBefore = await page
  .getByText("Sales today")
  .locator("..")
  .locator("..")
  .locator("p")
  .nth(1)
  .textContent();

await page.getByRole("tab", { name: /Orders/ }).click();
await page.getByRole("button", { name: "New order" }).click();
await page.getByLabel("Add one Cappuccino").click();
await page.getByLabel("Add one Butter Croissant").click();
await page.getByRole("button", { name: /Send to kitchen/ }).click();
await page.waitForTimeout(400);
const createdToast = await page.getByText(/Order #1047 sent to the kitchen/).count();
check("create new order", createdToast > 0);

const row = page.locator("tr", { hasText: "#1047" });
await row.getByRole("button", { name: "Send to kitchen" }).click();
await page.waitForTimeout(250);
await row.getByRole("button", { name: "Mark served" }).click();
await page.waitForTimeout(250);
await row.getByRole("button", { name: "Collect payment" }).click();
await page.waitForTimeout(300);
const paidToast = await page.getByText(/Payment received/).count();
check("advance order through to payment", paidToast > 0);

await page.getByRole("tab", { name: /Overview/ }).click();
await page.waitForTimeout(300);
const salesAfter = await page
  .getByText("Sales today")
  .locator("..")
  .locator("..")
  .locator("p")
  .nth(1)
  .textContent();
check(
  "sales update after payment",
  Boolean(salesBefore && salesAfter && salesBefore !== salesAfter),
  `${salesBefore} → ${salesAfter}`,
);
await page.screenshot({ path: "/tmp/shots/demo-overview-after.png", fullPage: true });

// 3. Menu stock toggle removes item from order builder
await page.getByRole("tab", { name: /Menu/ }).click();
await page.getByRole("switch", { name: /Cappuccino in stock/ }).click();
await page.getByRole("tab", { name: /Orders/ }).click();
await page.getByRole("button", { name: "New order" }).click();
await page.waitForTimeout(3500);
const cappuccinoVisible = await page.getByText("Cappuccino", { exact: true }).count();
check("out-of-stock item hidden in order builder", cappuccinoVisible === 0, `matches=${cappuccinoVisible}`);

// 4. Tables: seat a free table
await page.getByRole("tab", { name: /Tables/ }).click();
await page.getByRole("button", { name: /^T2/ }).click();
await page.getByRole("button", { name: "Seat guests" }).click();
await page.waitForTimeout(300);
const seated = await page.getByText("T2 seated", { exact: false }).count();
check("seat a table", seated > 0);

// 5. Contact form validation + fallback
await page.goto(base + "/contact", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Send enquiry" }).click();
await page.waitForTimeout(200);
const validation = await page.getByText("Please enter your name.").count();
check("contact validation", validation > 0);

await page.getByLabel(/Your name/).fill("Rohan Deshmukh");
await page.getByLabel(/Phone/).fill("+91 98765 43210");
await page.getByLabel(/What are you trying to fix/).fill("We need a QR menu and billing system for our cafe in Kothrud.");
await page.getByRole("button", { name: "Send enquiry" }).click();
await page.waitForTimeout(700);
const fallback = await page.getByText("Your details are ready", { exact: false }).count();
const mailto = await page.getByRole("link", { name: /Open email/ }).getAttribute("href");
check("contact fallback shown when delivery unconfigured", fallback > 0);
check("fallback prefills email", Boolean(mailto?.includes("Rohan")));
await page.screenshot({ path: "/tmp/shots/contact-fallback.png", fullPage: true });

// 6. Mobile nav
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const m = await mobile.newPage();
await m.goto(base + "/", { waitUntil: "networkidle" });
await m.getByRole("button", { name: "Open menu" }).click();
await m.waitForTimeout(250);
const mobileLink = m.locator("#mobile-menu a[href='/restaurant-system']");
const menuVisible = await mobileLink.isVisible();
check("mobile menu opens", menuVisible);
await m.keyboard.press("Escape");
await m.waitForTimeout(300);
const menuClosed = !(await mobileLink.isVisible());
check("mobile menu closes on Escape", menuClosed);

check("no page errors", errors.length === 0, errors.join(" | "));
console.log(results.join("\n"));
await browser.close();
