/**
 * Screenshots a page of the running dev server, for design review.
 *
 *   node scripts/shot.ts <path> [width=390] [out=.trix/shots/<name>.png] [--full] [--dark]
 *
 * Example: node scripts/shot.ts /cars 390 --full
 * Uses the installed Google Chrome through playwright-core.
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const [path = "/", widthArg = "390", outArg] = args.filter(
  (a) => !a.startsWith("--"),
);
const width = Number(widthArg);
const base = process.env.DEV_URL ?? "http://localhost:4321";
const name = `${path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home"}-${width}${flags.has("--dark") ? "-dark" : ""}`;
const out = outArg ?? `.trix/shots/${name}.png`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width, height: width < 768 ? 844 : 900 },
  deviceScaleFactor: width < 768 ? 2 : 1,
  colorScheme: flags.has("--dark") ? "dark" : "light",
});
if (flags.has("--dark"))
  await page.addInitScript(() => localStorage.setItem("trix-mode", "dark"));
await page.goto(base + path, { waitUntil: "networkidle" });
// Reveal animations: show everything at once for the capture.
await page.addStyleTag({
  content:
    "*{animation:none!important;transition:none!important} [data-reveal],[data-animate]>*{opacity:1!important;transform:none!important;translate:none!important}",
});
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  scrollTo(0, 0);
});
await page.waitForTimeout(300);
mkdirSync(dirname(out), { recursive: true });
await page.screenshot({ path: out, fullPage: flags.has("--full") });
await browser.close();
console.log(out);
