/** Brings images and PDFs across, keeping their old folders and names. Images are saved as WebP. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, normalize, sep } from "node:path";
import { getAsset, imageType, ROOT, SOURCE_ORIGIN } from "./source.ts";
import { toWebp, webpName } from "./webp.ts";

/* a file served at /public/x has to sit at public/public/x */
const WEB_ROOT = join(ROOT, "public");

/** Where a source path is saved, refusing anything that would step outside the web folder. */
export function localFile(pathname: string): string {
  const clean = decodeURIComponent(pathname);
  if (/[\u0000-\u001f\\<>:"|?*]/.test(clean) || clean.split("/").includes("..")) throw new Error(`Unsafe file name: ${JSON.stringify(clean)}`);
  const file = normalize(join(WEB_ROOT, clean));
  if (!file.startsWith(WEB_ROOT + sep)) throw new Error(`Outside the web folder: ${clean}`);
  return file;
}

/* each part is encoded in full: the server does not find a file whose "&" is left as it is */
export const webPath = (pathname: string) => decodeURIComponent(pathname).split("/").map(encodeURIComponent).join("/");

export function save(file: string, bytes: Buffer) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, bytes);
}

/** Width and height read from the file header, so pages can hold space for each image. */
export function imageSize(b: Buffer): { width: number; height: number } | undefined {
  switch (imageType(b)) {
    case "png": return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    case "gif": return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
    case "jpg": {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const marker = b[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
        if (marker === 0xff) { i++; continue; }
        i += marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9) ? 2 : 2 + b.readUInt16BE(i + 2);
      }
      return undefined;
    }
    case "webp": {
      const kind = b.subarray(12, 16).toString();
      if (kind === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (kind === "VP8L") { const n = b.readUInt32LE(21); return { width: 1 + (n & 0x3fff), height: 1 + ((n >> 14) & 0x3fff) }; }
      return undefined;
    }
    default: return undefined;
  }
}

export interface Fetched { src: string; width?: number; height?: number }

const done = new Map<string, Fetched | string>();

/** Returns the image's path on this site, or a sentence saying why it was not brought across. */
export async function fetchImage(address: string): Promise<Fetched | string> {
  let url: URL;
  try {
    url = new URL(address.trim(), SOURCE_ORIGIN + "/");
  } catch {
    return `Unreadable image address: ${address}`;
  }
  const known = done.get(url.pathname);
  if (known) return known;
  const result = await (async (): Promise<Fetched | string> => {
    try {
      const target = webpName(url.pathname);
      const file = localFile(target);
      let bytes: Buffer;
      if (existsSync(file)) bytes = readFileSync(file);
      else {
        /* a copy already on disk under its first name is converted without asking the old site again */
        const original = localFile(url.pathname);
        let source: Buffer;
        if (existsSync(original)) source = readFileSync(original);
        else {
          const res = await getAsset(url.href);
          if (res.status !== 200) return `Image returned ${res.status}: ${url.pathname}`;
          source = res.bytes;
        }
        const type = imageType(source);
        if (!type) return `Not a JPEG, PNG, GIF or WebP, so not saved: ${url.pathname}`;
        bytes = await toWebp(source, type);
        save(file, bytes);
      }
      return { src: webPath(target), ...imageSize(bytes) };
    } catch (error) {
      return `${(error as Error).message}`;
    }
  })();
  done.set(url.pathname, result);
  return result;
}
