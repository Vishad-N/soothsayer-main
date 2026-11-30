import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const alt = "Soothsayer Analytics: AI and data science consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when a link to the site is shared. Rendered once, at build time. */
export default async function OpenGraphImage() {
  /* the card is drawn by a renderer that cannot read WebP, so the logo is converted in memory */
  const logo = await sharp(await readFile(join(process.cwd(), "app/assets/logo-white.webp"))).png().toBuffer();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 88, background: "#061F31", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={408} height={104} alt="" />
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15, maxWidth: 940 }}>AI and data science consulting, from strategy to production</div>
      </div>
    ),
    size,
  );
}
