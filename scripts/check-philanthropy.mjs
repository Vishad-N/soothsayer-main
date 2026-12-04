/* Playwright check of /philanthropy against the site theme. Run `npm start -- -p 3100` first.
   Usage: node scripts/check-philanthropy.mjs [baseUrl]. Uses the playwright-core that ships with
   @playwright/cli (set PLAYWRIGHT_CORE to its path if it lives elsewhere). */
import { createRequire } from "node:module";
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || `${process.env.APPDATA}/npm/node_modules/@playwright/cli/node_modules/playwright-core`);
const BASE = process.argv[2] || "http://localhost:3100";
const results = [];
const ok = (name, pass, note = "") => { results.push({ name, pass, note }); console.log(pass ? "PASS" : "FAIL", name, note); };

/* Playwright's own download may not match this playwright-core, so fall back to the newest Chromium
   already cached in %LOCALAPPDATA%\ms-playwright (set CHROMIUM_PATH to choose another). */
function cachedChromium() {
  const root = join(process.env.LOCALAPPDATA || join(homedir(), ".cache"), "ms-playwright");
  if (!existsSync(root)) return undefined;
  const dirs = readdirSync(root).filter((d) => /^chromium-\d+$/.test(d)).sort((a, b) => parseInt(b.slice(9)) - parseInt(a.slice(9)));
  for (const d of dirs) for (const exe of ["chrome-win64/chrome.exe", "chrome-linux/chrome", "chrome-mac/Chromium.app/Contents/MacOS/Chromium"]) {
    const f = join(root, d, exe); if (existsSync(f)) return f;
  }
}
const executablePath = process.env.CHROMIUM_PATH || cachedChromium();
const browser = await chromium.launch(executablePath ? { executablePath } : {});
for (const [label, vp] of [["desktop-1366x650", { width: 1366, height: 650 }], ["phone-375x740", { width: 375, height: 740 }], ["wide-1440x900", { width: 1440, height: 900 }], ["small-320x640", { width: 320, height: 640 }]]) {
  const page = await browser.newPage({ viewport: vp });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  const bad = [];
  page.on("response", (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
  const res = await page.goto(`${BASE}/philanthropy`, { waitUntil: "networkidle" });
  ok(`${label}: status 200`, res.status() === 200);
  ok(`${label}: one h1 "Philanthropy"`, (await page.locator("h1").allInnerTexts()).join() === "Philanthropy");
  ok(`${label}: no sideways scroll`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  /* theme rule: headline, intro and main button on the first screen */
  const first = await page.evaluate(() => {
    const r = (s) => document.querySelector(s)?.getBoundingClientRect();
    return { h1: r(".ph h1"), lede: r(".ph .lede"), btn: r(".ph-actions a, .ph-actions button"), vh: innerHeight, header: r("header") };
  });
  ok(`${label}: headline, intro and button on first screen`, first.h1 && first.lede && first.btn && first.btn.bottom <= first.vh, `button bottom ${Math.round(first.btn?.bottom)} of ${first.vh}`);
  ok(`${label}: header does not cover the headline`, !first.header || first.h1.top >= first.header.bottom - 1, `h1 top ${Math.round(first.h1.top)} header bottom ${Math.round(first.header?.bottom)}`);
  ok(`${label}: both logos load`, await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll(".p-philanthropy img")].filter((i) => /foundation-logo|readmore/.test(i.src));
    imgs.forEach((i) => i.loading === "lazy" && (i.loading = "eager"));
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    return imgs.length === 2 && imgs.every((i) => i.naturalWidth > 0);
  }));
  ok(`${label}: console clean, no failed requests`, errors.length === 0 && bad.length === 0, [...errors, ...bad].join(" | "));
  if (label.startsWith("desktop")) {
    const text = await page.locator(".p-philanthropy").innerText();
    for (const s of ["Soothsayer Foundation", "Environment", "Education", "Healthcare", "Kids Read Now", "160,000", "27,000", "Leib Lure", "STEAM education", "clothing drives", "reusable multi-purpose bag"]) ok(`content has "${s}"`, text.includes(s));
    ok("no spam terms", !/casino|slot gacor|betting|togel|poker|judi/i.test(await page.content()));
    ok("no link, image or form points to the old domain", (await page.locator('a[href*="soothsayeranalytics.com/"], img[src*="soothsayeranalytics.com/"], form[action*="soothsayeranalytics.com/"]').count()) === 0);
    ok("sections use theme surfaces", (await page.locator(".s-white, .s-ink, .s-deep, .s-steel").count()) >= 4);
    const dark = await page.evaluate(() => [...document.querySelectorAll(".s-ink,.s-deep,.s-steel")].map((e) => getComputedStyle(e).backgroundImage !== "none"));
    ok("dark surfaces keep their depth (background-image set)", dark.length > 0 && dark.every(Boolean), `${dark.length} dark sections`);
    ok("fonts: h1 Montserrat, body Satoshi", await page.evaluate(() => getComputedStyle(document.querySelector("h1")).fontFamily.includes("Montserrat") && getComputedStyle(document.querySelector(".phil-plan p")).fontFamily.includes("Satoshi")));
    ok("form present and labelled", (await page.locator("#enquire form").count()) === 1 && (await page.locator("#enquire h2").innerText()) === "Reach Out To Us");
    await page.click('a[href="#enquire"]');
    await page.waitForTimeout(600);
    ok("Reach out button scrolls to the form", await page.evaluate(() => document.querySelector("#enquire").getBoundingClientRect().top < innerHeight));
    ok("canonical and description", (await page.locator('link[rel=canonical]').getAttribute("href")).endsWith("/philanthropy") && (await page.locator('meta[name=description]').getAttribute("content")).includes("Soothsayer Foundation"));
    ok("not noindex", !(await page.locator('meta[name=robots][content*=noindex]').count()));
  }
  await page.screenshot({ path: `migration/shots/philanthropy-${label}-fold.png` });
  await page.screenshot({ path: `migration/shots/philanthropy-${label}-full.png`, fullPage: true });
  await page.close();
}
/* reduced motion still complete */
const rm = await browser.newPage({ viewport: { width: 1366, height: 650 }, reducedMotion: "reduce" });
await rm.goto(`${BASE}/philanthropy`, { waitUntil: "networkidle" });
ok("reduced motion: content visible", await rm.locator(".phil-krn h2").isVisible());
await rm.close();
await browser.close();
const failed = results.filter((r) => !r.pass);
writeFileSync("migration/philanthropy-check.md", `# /philanthropy Playwright check\n\n${results.length - failed.length} of ${results.length} passed.\n\n${results.map((r) => `- ${r.pass ? "PASS" : "**FAIL**"} ${r.name}${r.note ? ` (${r.note})` : ""}`).join("\n")}\n`);
process.exit(failed.length ? 1 : 0);
