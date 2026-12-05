import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const routes = ["/", "/services", "/restaurant-system", "/pricing", "/contact", "/demo", "/about", "/work"];
const seen = new Set();

for (const route of routes) {
  await page.goto("http://localhost:3000" + route, { waitUntil: "networkidle" });
  const offenders = await page.evaluate(() => {
    const parse = (color) => {
      const m = color.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const [r, g, b, a = 1] = m[1].split(",").map(Number);
      return { r, g, b, a };
    };
    const lum = ({ r, g, b }) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => {
      const l1 = Math.max(lum(a), lum(b));
      const l2 = Math.min(lum(a), lum(b));
      return (l1 + 0.05) / (l2 + 0.05);
    };
    const bgOf = (el) => {
      let node = el;
      while (node) {
        const bg = parse(getComputedStyle(node).backgroundColor);
        if (bg && bg.a > 0.6) return bg;
        node = node.parentElement;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    const results = [];
    document.querySelectorAll("p,span,a,li,h1,h2,h3,h4,button,label,dt,dd,th,td").forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      if (!el.textContent?.trim() || el.children.length > 0) return;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) < 0.9) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const fg = parse(style.color);
      if (!fg) return;
      const bg = bgOf(el);
      const size = parseFloat(style.fontSize);
      const bold = Number(style.fontWeight) >= 600;
      const large = size >= 24 || (bold && size >= 18.66);
      const r = ratio(fg, bg);
      const min = large ? 3 : 4.5;
      if (r < min) {
        results.push({
          text: el.textContent.trim().slice(0, 42),
          cls: (el.className || "").toString().slice(0, 90),
          ratio: Number(r.toFixed(2)),
          size,
          tag: el.tagName,
        });
      }
    });
    return results.slice(0, 40);
  });
  offenders.forEach((o) => {
    const key = o.cls;
    if (seen.has(key)) return;
    seen.add(key);
    console.log(`${route} | ${o.ratio} | ${o.size}px | ${o.tag} | ${o.cls} | ${o.text}`);
  });
}
console.log("done");
await browser.close();
