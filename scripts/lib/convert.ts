/**
 * HTML from the old site into Portable Text. Nothing is copied across as markup: only text, links,
 * images, YouTube videos and table cells are read, so scripts, styles and handlers cannot come with it.
 */
import type { CheerioAPI } from "cheerio";
import type { Block, LinkDef, Span, TextBlock } from "../../lib/content/types.ts";
import { cleanHref, youTubeId } from "../../lib/content/links.ts";

type Element = { type: string; name?: string; data?: string; attribs?: Record<string, string>; children?: Element[] };

const DROP = "script,style,noscript,template,form,input,select,textarea,button,svg,object,embed,link,meta,.share-articles,.contact-form-cont,.form-top-cont";

/** Removes what must never be imported, including anything a visitor could not see. */
export function sanitise($: CheerioAPI, scope: string) {
  const root = $(scope);
  root.find(DROP).remove();
  root.find("[hidden],.invisible,[aria-hidden='true']").remove();
  root.find("[style]").each((_, el) => {
    const style = ($(el).attr("style") ?? "").replace(/\s+/g, "").toLowerCase();
    if (/display:none|visibility:hidden|opacity:0(;|$)|font-size:0(px)?(;|$)|(left|top|text-indent):-\d{3,}/.test(style)) $(el).remove();
  });
  root.find("*").contents().each((_, node) => {
    if (node.type === "comment") $(node).remove();
  });
}

const BLOCK = new Set(["p", "div", "section", "article", "main", "header", "footer", "figure", "figcaption", "ul", "ol", "li", "blockquote", "h1", "h2", "h3", "h4", "h5", "h6", "center"]);
const HEADING: Record<string, TextBlock["style"]> = { h1: "h2", h2: "h2", h3: "h3", h4: "h4", h5: "h4", h6: "h4" };
const MARKS: Record<string, string> = { strong: "strong", b: "strong", em: "em", i: "em", u: "underline" };
/* the bullet characters Word leaves at the start of its list paragraphs */
const NBSP = String.fromCharCode(0xa0);
/* middle dot, bullet, section sign, squares and the two private-use glyphs of the Symbol font */
const BULLETS = String.fromCharCode(0xb7, 0x2022, 0xa7, 0x25aa, 0x25cf, 0xf0b7, 0xf0a7);
/* stands for a <br> while the white space around it is collapsed */
const BREAK = String.fromCharCode(1);
const SPACE = new RegExp(`[ \\t\\r\\n\\f${NBSP}]+`, "g");
const AROUND_BREAK = new RegExp(` ?${BREAK} ?`, "g");
const WORD_BULLET = new RegExp(`^\\s*(?:[${BULLETS}]|o(?=\\s{2,})|\\d{1,2}[.)](?=${NBSP}))[\\s${NBSP}]*`);

interface Run { text: string; marks: string[] }
export interface Converted { blocks: Block[]; skippedFrames: string[] }

export function toPortableText(nodes: unknown[]): Converted {
  const blocks: Block[] = [];
  const skippedFrames: string[] = [];
  let runs: Run[] = [];
  let links: LinkDef[] = [];
  let counter = 0;
  const key = () => `k${(++counter).toString(36)}`;

  interface Context { style: TextBlock["style"]; listItem?: "bullet" | "number"; level: number }

  function flush(context: Context, wordList = false) {
    const collected = runs;
    const used = links;
    runs = [];
    links = [];
    /* collapse white space across runs, the way a browser would */
    const parts: Run[] = [];
    let endsInSpace = true;
    for (const run of collected) {
      let text = run.text.replace(SPACE, " ").replace(AROUND_BREAK, "\n");
      if (endsInSpace) text = text.replace(/^[ \n]+/, "");
      if (!text) continue;
      endsInSpace = /[ \n]$/.test(text);
      const last = parts[parts.length - 1];
      if (last && last.marks.join() === run.marks.join()) last.text += text;
      else parts.push({ text, marks: run.marks });
    }
    if (parts.length) parts[parts.length - 1].text = parts[parts.length - 1].text.replace(/[ \n]+$/, "");
    let kept = parts.filter((p) => p.text);
    if (!kept.length || !kept.some((p) => p.text.trim())) return;

    let { style, listItem, level } = context;
    if (wordList) {
      kept[0] = { ...kept[0], text: kept[0].text.replace(WORD_BULLET, "") };
      kept = kept.filter((p) => p.text);
      listItem = "bullet";
      level = 1;
    }
    /* a heading is already bold */
    if (style !== "normal" && style !== "blockquote") kept = kept.map((p) => ({ ...p, marks: p.marks.filter((m) => m !== "strong") }));
    const children: Span[] = kept.map((p) => ({ _type: "span", _key: key(), text: p.text, marks: p.marks }));
    const markDefs = used.filter((l) => children.some((c) => c.marks.includes(l._key)));
    const block: TextBlock = { _type: "block", _key: key(), style, markDefs, children };
    if (listItem) Object.assign(block, { listItem, level: Math.max(1, level) });
    blocks.push(block);
  }

  const textOf = (node: Element): string =>
    node.type === "text" ? node.data ?? "" : (node.children ?? []).map(textOf).join(" ");

  function walk(node: Element, marks: string[], context: Context, wordList: boolean) {
    if (node.type === "text") {
      runs.push({ text: node.data ?? "", marks });
      return;
    }
    if (node.type !== "tag") return;
    const name = node.name ?? "";
    const attribs = node.attribs ?? {};

    if (name === "br") {
      runs.push({ text: BREAK, marks });
      return;
    }
    if (name === "img") {
      const src = (attribs.src ?? "").trim();
      if (!src) return;
      flush(context, wordList);
      blocks.push({ _type: "image", _key: key(), src, alt: (attribs.alt ?? "").replace(/\s+/g, " ").trim() });
      return;
    }
    if (name === "iframe" || name === "video") {
      const src = (attribs.src ?? "").trim();
      if (!src) return;
      const id = youTubeId(src);
      if (!id) {
        skippedFrames.push(src);
        return;
      }
      flush(context, wordList);
      blocks.push({ _type: "youtube", _key: key(), videoId: id, title: (attribs.title ?? "").trim() });
      return;
    }
    if (name === "table") {
      flush(context, wordList);
      const rows: string[][] = [];
      const collect = (el: Element) => {
        if (el.name === "tr") {
          const cells = (el.children ?? []).filter((c) => c.name === "td" || c.name === "th").map((c) => textOf(c).replace(/[\s\u00a0]+/g, " ").trim());
          if (cells.some(Boolean)) rows.push(cells);
        } else (el.children ?? []).forEach(collect);
      };
      collect(node);
      if (rows.length) blocks.push({ _type: "dataTable", _key: key(), rows: rows.map((cells) => ({ _key: key(), cells })) });
      return;
    }

    let nextMarks = marks;
    if (MARKS[name] && !marks.includes(MARKS[name])) nextMarks = [...marks, MARKS[name]];
    if (name === "a") {
      const href = cleanHref(attribs.href);
      if (href) {
        const link: LinkDef = { _type: "link", _key: key(), href };
        links.push(link);
        nextMarks = [...nextMarks, link._key];
      }
    }

    if (!BLOCK.has(name)) {
      for (const child of node.children ?? []) walk(child, nextMarks, context, wordList);
      return;
    }

    flush(context, wordList);
    let inner: Context = context;
    let innerWordList = wordList;
    if (HEADING[name]) inner = { style: HEADING[name], level: 0 };
    else if (name === "blockquote") inner = { style: "blockquote", level: 0 };
    else if (name === "ul" || name === "ol") inner = { style: "normal", listItem: name === "ol" ? "number" : "bullet", level: (context.listItem ? context.level : 0) + 1 };
    else if (name === "li" && !context.listItem) inner = { style: "normal", listItem: "bullet", level: 1 };
    else if (name === "p" && /MsoListParagraph/i.test(attribs.class ?? "")) innerWordList = true;
    for (const child of node.children ?? []) walk(child, nextMarks, inner, innerWordList);
    flush(inner, innerWordList);
    /* a link that wraps blocks has to be declared again for the words that follow */
    if (name !== "a") return;
  }

  const top: Context = { style: "normal", level: 0 };
  for (const node of nodes as Element[]) walk(node, [], top, false);
  flush(top);
  return { blocks, skippedFrames };
}

export const blockText = (block: Block): string =>
  block._type === "block" ? block.children.map((c) => c.text).join("")
    : block._type === "dataTable" ? block.rows.map((r) => r.cells.join(" ")).join(" ")
      : "";

export const plainText = (blocks: readonly Block[]) => blocks.map(blockText).filter(Boolean).join("\n");
