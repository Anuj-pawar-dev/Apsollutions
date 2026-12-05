import { chromium } from "playwright";
import fs from "node:fs";

const out = "/tmp/shots";
fs.mkdirSync(out, { recursive: true });
const errors = [];

const browser = await chromium.launch();

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`[console] ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));

const pages = [
  ["home", "/"],
  ["services", "/services"],
  ["restaurant", "/restaurant-system"],
  ["pricing", "/pricing"],
  ["work", "/work"],
  ["about", "/about"],
  ["contact", "/contact"],
  ["demo", "/demo"],
  ["privacy", "/privacy"],
  ["404", "/this-page-does-not-exist"],
];

for (const [name, path] of pages) {
  await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${out}/${name}-desktop.png`, fullPage: true });
  console.log(`${name}: ${await page.title()}`);
}

// Demo interactions
await page.goto("http://localhost:3000/demo", { waitUntil: "networkidle" });
await page.getByRole("tab", { name: /Orders/ }).click();
await page.getByRole("button", { name: "New order" }).click();
await page.getByLabel("Add one Cappuccino").click();
await page.getByLabel("Add one Butter Croissant").click();
await page.getByRole("button", { name: /Send to kitchen/ }).click();
await page.waitForTimeout(600);
const newOrder = await page.getByText("Order #1047 sent to the kitchen").count();
await page.screenshot({ path: `${out}/demo-orders-action.png`, fullPage: true });

await page.getByRole("tab", { name: /Tables/ }).click();
await page.getByRole("button", { name: /T2/ }).click();
await page.getByRole("button", { name: "Seat guests" }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/demo-tables-action.png`, fullPage: true });

await page.getByRole("tab", { name: /Menu/ }).click();
await page.getByRole("switch", { name: /Cappuccino in stock/ }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/demo-menu-action.png`, fullPage: true });

// Mobile
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
});
const mobilePage = await mobile.newPage();
for (const [name, path] of [["home", "/"], ["demo", "/demo"], ["pricing", "/pricing"], ["contact", "/contact"]]) {
  await mobilePage.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
  await mobilePage.screenshot({ path: `${out}/${name}-mobile.png`, fullPage: true });
}

// Mobile menu open
await mobilePage.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await mobilePage.getByRole("button", { name: "Open menu" }).click();
await mobilePage.waitForTimeout(400);
await mobilePage.screenshot({ path: `${out}/home-mobile-menu.png` });

console.log("new order toast visible:", newOrder);
console.log("errors:", errors.length ? errors : "none");

await browser.close();
