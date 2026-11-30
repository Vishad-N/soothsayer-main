/** Every picture the site shows is kept as WebP. */
import sharp from "sharp";
import type { ImageType } from "./source.ts";

/**
 * Converts a JPEG, PNG or GIF without changing its size in pixels. Photographs are compressed at high
 * quality. Drawings and screenshots (PNG) also get a lossless try, and the smaller result is kept.
 * An animated GIF keeps its frames and timing.
 */
export async function toWebp(bytes: Buffer, type: ImageType): Promise<Buffer> {
  if (type === "webp") return bytes;
  if (type === "gif") return sharp(bytes, { animated: true }).webp({ quality: 80, effort: 6 }).toBuffer();
  /* rotate() applies the camera's orientation tag, which would otherwise be lost */
  const picture = () => sharp(bytes).rotate().keepIccProfile();
  const lossy = await picture().webp({ quality: 85, alphaQuality: 100, effort: 6, smartSubsample: true }).toBuffer();
  if (type !== "png") return lossy;
  const lossless = await picture().webp({ lossless: true, effort: 6 }).toBuffer();
  /* lossless is worth a little extra size, because flat colour and fine lettering stay exact */
  return lossless.length <= lossy.length * 1.25 ? lossless : lossy;
}

export const webpName = (pathname: string) => pathname.replace(/\.(jpe?g|png|gif|webp)$/i, "") + ".webp";
