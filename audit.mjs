import { chromium } from "playwright";

const base = "http://localhost:3000";
const routes = ["/", "/services", "/restaurant-system", "/pricing", "/work", "/about", "/contact", "/demo", "/privacy", "/terms"];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 820, height: 1080 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch();
const problems = [];

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push(`${viewport.name} console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => problems.push(`${viewport.name} pageerror: ${err.message}`));
  page.on("response", (res) => {
    if (res.status() >= 400) problems.push(`${viewport.name} HTTP ${res.status()} ${res.url()}`);
  });

  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "networkidle" });
    const audit = await page.evaluate(() => {
      const doc = document.documentElement;
      const overflowX = doc.scrollWidth - window.innerWidth;
      const unnamed = [];
      document.querySelectorAll("button, a, input, select, textarea").forEach((el) => {
        if (!(el instanceof HTMLElement)) return;
        if (el.getAttribute("aria-hidden") === "true" || el.closest("[aria-hidden='true']")) return;
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") return;
        const text = (el.textContent ?? "").trim();
        const name =
          text ||
          el.getAttribute("aria-label") ||
          el.getAttribute("title") ||
          (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA"
            ? document.querySelector(`label[for="${el.id}"]`)?.textContent
            : "") ||
          el.getAttribute("placeholder");
        if (!name) unnamed.push(`${el.tagName}.${el.className?.toString().slice(0, 40)}`);
      });
      return { overflowX, unnamed };
    });
    if (audit.overflowX > 1) {
      problems.push(`${viewport.name} ${route}: horizontal overflow ${audit.overflowX}px`);
    }
    if (audit.unnamed.length) {
      problems.push(`${viewport.name} ${route}: unnamed controls ${audit.unnamed.join(", ")}`);
    }
  }
  await context.close();
}

// Link check
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const seen = new Set();
const broken = [];
for (const route of routes) {
  await page.goto(base + route, { waitUntil: "networkidle" });
  const links = await page.$$eval("a[href]", (anchors) =>
    anchors.map((a) => a.getAttribute("href")).filter(Boolean),
  );
  for (const link of links) {
    if (!link.startsWith("/") || link.startsWith("/#")) continue;
    if (seen.has(link)) continue;
    seen.add(link);
    const res = await page.request.get(base + link);
    if (res.status() >= 400) broken.push(`${link} -> ${res.status()}`);
  }
}
if (broken.length) problems.push(`broken links: ${broken.join(", ")}`);

console.log(problems.length ? problems.join("\n") : "AUDIT CLEAN");
await browser.close();
