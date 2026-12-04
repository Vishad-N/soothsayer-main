/**
 * Reading the old site. Untrusted: only paths listed in the CSV are requested and nothing that comes
 * back is ever executed. /philanthropy was refused while the old server served a gambling page there;
 * it was fixed in December 2026, so it is read like any other page (check the text for spam first).
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ROOT = process.cwd();
export const SOURCE_ORIGIN = (process.env.SOURCE_ORIGIN || "https://soothsayeranalytics.com").replace(/\/+$/, "");
const SNAPSHOT = join(ROOT, "migration", "snapshot");
const AGENT = "site-migration-bot/1.0";
const GAP_MS = 900;

export interface Row { path: string; group: string; action: string; target: string }

/** The CSV has one quoted column ("Job (old, in sitemap)"), so split with quotes in mind. */
export function readCsv(): Row[] {
  const lines = readFileSync(join(ROOT, "migration", "url-list.csv"), "utf8").split(/\r?\n/).filter(Boolean);
  return lines.slice(1).map((line) => {
    const cells = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ""));
    const [path, group, action, target] = cells;
    return { path, group, action, target };
  });
}

const forbidden = (_path: string) => false;

let last = 0;
async function politely<T>(run: () => Promise<T>): Promise<T> {
  const wait = last + GAP_MS - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  try {
    return await run();
  } finally {
    last = Date.now();
  }
}

/** Follows redirects by hand so that no hop can reach another host or the forbidden page. */
async function safeFetch(url: URL): Promise<Response> {
  const home = new URL(SOURCE_ORIGIN).hostname.replace(/^www\./, "");
  let next = url;
  for (let hop = 0; hop < 4; hop++) {
    if (forbidden(next.pathname)) throw new Error(`Refused to request ${next.pathname}`);
    if (next.hostname.replace(/^www\./, "") !== home) throw new Error(`Refused to leave the source site: ${next.href}`);
    const res = await politely(() => fetch(next, { redirect: "manual", headers: { "User-Agent": AGENT }, signal: AbortSignal.timeout(60_000) }));
    if (res.status < 300 || res.status > 399) return res;
    next = new URL(res.headers.get("location") ?? "", next);
  }
  throw new Error(`Too many redirects from ${url.href}`);
}

export interface Page { status: number; html: string }

/** One page, from the saved copy when there is one. `refresh` asks the site again. */
export async function getPage(path: string, allowed: ReadonlySet<string>, refresh = false): Promise<Page> {
  if (forbidden(path)) throw new Error(`Refused to request ${path}`);
  if (!allowed.has(path)) throw new Error(`Not a path in the CSV: ${path}`);
  const name = path.replace(/^\//, "").replace(/\//g, "__") || "index";
  const file = join(SNAPSHOT, `${name.slice(0, 90)}-${createHash("sha1").update(path).digest("hex").slice(0, 8)}.html`);
  if (!refresh && existsSync(file)) return { status: 200, html: readFileSync(file, "utf8") };
  const res = await safeFetch(new URL(SOURCE_ORIGIN + path));
  const html = await res.text();
  if (res.status === 200) {
    mkdirSync(SNAPSHOT, { recursive: true });
    writeFileSync(file, html);
  }
  return { status: res.status, html };
}

/** A file referred to by a page: an image or a PDF. Only the source site's two asset folders are read. */
export async function getAsset(address: string): Promise<{ status: number; bytes: Buffer; url: URL }> {
  const url = new URL(address, SOURCE_ORIGIN);
  if (!/^\/(public|home-assets)\//.test(url.pathname)) throw new Error(`Refused: asset outside the old asset folders: ${url.href}`);
  url.protocol = new URL(SOURCE_ORIGIN).protocol;
  const res = await safeFetch(url);
  return { status: res.status, bytes: Buffer.from(await res.arrayBuffer()), url };
}

export type ImageType = "jpg" | "png" | "gif" | "webp";

/** The type is read from the bytes, not trusted from the name. SVG is refused because it can carry script. */
export function imageType(b: Buffer): ImageType | null {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString() === "GIF8") return "gif";
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
}

/** Signs of active content in a PDF. Compressed object streams can hide these, so a clean result is not proof. */
export function pdfWarnings(b: Buffer): string[] {
  /* compressed data inside streams matches short names by chance, so it is left out */
  const text = b.toString("latin1").replace(/\bstream\r?\n[\s\S]*?endstream/g, "");
  return ["/JavaScript", "/JS", "/Launch", "/EmbeddedFile", "/OpenAction", "/SubmitForm"].filter((key) =>
    new RegExp(`${key}(?![A-Za-z])`).test(text));
}
