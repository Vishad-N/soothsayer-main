/** The static pages carried over from the old site (content/pages.json). */
import type { Block, Picture } from "./types.ts";

export type VideoItem =
  | { kind: "youtube"; id: string; title: string; date: string; thumb?: Picture }
  | { kind: "file"; file: string; title: string; date: string; thumb?: Picture }
  | { kind: "link"; href: string; title: string; date: string };

export type PageSection =
  | { type: "text"; blocks: Block[] }
  | { type: "cases"; heading: string; slugs: string[] }
  | { type: "videos"; blocks: Block[]; videos: VideoItem[] }
  | { type: "tabs"; intro: Block[]; tabs: { id: string; label: string; blocks: Block[]; videos: VideoItem[] }[] }
  | { type: "quotes"; heading: string; quotes: { who: string; text: string }[] }
  | { type: "stats"; stats: { value: string; label: string }[] };

export interface PageDoc {
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** The old page offered the contact form. */
  hasForm?: boolean;
  sections: PageSection[];
}
