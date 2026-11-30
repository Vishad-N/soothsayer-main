/**
 * Moves case studies, blog posts, media articles and job pages from the old site.
 *
 *   npm run migrate -- --dry-run     read everything, write the local copy and the report, send nothing to Sanity
 *   npm run migrate                  the same, then create the documents in Sanity
 *   npm run migrate -- --overwrite   also replace documents that already exist (editors' changes are lost)
 *   npm run migrate -- --refresh     read the old site again instead of using migration/snapshot/
 *
 * It writes content/*.json, which the site reads while Sanity is not configured, images and PDFs under
 * public/public/ at their old paths, and migration/report.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { load, type CheerioAPI } from "cheerio";
import type { ArticleDoc, Block, CaseStudyDoc, JobDoc, Picture } from "../lib/content/types.ts";
import type { IndustryKey } from "../lib/data.ts";
import { fetchImage, localFile, save, webPath } from "./lib/assets.ts";
import { blockText, plainText, sanitise, toPortableText } from "./lib/convert.ts";
import { getAsset, getPage, pdfWarnings, readCsv, ROOT, SOURCE_ORIGIN } from "./lib/source.ts";
import { spamHits } from "./lib/spam.ts";
import { CAPABILITY_SEED, JOB_SEED } from "./seed.ts";
import { importToSanity } from "./lib/sanity-import.ts";

const flags = new Set(process.argv.slice(2));
const dryRun = flags.has("--dry-run");
const refresh = flags.has("--refresh");

const rows = readCsv();
const built = rows.filter((r) => r.action === "build");
/* /case-studies is already built here, but the old list page is where the cover pictures are */
const allowed = new Set([...built.map((r) => r.path), "/case-studies"]);
const inGroup = (group: string) => built.filter((r) => r.group === group).map((r) => r.path);

const notes: Record<string, string[]> = {};
const note = (heading: string, line: string) => (notes[heading] ??= []).push(line);

const KNOWN_MISMATCHES: Record<string, string> = {
  "/blog/a-i-optimization-demystified": "has another post's browser title",
  "/case-studies/ship-from-store-optimization-for-a-leading-retailer": "has another study's browser title",
};

const clean = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();
const slugOf = (path: string) => path.split("/").pop()!;

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
function isoDate(text: string): string | undefined {
  const m = clean(text).match(/^([A-Za-z]+)\.? (\d{1,2}),? (\d{4})$/);
  if (!m) return undefined;
  const month = MONTHS.findIndex((x) => x.startsWith(m[1].toLowerCase().slice(0, 3)));
  return month < 0 ? undefined : `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

const shorten = (text: string, max = 220) => {
  const t = clean(text);
  return t.length <= max ? t : `${t.slice(0, t.lastIndexOf(" ", max)).replace(/[,;:.\s]+$/, "")}…`;
};

const words = (s: string) => new Set(s.toLowerCase().replace(/soothsayer( analytics)?/g, "").split(/[^a-z0-9]+/).filter((w) => w.length > 3));
const overlap = (a: string, b: string) => {
  const x = words(a), y = words(b);
  if (!x.size || !y.size) return 1;
  return [...x].filter((w) => y.has(w)).length / Math.min(x.size, y.size);
};

async function read(path: string): Promise<{ $: CheerioAPI; raw: string } | null> {
  try {
    const page = await getPage(path, allowed, refresh);
    if (page.status !== 200) {
      note("Failures", `${path}: the old site returned ${page.status}`);
      return null;
    }
    const hits = spamHits(page.html);
    if (hits.length) note("Review: unrelated or foreign-language text", `${path}: ${hits.join(", ")}`);
    return { $: load(page.html), raw: page.html };
  } catch (error) {
    note("Failures", `${path}: ${(error as Error).message}`);
    return null;
  }
}

/* titles and descriptions are carried across as the live pages have them */
const meta = ($: CheerioAPI) => ({
  seoTitle: clean($("title").first().text()),
  seoDescription: clean($('meta[name="description"]').attr("content")),
});

/* the old site falls back to this when a page has no title of its own */
const DEFAULT_TITLE = /^Data Science Consultants \| Soothsayer Analytics$/i;

function compareTitles(path: string, headline: string, seoTitle: string) {
  if (DEFAULT_TITLE.test(seoTitle)) {
    note("Pages with only the site's default browser title (kept as it is on the live site)", path);
    return;
  }
  if (KNOWN_MISMATCHES[path]) note("Mismatches", `${path} ${KNOWN_MISMATCHES[path]} (known). Headline: "${headline}". Browser title: "${seoTitle}".`);
  else if (overlap(headline, seoTitle) < 0.34) note("Mismatches", `${path}: headline "${headline}" and browser title "${seoTitle}" look unrelated`);
  if (overlap(headline, slugOf(path).replace(/-/g, " ")) < 0.25) note("Mismatches", `${path}: headline "${headline}" does not match the address`);
}

/** Converts a part of the page and brings its images across. */
async function convert(path: string, $: CheerioAPI, selector: string): Promise<Block[]> {
  /* broken markup on the old blog pages puts the "Our Blog" carousel of other posts inside the article */
  $(selector).find(".our-blog-sec").remove();
  sanitise($, selector);
  const { blocks, skippedFrames } = toPortableText($(selector).first().contents().toArray());
  for (const src of skippedFrames) note("Review: removed frames", `${path}: ${src}`);
  const out: Block[] = [];
  for (const block of blocks) {
    if (block._type !== "image") {
      out.push(block);
      continue;
    }
    const image = await fetchImage(block.src);
    if (typeof image === "string") note("Failures", `${path}: ${image}`);
    else out.push({ ...block, ...image });
  }
  return out;
}

function checkBody(path: string, body: Block[]) {
  const length = plainText(body).length;
  if (!length) note("Empty bodies", `${path}: no text${body.length ? ", pictures only" : ""}`);
  else if (length < 200) note("Short bodies (check against the old page)", `${path}: ${length} characters`);
}

interface Card { cover?: string; date?: string; excerpt?: string; tag?: string }

/** The picture, date and summary of each item are only on the old list pages. */
async function cards(indexPath: string): Promise<Map<string, Card>> {
  const found = new Map<string, Card>();
  const page = await read(indexPath);
  if (!page) return found;
  const { $ } = page;
  $("body a[href]").not("header a, footer a, nav a").each((_, a) => {
    const href = clean($(a).attr("href"));
    const m = href.match(/\/(blog|media|case-studies)\/([^/?#]+)\/?$/);
    if (!m) return;
    const slug = m[2];
    let box = $(a).closest(".blog-cont, .item, .col-md-4, .col-md-3, .col-lg-4, .col-lg-3");
    if (!box.length) box = $(a);
    const card = found.get(slug) ?? {};
    card.cover ??= ($(a).find("img").first().attr("src") ?? box.find("img").first().attr("src"))?.trim() || undefined;
    card.date ??= isoDate(box.find(".blog-date").first().text());
    card.tag ??= clean(box.find(".anchore-tags-cont a").first().text()) || undefined;
    /* the teaser exactly as the list shows it, ellipsis and all, without the "Read More" that follows */
    const teaser = clean(box.find("p").text()).replace(/\s*Read\s*More.*$/i, "").replace(/(\.\.\.|…)\s*R(e(ad?)?)?$/, "$1");
    if (!card.excerpt && teaser.length > 30) card.excerpt = teaser;
    found.set(slug, card);
  });
  return found;
}

/* the industry tabs of the live case study page; a study under none of them is listed under All only */
const TABS: [id: string, industry: IndustryKey][] = [
  ["Manufacturing", "mfg"], ["SupplyChain", "retail"], ["Insurance", "ins"], ["Utilities", "energy"], ["Healthcare", "health"],
];

/** Each study's place in the live list, and the industry tab it sits under. */
async function liveList() {
  const order: string[] = [];
  const industry = new Map<string, IndustryKey>();
  const page = await read("/case-studies");
  if (!page) return { order, industry };
  const $ = load(page.raw.replace(/<!--[\s\S]*?-->/g, ""));
  const slugsIn = (id: string) => [...new Set($(`[id="${id}"] a[href*='/case-studies/']`).toArray().map((a) => clean($(a).attr("href")).replace(/\/+$/, "").split("/").pop()!))];
  order.push(...slugsIn("home"));
  for (const [id, key] of TABS) {
    for (const slug of slugsIn(id)) {
      const already = industry.get(slug);
      if (already && already !== key) note("Mismatches", `/case-studies/${slug}: under two industry tabs on the live page; filed under the first`);
      else industry.set(slug, key);
    }
  }
  if (!order.length) note("Failures", "/case-studies: the live list could not be read, so order and industries are missing");
  return { order, industry };
}

async function picture(path: string, src: string | undefined, alt: string): Promise<Picture | undefined> {
  if (!src) return undefined;
  const image = await fetchImage(src);
  if (typeof image === "string") {
    note("Failures", `${path} cover: ${image}`);
    return undefined;
  }
  return { ...image, alt };
}

const pdfSizes: number[] = [];

/** The study's PDF is named in a hidden field on its page. It keeps its original file name. */
async function pdfFor(path: string, value: string | undefined): Promise<string | undefined> {
  if (!value?.trim()) {
    note("PDFs", `${path}: the page names no PDF`);
    return undefined;
  }
  try {
    const url = new URL(value, SOURCE_ORIGIN + "/");
    const name = basename(decodeURIComponent(url.pathname));
    const pathname = `/public/home/assets/documents/${name}`;
    if (decodeURIComponent(url.pathname) !== pathname) note("PDFs", `${path}: the PDF was at ${url.pathname}, and is saved in the documents folder`);
    const file = localFile(pathname);
    let bytes: Buffer;
    if (existsSync(file)) bytes = readFileSync(file);
    else {
      const res = await getAsset(url.href);
      if (res.status !== 200) {
        const broken = /[\r\n]/.test(value) ? " The address on the old page has a line break inside it, which is the likely cause." : "";
        note("PDFs", `${path}: **not found** (${res.status}). Page value: ${JSON.stringify(value)}.${broken}`);
        return undefined;
      }
      bytes = res.bytes;
      if (bytes.subarray(0, 5).toString() !== "%PDF-") {
        note("PDFs", `${path}: the file is not a PDF, so it was not saved`);
        return undefined;
      }
      save(file, bytes);
    }
    const warnings = pdfWarnings(bytes);
    if (warnings.length) note("Review: PDFs with active-content markers", `${name}: ${warnings.join(" ")}`);
    pdfSizes.push(bytes.length);
    return webPath(pathname);
  } catch (error) {
    note("PDFs", `${path}: ${(error as Error).message}`);
    return undefined;
  }
}

async function caseStudies(): Promise<CaseStudyDoc[]> {
  const list = await cards("/case-studies");
  const { order, industry } = await liveList();
  const out: CaseStudyDoc[] = [];
  for (const path of inGroup("Case study")) {
    const page = await read(path);
    if (!page) continue;
    const { $ } = page;
    const slug = slugOf(path);
    const seo = meta($);
    const pdfValue = $('input[name="pdf"]').first().attr("value");
    const heading = $(".main-content h1").first();
    const title = clean(heading.text());
    heading.remove();
    const body = await convert(path, $, ".main-content");
    const position = order.indexOf(slug);
    if (position < 0) note("Mismatches", `${path}: not on the live list page`);
    if (!title) note("Failures", `${path}: no headline found`);
    compareTitles(path, title, clean($("title").first().text()));
    checkBody(path, body);
    const firstProse = body.find((b) => b._type === "block" && b.style === "normal" && blockText(b).length > 60);
    const capability = Object.entries(CAPABILITY_SEED).find(([, parts]) => parts.some((p) => slug.includes(p)))?.[0];
    const cover = await picture(path, list.get(slug)?.cover, "");
    if (!cover) note("No cover picture", path);
    out.push({
      slug, title, listTitle: title, industry: industry.get(slug) ?? "cross", capability,
      order: position < 0 ? 999 : position + 1,
      summary: shorten(firstProse ? blockText(firstProse) : seo.seoDescription),
      body, cover, pdf: await pdfFor(path, pdfValue), ...seo,
    });
  }
  return out.sort((a, b) => a.order - b.order);
}

async function articles(group: "Blog post" | "Media article", indexPath: string): Promise<ArticleDoc[]> {
  const list = await cards(indexPath);
  const out: ArticleDoc[] = [];
  for (const path of inGroup(group)) {
    const page = await read(path);
    if (!page) continue;
    const { $ } = page;
    const slug = slugOf(path);
    const seo = meta($);
    const title = clean($(".banner-sec h1, .main-content h1").first().text());
    const stamp = $(".main-content .date, .main-content .blog-date").first();
    const publishedAt = isoDate(stamp.text()) ?? list.get(slug)?.date;
    if (isoDate(stamp.text())) stamp.remove();
    const body = await convert(path, $, ".main-content");
    if (!title) note("Failures", `${path}: no headline found`);
    if (!publishedAt) note("No publication date", path);
    compareTitles(path, title, clean($("title").first().text()));
    if (path.startsWith("/media/insofe-and") && /solid\s?thinking/i.test(title)) note("Mismatches", `${path} has a headline about Solidthinking (known): "${title}"`);
    checkBody(path, body);
    const card = list.get(slug);
    if (!card) note("Mismatches", `${path}: not shown on the old ${indexPath} list page`);
    const cover = await picture(path, card?.cover, "");
    out.push({
      slug, title, publishedAt, cover, tag: card?.tag, body, ...seo,
      /* only what the live list shows; the newsroom list shows no teaser */
      excerpt: card?.excerpt ?? "",
    });
  }
  return out.sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

async function jobs(): Promise<JobDoc[]> {
  const out: JobDoc[] = [];
  for (const path of inGroup("Job (listed now)")) {
    const page = await read(path);
    if (!page) continue;
    const { $ } = page;
    const slug = slugOf(path);
    const seo = meta($);
    const title = clean($(".job-info h2").first().text());
    const fields: Record<string, string> = {};
    $(".job-info p").each((_, p) => {
      const m = clean($(p).text()).match(/^([^:]+?)\s*:\s*(.+)$/);
      if (m) fields[m[1].toLowerCase()] = m[2];
    });
    $(".job-profile-info .job-title-info, .job-profile-info #contact-form").remove();
    const body = await convert(path, $, ".job-profile-info");
    const index = JOB_SEED.findIndex(([s]) => s === slug);
    const seed = JOB_SEED[index];
    if (!seed) note("Mismatches", `${path}: no board label chosen for it`);
    if (!title) note("Failures", `${path}: no job title found`);
    if (!fields.experience) note("Missing job details", `${path}: the page gives no experience`);
    checkBody(path, body);
    compareTitles(path, title, clean($("title").first().text()));
    out.push({
      slug, title, group: seed?.[2] ?? "India", location: fields.locations ?? "", experience: fields.experience ?? "",
      workType: fields["working hours"] ?? "", board: seed?.[1] ?? title.toUpperCase().slice(0, 24),
      order: index < 0 ? 999 : index + 1, isOpen: true, body, ...seo,
    });
  }
  return out.sort((a, b) => a.order - b.order);
}

/** The two files the brief names, whatever the pages link to. */
async function requiredFiles() {
  for (const pathname of ["/public/home/assets/Soothsayer-Verses-Technical-Validation-Report.pdf", "/public/home/assets/img/Soothsayer-Analytics.jpg"]) {
    try {
      const file = localFile(pathname);
      const download = async () => {
        const res = await getAsset(pathname);
        if (res.status !== 200) throw new Error(`returned ${res.status}`);
        save(file, res.bytes);
        return res.bytes;
      };
      const bytes: Buffer = existsSync(file) ? readFileSync(file) : await download();
      if (pathname.endsWith(".pdf")) {
        const warnings = pdfWarnings(bytes);
        if (warnings.length) note("Review: PDFs with active-content markers", `${basename(pathname)}: ${warnings.join(" ")}`);
      }
      note("Required files", `${pathname}: saved at public${pathname} (${(bytes.length / 1024).toFixed(0)} KB)`);
    } catch (error) {
      note("Failures", `${pathname}: ${(error as Error).message}`);
    }
  }
}

const content = {
  caseStudies: await caseStudies(),
  blogPosts: await articles("Blog post", "/blog"),
  mediaArticles: await articles("Media article", "/media"),
  jobs: await jobs(),
};
await requiredFiles();

mkdirSync(join(ROOT, "content"), { recursive: true });
for (const [name, docs] of Object.entries(content)) writeFileSync(join(ROOT, "content", `${name}.json`), JSON.stringify(docs, null, 1) + "\n");

let sanity = "Dry run: nothing was sent to Sanity.";
if (!dryRun) {
  sanity = await importToSanity(content, flags.has("--overwrite"), (line) => note("Failures", line));
}

const expected = { caseStudies: "Case study", blogPosts: "Blog post", mediaArticles: "Media article", jobs: "Job (listed now)" } as const;
const counts = Object.entries(expected).map(([name, group]) => `| ${group} | ${inGroup(group).length} | ${content[name as keyof typeof content].length} |`);
const withPdf = content.caseStudies.filter((c) => c.pdf).length;
const ORDER = ["Failures", "Empty bodies", "Short bodies (check against the old page)", "Mismatches", "PDFs", "Required files", "Review: unrelated or foreign-language text", "Review: PDFs with active-content markers", "Review: removed frames", "Missing job details", "No publication date", "No cover picture"];

const report = [
  "# Migration report",
  "",
  `Source: ${SOURCE_ORIGIN}. Written by \`scripts/migrate.ts\`. ${sanity}`,
  "",
  "| Type | In the CSV | Read |",
  "|---|---|---|",
  ...counts,
  "",
  `Case study PDFs saved: ${withPdf} of ${content.caseStudies.length} (${(pdfSizes.reduce((a, b) => a + b, 0) / 1048576).toFixed(1)} MB).`,
  "",
  "A PDF check reads only the uncompressed parts of a file, so a PDF with no marker is not proven safe. Scan the files before launch. Comment forms were not carried across.",
  ...[...ORDER, ...Object.keys(notes).filter((k) => !ORDER.includes(k))].flatMap((heading) => [
    "", `## ${heading}`, "", ...(notes[heading]?.length ? [...new Set(notes[heading])].map((l) => `- ${l}`) : ["None."]),
  ]),
  "",
].join("\n");
writeFileSync(join(ROOT, "migration", "report.md"), report);
console.log(report);
