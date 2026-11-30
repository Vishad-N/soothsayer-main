/** The shapes of the content, whether it comes from Sanity or from the local copy in content/. */
import type { IndustryKey } from "../data";

export interface Span { _type: "span"; _key: string; text: string; marks: string[] }
export interface LinkDef { _type: "link"; _key: string; href: string }
export interface TextBlock {
  _type: "block";
  _key: string;
  style: "normal" | "h2" | "h3" | "h4" | "blockquote";
  listItem?: "bullet" | "number";
  level?: number;
  markDefs: LinkDef[];
  children: Span[];
}
export interface ImageBlock { _type: "image"; _key: string; src: string; alt: string; width?: number; height?: number }
export interface YouTubeBlock { _type: "youtube"; _key: string; videoId: string; title: string }
export interface TableBlock { _type: "dataTable"; _key: string; rows: { _key: string; cells: string[] }[] }
export type Block = TextBlock | ImageBlock | YouTubeBlock | TableBlock;

export interface Picture { src: string; alt: string; width?: number; height?: number }

export interface Seo { seoTitle?: string; seoDescription?: string }

export interface CaseStudyDoc extends Seo {
  slug: string;
  title: string;
  /** The short title used in lists and on the dot field. */
  listTitle: string;
  summary: string;
  industry: IndustryKey;
  capability?: string;
  order: number;
  body: Block[];
  cover?: Picture;
  /** Address of the PDF, a path on this site or a Sanity file address. */
  pdf?: string;
  publishedAt?: string;
}

export interface ArticleDoc extends Seo {
  slug: string;
  title: string;
  excerpt: string;
  author?: string;
  tag?: string;
  cover?: Picture;
  body: Block[];
  publishedAt?: string;
}

export const JOB_GROUPS = ["Michigan", "India", "UAE", "Offshore", "Ohio"] as const;

export interface JobDoc extends Seo {
  slug: string;
  title: string;
  /** Chooses the location filter on the careers page. */
  group: (typeof JOB_GROUPS)[number];
  location: string;
  experience: string;
  workType: string;
  /** The label on the departure board, 24 characters at most. */
  board: string;
  order: number;
  isOpen: boolean;
  body: Block[];
}
