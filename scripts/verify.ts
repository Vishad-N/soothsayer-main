/**
 * Checks a production build before it replaces the old site. Run `npm run build` first, then `npm run verify`.
 * It starts the built site, checks it and writes migration/verify.md. It exits with 1 if anything failed.
 */
import { spawn } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";
import { load } from "cheerio";
import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { readCsv, ROOT } from "./lib/source.ts";
import { spamHits } from "./lib/spam.ts";

const PORT = 3217;
const BASE = `http://localhost:${PORT}`;
const SITE = "https://soothsayeranalytics.com";
const SECRET = randomUUID();
const OWN = /^(https?:)?\/\/(www\.)?soothsayeranalytics\.com(?=[/?#]|$)/i;

interface Check { name: string; checked: number; failures: string[] }
const checks: Check[] = [];
function check(name: string) {
  const c: Check = { name, checked: 0, failures: [] };
  checks.push(c);
  return (ok: boolean, failure: string) => { c.checked++; if (!ok) c.failures.push(failure); };
}

const get = (path: string, init?: RequestInit) => fetch(BASE + path, { redirect: "manual", signal: AbortSignal.timeout(60_000), ...init });

async function pooled<T>(items: readonly T[], run: (item: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let item = queue.shift(); item !== undefined; item = queue.shift()) await run(item); }));
}

if (!existsSync(join(ROOT, ".next", "BUILD_ID"))) throw new Error("Run `npm run build` first.");
const server = spawn(process.execPath, [join(ROOT, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT)], {
  cwd: ROOT, stdio: "ignore", env: { ...process.env, SANITY_WEBHOOK_SECRET: SECRET },
});

try {
  for (let i = 0; ; i++) {
    try { await get("/robots.txt"); break; } catch { if (i > 60) throw new Error("The server did not start."); await new Promise((r) => setTimeout(r, 500)); }
  }

  /* ---------- 1. every old address ---------- */
  const rows = readCsv();
  const csv = check("Every address in the CSV answers: 200, or one permanent redirect to a 200 page");
  await pooled(rows, async (row) => {
    const res = await get(row.path);
    if (row.action === "redirect") {
      const to = new URL(res.headers.get("location") ?? "/missing", BASE).pathname;
      const final = res.status === 308 || res.status === 301 ? await get(to) : null;
      csv(Boolean(final) && to === row.target && final!.status === 200, `${row.path}: ${res.status} to ${to} (${final?.status ?? "not permanent"}), expected ${row.target}`);
    } else if (row.action === "copy") {
      const head = Buffer.from(await res.arrayBuffer()).subarray(0, 5).toString();
      csv(res.status === 200 && head === "%PDF-", `${row.path}: ${res.status}, starts "${head}"`);
    } else {
      csv(res.status === 200, `${row.path}: ${res.status}`);
    }
  });

  const counts = check("The CSV holds the expected number of rows for each action");
  for (const [action, expected] of Object.entries({ exists: 5, build: 128, "build-placeholder": 1, redirect: 23, copy: 1 })) {
    const found = rows.filter((r) => r.action === action).length;
    counts(found === expected, `${action}: ${found}, expected ${expected}`);
  }

  const index = check("/index.php addresses arrive in no more than two permanent hops");
  for (const [from, to] of [["/index.php", "/"], ["/index.php/careers", "/careers"], ["/index.php/about-us", "/about"], ["/index.php/blog/deep-learning-demystified", "/blog/deep-learning-demystified"]]) {
    let path = from, hops = 0, res = await get(path);
    while (res.status === 308 && hops < 3) { path = new URL(res.headers.get("location")!, BASE).pathname; res = await get(path); hops++; }
    index(res.status === 200 && path === to && hops >= 1 && hops <= 2, `${from}: ${res.status} at ${path} after ${hops} hops`);
  }

  const missing = check("Unknown addresses return 404");
  for (const path of ["/no-such-page", "/blog/no-such-post", "/case-studies/no-such-study", "/careers/no-such-job", "/events"]) {
    const res = await get(path);
    missing(res.status === 404, `${path}: ${res.status}`);
  }

  /* ---------- 2. read every page ---------- */
  const sitemapXml = await (await get("/sitemap.xml")).text();
  const sitemap = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const paths = [...new Set([
    ...sitemap.map((u) => new URL(u).pathname),
    ...rows.filter((r) => r.action === "build" || r.action === "exists" || r.action === "build-placeholder").map((r) => r.path),
    "/preview/a", "/preview/b",
  ])];

  const pages = new Map<string, { html: string; ids: Set<string> }>();
  await pooled(paths, async (path) => {
    const res = await get(path);
    if (res.status !== 200) return;
    const html = await res.text();
    pages.set(path, { html, ids: new Set(load(html)("[id]").toArray().map((e) => e.attribs.id)) });
  });

  const domain = check("No rendered link, image or form points to soothsayeranalytics.com");
  const heading = check("Each page has exactly one h1");
  const newTab = check("Every new-tab link has rel=\"noopener noreferrer\"");
  const canonical = check("Each page's canonical address is on the production domain");
  const links = new Map<string, string>();
  const assets = new Map<string, string>();

  for (const [path, page] of pages) {
    const $ = load(page.html);
    /* canonical and social tags in <head> are metadata, where the full address belongs */
    $("a[href], area[href], img[src], video[src], source[src], iframe[src], form[action]").each((_, el) => {
      const value = el.attribs.href ?? el.attribs.src ?? el.attribs.action;
      domain(!OWN.test(value), `${path}: ${value}`);
    });
    heading($("h1").length === 1, `${path}: ${$("h1").length}`);
    $("a[target='_blank']").each((_, a) => {
      const rel = a.attribs.rel ?? "";
      newTab(rel.includes("noopener") && rel.includes("noreferrer"), `${path}: ${a.attribs.href} has rel="${rel}"`);
    });
    const tag = $("link[rel='canonical']").attr("href");
    if (!path.startsWith("/preview/")) {
      const want = path === "/" ? [SITE, `${SITE}/`] : [SITE + path];
      canonical(Boolean(tag) && want.includes(tag!), `${path}: ${tag ?? "none"}`);
    }
    $("a[href]").each((_, a) => {
      const href = a.attribs.href;
      if (href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//"))) links.set(href.startsWith("#") ? path + href : href, path);
    });
    $("img[src]").each((_, img) => { if (img.attribs.src.startsWith("/")) assets.set(img.attribs.src, path); });
  }

  /* ---------- 3. internal links and anchors ---------- */
  const internal = check("No internal link or #anchor is broken");
  const answers = new Map<string, number>();
  await pooled([...links], async ([href, from]) => {
    const url = new URL(href, BASE);
    const target = url.pathname;
    let status = pages.has(target) ? 200 : answers.get(target);
    if (status === undefined) {
      const res = await get(target);
      status = res.status;
      answers.set(target, status);
      if (status === 200 && res.headers.get("content-type")?.includes("text/html")) {
        const html = await res.text();
        pages.set(target, { html, ids: new Set(load(html)("[id]").toArray().map((e) => e.attribs.id)) });
      } else await res.body?.cancel();
    }
    if (status !== 200) return internal(false, `${href} on ${from}: ${status}`);
    const anchor = decodeURIComponent(url.hash.slice(1));
    internal(!anchor || Boolean(pages.get(target)?.ids.has(anchor)), `${href} on ${from}: no element with that id`);
  });
  const pictures = check("Every picture on this site loads");
  await pooled([...assets], async ([src, from]) => {
    const res = await get(src);
    await res.body?.cancel();
    pictures(res.status === 200, `${src} on ${from}: ${res.status}`);
  });

  const format = check("Every picture in the project is WebP, apart from the browser icon and one file kept at an old address");
  const KEPT = new Set(["app/icon.png", "public/public/home/assets/img/Soothsayer-Analytics.jpg"]);
  for (const folder of ["app", "public"]) {
    for (const name of readdirSync(join(ROOT, folder), { recursive: true, encoding: "utf8" })) {
      const file = `${folder}/${name.split(sep).join("/")}`;
      if (/\.(jpe?g|png|gif|bmp|tiff?|avif|webp)$/i.test(file)) format(/\.webp$/i.test(file) || KEPT.has(file), file);
    }
  }

  /* ---------- 4. links to other domains ---------- */
  const external = check("The links to other domains are present, with the right target");
  const expect = (page: string, href: string, label: string | null, blank: boolean) => {
    const $ = load(pages.get(page)?.html ?? "");
    const found = $("a").toArray().filter((a) => a.attribs.href === href && (!label || $(a).text().replace(/\s+/g, " ").trim().includes(label)));
    external(found.length > 0 && found.every((a) => (a.attribs.target === "_blank") === blank), `${page}: ${label ?? "card"} to ${href}, ${blank ? "new tab" : "same tab"} (${found.length} found)`);
  };
  expect("/", "https://www.augent.ai/", "Explore AuGENT", true);
  expect("/", "https://www.augent.ai/intelligent-document-processing", "Know More", true);
  expect("/", "https://www.soothsayeranalytics.ai/digital-competency", "Know More", true);
  expect("/", "https://www.soothsayeranalytics.ai/responsible-ai", "Know More", true);
  expect("/augent", "https://www.augent.ai/", "Visit augent.ai", false);
  expect("/", "https://www.youtube.com/watch?v=krfml0ePDzU&list=PL-U2olRYqY_-f_Mnh7leX-ALjyVFzlksx&index=19", "Dr. Soumitra Dutta", true);
  expect("/", "https://www.youtube.com/watch?v=RSIpfbiC8Ug", "Paul Bessire", true);
  expect("/", "https://www.youtube.com/watch?v=esevuq0zR4M&feature=youtu.be", "Julian Morris", true);
  expect("/", "https://www.youtube.com/watch?v=i9s4V7prMOA&feature=youtu.be", "Dr. Lloyd Colegrove", true);
  for (const social of ["https://www.facebook.com/SoothsayerAnalytics", "https://www.instagram.com/soothsayeranalytics", "https://twitter.com/RealDataScience", "https://www.linkedin.com/company/soothsayer-analytics", "https://www.youtube.com/channel/UCnQ4cUNHXj93yftd2PTm74g"]) {
    expect("/", social, null, true);
  }
  const navigation = load(pages.get("/")!.html)("header a").toArray().some((a) => a.attribs.href === "/augent");
  external(navigation, "The AuGENT item in the navigation is not an internal link");

  /* ---------- 5. videos kept from the old pages ---------- */
  const videos = check("Every YouTube video and video file on the old pages is still on its page");
  for (const path of rows.filter((r) => r.action === "build").map((r) => r.path)) {
    const name = path.slice(1).replace(/\//g, "__");
    const file = join(ROOT, "migration", "snapshot", `${name.slice(0, 90)}-${createHash("sha1").update(path).digest("hex").slice(0, 8)}.html`);
    if (!existsSync(file)) continue;
    const old = load(readFileSync(file, "utf8"));
    old("script,style").remove();
    const markup = old("main").html() ?? "";
    const now = pages.get(path)?.html ?? "";
    const live = markup.replace(/<!--[\s\S]*?-->/g, "");
    for (const id of new Set([...live.matchAll(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/g)].map((m) => m[1]))) {
      videos(now.includes(id), `${path}: YouTube ${id}`);
    }
    for (const media of new Set([...live.matchAll(/data-media="[^"]*?(\/public\/home\/assets\/videos\/[^"]+?\.mp4)/g)].map((m) => m[1].replace(/&amp;/g, "&")))) {
      videos(now.replace(/&amp;/g, "&").includes(media), `${path}: file ${media}`);
    }
  }

  /* ---------- 6. nothing unsafe came across ---------- */
  const safe = check("Migrated content has no flagged spam terms, script tags, handlers or script links");
  for (const name of ["caseStudies", "blogPosts", "mediaArticles", "jobs", "pages"]) {
    for (const doc of JSON.parse(readFileSync(join(ROOT, "content", `${name}.json`), "utf8")) as { slug?: string; path?: string }[]) {
      const text = JSON.stringify(doc);
      const found = [...spamHits(text), ...(/<\s*script|<\s*iframe|\bon(error|load|click)\s*=|javascript:/i.test(text) ? ["active content"] : [])];
      safe(!found.length, `${name} ${doc.slug ?? doc.path}: ${found.join(", ")}`);
    }
  }
  const furniture = check("No article body carries the old site's list of other posts");
  for (const name of ["caseStudies", "blogPosts", "mediaArticles"]) {
    for (const doc of JSON.parse(readFileSync(join(ROOT, "content", `${name}.json`), "utf8")) as { slug: string; body: unknown }[]) {
      const text = JSON.stringify(doc.body);
      furniture(!/Read\s?More"|visibility-none/i.test(text), `${name} ${doc.slug}`);
    }
  }
  for (const [path, page] of pages) {
    const $ = load(page.html);
    const text = $("main").text();
    safe(!spamHits(text).length && !$(".prose script, .prose [onerror], .prose [onclick], .prose [onload]").length, `${path} as rendered: ${spamHits(text).join(", ") || "active content"}`);
  }

  /* ---------- 7. search engines ---------- */
  const seo = check("The sitemap and robots.txt use the production domain and list every public page");
  for (const url of sitemap) seo(url === SITE || url.startsWith(`${SITE}/`), `sitemap: ${url}`);
  const listed = new Set(sitemap.map((u) => new URL(u).pathname));
  for (const row of rows.filter((r) => r.action === "build" || r.action === "exists")) seo(listed.has(row.path), `not in the sitemap: ${row.path}`);
  const robots = await (await get("/robots.txt")).text();
  seo(robots.includes(`Sitemap: ${SITE}/sitemap.xml`), "robots.txt does not name the production sitemap");

  const hidden = check("The philanthropy placeholder, the studio and the previews are noindex");
  for (const path of ["/philanthropy", "/studio", "/preview/a", "/preview/b"]) {
    const res = await get(path);
    const html = await res.text();
    hidden(/<meta name="robots" content="[^"]*noindex/.test(html) || (res.headers.get("x-robots-tag") ?? "").includes("noindex"), path);
  }

  /* ---------- 8. the publishing webhook ---------- */
  const hook = check("The webhook accepts a correctly signed call and refuses any other");
  const body = JSON.stringify({ _type: "blogPost" });
  const post = async (signature: string) => (await get("/api/revalidate", { method: "POST", body, headers: { "content-type": "application/json", [SIGNATURE_HEADER_NAME]: signature } })).status;
  const now = Date.now();
  const good = await post(await encodeSignatureHeader(body, now, SECRET));
  hook(good === 200, `signed call: ${good}`);
  const bad = await post(await encodeSignatureHeader(body, now, "not-the-secret"));
  hook(bad === 401, `wrongly signed call: ${bad}`);
} finally {
  server.kill();
}

const failed = checks.reduce((n, c) => n + c.failures.length, 0);
const report = [
  "# Verification of the production build", "",
  `Run by \`scripts/verify.ts\` against a local \`next start\`. ${failed ? `**${failed} failures.**` : "**All checks passed.**"}`, "",
  "| Check | Checked | Failed |", "|---|---|---|",
  ...checks.map((c) => `| ${c.name} | ${c.checked} | ${c.failures.length} |`),
  ...checks.filter((c) => c.failures.length).flatMap((c) => ["", `## ${c.name}`, "", ...c.failures.slice(0, 80).map((f) => `- ${f}`), ...(c.failures.length > 80 ? [`- and ${c.failures.length - 80} more`] : [])]),
  "",
  "## Not covered here", "",
  "- Whether the forms deliver to Formspree, and whether publishing in the Studio updates the live site. Both need the real accounts.",
  "- Links to other sites are checked for presence and target, not visited.",
  "- Layout on real phones and in Safari and Firefox.",
  "- The video files, which are not hosted yet.",
  "",
].join("\n");
writeFileSync(join(ROOT, "migration", "verify.md"), report);
console.log(report);
process.exitCode = failed ? 1 : 0;
