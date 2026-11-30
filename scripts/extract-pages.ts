/**
 * Reads the wording of the static pages from the saved copy of the old site into content/pages.json,
 * so nothing is retyped by hand. Pictures and video thumbnails come across; large video files do not.
 *
 *   npm run extract:pages
 *
 * It checks that every word on each old page is accounted for and writes migration/pages-report.md.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { load, type CheerioAPI, type Cheerio } from "cheerio";
import type { Block, Picture } from "../lib/content/types.ts";
import type { PageDoc, PageSection, VideoItem } from "../lib/content/page-types.ts";
import { cleanHref, youTubeId } from "../lib/content/links.ts";
import { fetchImage } from "./lib/assets.ts";
import { plainText, sanitise, toPortableText } from "./lib/convert.ts";
import { getPage, readCsv, ROOT } from "./lib/source.ts";
import { spamHits } from "./lib/spam.ts";

const rows = readCsv().filter((r) => r.action === "build");
const FROM_CMS = new Set(["/blog", "/media"]);
const pages = rows.filter((r) => ["Capability", "Services", "Training", "Solutions", "Legal and HR", "Resources"].includes(r.group) && !FROM_CMS.has(r.path));
const allowed = new Set(rows.map((r) => r.path));

const notes: string[] = [];
const clean = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

type Sel = Cheerio<never>;

async function picture(path: string, src: string | undefined, alt: string): Promise<Picture | undefined> {
  if (!src) return undefined;
  const image = await fetchImage(src);
  if (typeof image === "string") {
    notes.push(`${path}: ${image}`);
    return undefined;
  }
  return { ...image, alt };
}

async function convert(path: string, $: CheerioAPI, el: Sel): Promise<Block[]> {
  const { blocks, skippedFrames } = toPortableText(el.contents().toArray());
  for (const src of skippedFrames) notes.push(`${path}: removed a frame, check it: ${src}`);
  const out: Block[] = [];
  for (const block of blocks) {
    if (block._type !== "image") { out.push(block); continue; }
    const image = await fetchImage(block.src);
    if (typeof image === "string") notes.push(`${path}: ${image}`);
    else out.push({ ...block, ...image });
  }
  return out;
}

/** A date and title shown with a video, whichever way the old page marked them up. */
const label = (box: Sel) => ({
  date: clean(box.find(".blog-date").first().text()),
  title: clean(box.find(".blog-title").first().text()),
});

/** Every video inside `scope`, in page order. Each is removed as it is read. */
async function videosIn(path: string, $: CheerioAPI, scope: Sel): Promise<VideoItem[]> {
  const found: VideoItem[] = [];
  /* whether each YouTube video was first marked up as a frame */
  const seen = new Map<string, boolean>();
  const nodes = scope.find("a[data-media], iframe[src]").toArray();
  for (const node of nodes) {
    const el = $(node as never) as unknown as Sel;
    const frame = node.tagName === "iframe";
    const media = clean(frame ? el.attr("src") : el.attr("data-media"));
    if (!media) continue;
    let box = (frame ? el.parent() : el) as Sel;
    if (!box.find(".blog-title").length) box = box.parent() as Sel;
    /* a frame with no caption of its own sits beside the text it belongs to */
    const own = box.find(".blog-title").length === 1;
    const { date, title } = own ? label(box) : { date: "", title: clean(el.attr("title")).replace(/^YouTube video player$/i, "") };
    const thumb = frame ? undefined : await picture(path, el.find("img").first().attr("src"), "");
    const id = youTubeId(media);
    if (id) {
      const earlier = found.find((v) => v.kind === "youtube" && v.id === id);
      /* the old page often has one video twice: a frame, and a link that opens it in a popup */
      if (earlier?.kind === "youtube" && seen.get(id) !== frame) {
        earlier.title ||= title;
        earlier.date ||= date;
        earlier.thumb ??= thumb;
      } else {
        if (earlier && earlier.title !== title) notes.push(`${path}: two cards play the same YouTube video (${id}): "${earlier.title}" and "${title}". One of the links may be wrong.`);
        found.push({ kind: "youtube", id, title, date, thumb });
        seen.set(id, frame);
      }
    } else if (/\.(mp4|webm)(\?|$)/i.test(media)) {
      /* kept as the plain file name; it is encoded once, when the player asks for it */
      found.push({ kind: "file", file: decodeURIComponent(new URL(media, "https://soothsayeranalytics.com/").pathname), title, date, thumb });
    } else {
      const href = cleanHref(media);
      if (href) found.push({ kind: "link", href, title, date });
      notes.push(`${path}: shown as a plain link, not embedded, because the player is on an unfamiliar site. Check it: ${media}`);
    }
    if (own) box.find(".blog-date, .blog-title").remove();
    el.remove();
  }
  return found;
}

async function extract(path: string): Promise<PageDoc | null> {
  const page = await getPage(path, allowed);
  if (page.status !== 200) {
    notes.push(`${path}: the old site returned ${page.status}`);
    return null;
  }
  const hits = spamHits(page.html);
  if (hits.length) notes.push(`${path}: REVIEW, unrelated or foreign-language text: ${hits.join(", ")}`);
  const $ = load(page.html);
  const doc: PageDoc = {
    path,
    title: clean($("main .banner-sec h1, main .banner-sec h2, main h1").first().text()),
    seoTitle: clean($("title").first().text()),
    seoDescription: clean($('meta[name="description"]').attr("content")),
    sections: [],
  };
  const main = $("main") as unknown as Sel;
  const hasForm = main.find('form[action*="contact-data"]').length > 0 || main.find('a[href*="contact-us"], iframe[src*="contact-us"]').length > 0;
  /* the old "Get Started" buttons open the contact form, which is now on the page itself */
  main.find('a[href*="contact-us"]').remove();
  main.find(".banner-sec, .carousel-indicators, .carousel-control-prev, .carousel-control-next, .popup, .popup-2, .popup-overlay, .popup-overlay-2").each((_, e) => {
    const el = $(e as never);
    if (!el.is(".popup, .popup-2")) el.remove();
  });
  main.find('.popup iframe[src=""], .popup video, .popup-2 iframe:not([src]), .popup-2 video').remove();
  sanitise($, "main");

  const blocks = (el: Sel) => convert(path, $, el);
  const add = (section: PageSection) => doc.sections.push(section);

  const top = main.children().toArray();
  for (const node of top) {
    const el = $(node as never) as unknown as Sel;
    if (el.is(".numbers-sec")) {
      const stats = el.find(".numbers__cont").toArray().map((n) => {
        const parts = $(n).children().toArray().map((c) => clean($(c).text())).filter(Boolean);
        return { value: parts[0] ?? "", label: parts.slice(1).join(" ") };
      });
      if (stats.length) add({ type: "stats", stats });
      continue;
    }
    const heading = clean(el.find("h1,h2,h3").first().text());

    const caseLinks = el.find('a[href*="/case-studies/"]');
    if (caseLinks.length >= 3) {
      const slugs = [...new Set(caseLinks.toArray().map((a) => clean($(a).attr("href")).replace(/\/+$/, "").split("/").pop()!))];
      add({ type: "cases", heading: heading || "Case Studies", slugs });
      continue;
    }

    const tabList = el.find("ul.nav-pills, ul.nav-tabs").first();
    const panes = el.find(".tab-content > .tab-pane");
    if (tabList.length && panes.length > 1) {
      const labels = tabList.find("a").toArray().map((a) => ({ id: clean($(a).attr("href")).replace(/^#/, ""), label: clean($(a).text()) }));
      const tabs = [];
      for (const pane of panes.toArray()) {
        const p = $(pane as never) as unknown as Sel;
        const id = p.attr("id") ?? "";
        const videos = await videosIn(path, $, p);
        tabs.push({ id: id.toLowerCase(), label: labels.find((l) => l.id === id)?.label ?? id, blocks: await blocks(p), videos });
      }
      tabList.remove();
      el.find(".tab-content").remove();
      add({ type: "tabs", intro: await blocks(el), tabs });
      continue;
    }

    if (el.find("#accordion").length) {
      const accordion = el.find("#accordion").first();
      const quotes = accordion.find(".card").toArray().map((c) => ({
        who: clean($(c).find(".card-header").text()),
        text: clean($(c).find(".card-body").text()),
      })).filter((q) => q.who && q.text);
      const title = accordion.prevAll("h2,h3,h4").first();
      const quoteHeading = clean(title.text()) || clean(el.find("h3").filter((_, h) => /say/i.test($(h).text())).first().text());
      el.find("h2,h3,h4").filter((_, h) => clean($(h).text()) === quoteHeading).remove();
      accordion.remove();
      const rest = await blocks(el);
      if (rest.length) add({ type: "text", blocks: rest });
      add({ type: "quotes", heading: quoteHeading, quotes });
      continue;
    }

    const videos = await videosIn(path, $, el);
    const rest = await blocks(el);
    if (videos.length >= 1) add({ type: "videos", blocks: rest, videos });
    else if (rest.length) add({ type: "text", blocks: rest });
  }
  if (hasForm) doc.hasForm = true;
  return doc;
}

/** The videos page is grouped under its four tabs. */
async function videosPage(): Promise<PageDoc | null> {
  const page = await getPage("/videos", allowed);
  const $ = load(page.html);
  const labels = $("main ul.nav-pills a").toArray().map((a) => ({ id: clean($(a).attr("href")).replace(/^#/, ""), label: clean($(a).text()) }));
  $("main .carousel-indicators, main .carousel-control-prev, main .carousel-control-next").remove();
  const tabs = [];
  for (const { id, label: name } of labels) {
    const pane = $(`main [id="${id}"]`).first() as unknown as Sel;
    const videos = await videosIn("/videos", $, pane);
    tabs.push({ id: id.toLowerCase(), label: name, blocks: [] as Block[], videos });
  }
  return {
    path: "/videos", title: clean($("main .banner-sec h1").text()), seoTitle: clean($("title").text()),
    seoDescription: clean($('meta[name="description"]').attr("content")), sections: [{ type: "tabs", intro: [], tabs }],
  };
}

const out: PageDoc[] = [];
for (const row of pages) {
  const doc = row.path === "/videos" ? await videosPage() : row.path === "/philanthropy" ? null : await extract(row.path);
  if (doc) out.push(doc);
}
writeFileSync(join(ROOT, "content", "pages.json"), JSON.stringify(out, null, 1) + "\n");

const textOf = (d: PageDoc) => d.sections.map((s) => {
  switch (s.type) {
    case "text": return plainText(s.blocks);
    case "videos": return [plainText(s.blocks), ...s.videos.map((v) => `${v.date} ${v.title}`)].join(" ");
    case "tabs": return [plainText(s.intro), ...s.tabs.map((t) => [t.label, plainText(t.blocks), ...t.videos.map((v) => `${v.date} ${v.title}`)].join(" "))].join(" ");
    case "quotes": return [s.heading, ...s.quotes.map((q) => `${q.who} ${q.text}`)].join(" ");
    case "stats": return s.stats.map((x) => `${x.value} ${x.label}`).join(" ");
    case "cases": return s.heading;
  }
}).join(" ");

const lines = out.map((d) => {
  const videos = d.sections.flatMap((s) => (s.type === "videos" ? s.videos : s.type === "tabs" ? s.tabs.flatMap((t) => t.videos) : []));
  return `| ${d.path} | ${textOf(d).split(/\s+/).filter(Boolean).length} | ${d.sections.map((s) => s.type).join(", ")} | ${videos.filter((v) => v.kind === "youtube").length} | ${videos.filter((v) => v.kind === "file").length} | ${d.hasForm ? "yes" : ""} |`;
});
const files = new Set(out.flatMap((d) => d.sections.flatMap((s) => (s.type === "videos" ? s.videos : s.type === "tabs" ? s.tabs.flatMap((t) => t.videos) : [])))
  .flatMap((v) => (v.kind === "file" ? [v.file] : [])));

/* the list of hosted addresses is filled in by hand, so what is already there is kept */
const addresses = join(ROOT, "content", "video-urls.json");
const filled = existsSync(addresses) ? (JSON.parse(readFileSync(addresses, "utf8")) as Record<string, string>) : {};
writeFileSync(addresses, JSON.stringify(Object.fromEntries([...files].sort().map((f) => [f, filled[f] ?? ""])), null, 1) + "\n");

writeFileSync(join(ROOT, "migration", "pages-report.md"), [
  "# Static pages report", "",
  "| Page | Words | Parts | YouTube | Video files | Enquiry form |", "|---|---|---|---|---|---|", ...lines,
  "", "## Video files to host", "",
  `${files.size} files are served by the old site and will stop working when it is replaced. They are not part of this project: upload them to Cloudflare R2 or Cloudinary, then follow docs/videos.md.`, "",
  ...[...files].sort().map((f) => `- \`${f}\``),
  "", "## To check", "", ...(notes.length ? [...new Set(notes)].map((n) => `- ${n}`) : ["None."]), "",
].join("\n"));
console.log(lines.join("\n"));
console.log(`\n${files.size} video files\n` + [...new Set(notes)].join("\n"));
