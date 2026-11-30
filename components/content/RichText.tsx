/**
 * Portable Text, from Sanity or from the migrated copy. Links are checked again here, so an address
 * pasted by an editor is held to the same rule as a migrated one.
 */
import { PortableText, type PortableTextComponents } from "next-sanity";
import { SmartLink } from "@/components/ui/SmartLink";
import { cleanHref, youTubeId } from "@/lib/content/links";
import type { Block, ImageBlock, TableBlock, YouTubeBlock } from "@/lib/content/types";
import { Picture } from "./Picture";
import { VideoCard } from "./VideoCard";

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const href = cleanHref(value?.href);
      return href ? <SmartLink href={href}>{children}</SmartLink> : <>{children}</>;
    },
    underline: ({ children }) => <u>{children}</u>,
  },
  types: {
    image: ({ value }: { value: ImageBlock }) => (value.src ? <figure><Picture image={value} /></figure> : null),
    youtube: ({ value }: { value: YouTubeBlock }) => {
      /* editors may paste the whole link */
      const id = youTubeId(value.videoId ?? "") ?? value.videoId;
      return /^[A-Za-z0-9_-]{11}$/.test(id ?? "") ? <VideoCard video={{ kind: "youtube", id, title: value.title ?? "", date: "" }} /> : null;
    },
    dataTable: ({ value }: { value: TableBlock }) => (
      <div className="table-scroll" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <tbody>{value.rows?.map((r) => <tr key={r._key}>{r.cells?.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    ),
  },
};

/** Headings are moved up or down so the first level under the page title is always an h2. */
function level(blocks: readonly Block[], top: 2 | 3) {
  const used = [...new Set(blocks.flatMap((b) => (b._type === "block" && /^h\d$/.test(b.style) ? [Number(b.style[1])] : [])))].sort();
  return blocks.map((b) =>
    b._type === "block" && /^h\d$/.test(b.style) ? { ...b, style: `h${Math.min(4, top + used.indexOf(Number(b.style[1])))}` } : b);
}

export function RichText({ blocks, top = 2, className = "" }: { blocks: readonly Block[]; top?: 2 | 3; className?: string }) {
  return (
    <div className={`prose ${className}`.trim()}>
      <PortableText value={level(blocks, top) as never} components={components} onMissingComponent={false} />
    </div>
  );
}
