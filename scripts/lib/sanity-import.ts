/** Creates the documents in Sanity. Document ids come from the addresses, so running twice makes no copies. */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import type { ArticleDoc, Block, CaseStudyDoc, JobDoc, Picture } from "../../lib/content/types.ts";
import { localFile } from "./assets.ts";

export interface Content { caseStudies: CaseStudyDoc[]; blogPosts: ArticleDoc[]; mediaArticles: ArticleDoc[]; jobs: JobDoc[] }

/* a dot in an id would hide the document from a public dataset, and ids stop at 128 characters */
export function documentId(type: string, slug: string) {
  const plain = `${type}-${slug}`.replace(/[^A-Za-z0-9_-]/g, "-");
  return plain.length <= 128 ? plain : `${plain.slice(0, 115)}-${createHash("sha1").update(plain).digest("hex").slice(0, 12)}`;
}

export async function importToSanity(content: Content, overwrite: boolean, fail: (line: string) => void): Promise<string> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !dataset || !token) {
    throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_API_WRITE_TOKEN in .env.local, or pass --dry-run.");
  }
  const { createClient } = await import("@sanity/client");
  const client = createClient({ projectId, dataset, token, apiVersion: "2026-11-01", useCdn: false });

  /* Sanity names an asset after its contents, so uploading the same file again returns the same asset */
  const uploads = new Map<string, string>();
  async function upload(kind: "image" | "file", src: string) {
    let id = uploads.get(src);
    if (!id) {
      const file = localFile(src);
      const asset = await client.assets.upload(kind, readFileSync(file), { filename: basename(file) });
      id = asset._id;
      uploads.set(src, id);
    }
    return { _type: "reference" as const, _ref: id };
  }

  const picture = async (p?: Picture) => (p ? { _type: "image", alt: p.alt, asset: await upload("image", p.src) } : undefined);
  const body = (blocks: Block[]) => Promise.all(blocks.map(async (b) =>
    b._type === "image" ? { _type: "image", _key: b._key, alt: b.alt, asset: await upload("image", b.src) }
      : b._type === "dataTable" ? { ...b, rows: b.rows.map((r) => ({ ...r, _type: "dataRow" })) }
        : b));
  const slug = (current: string) => ({ _type: "slug", current });

  let created = 0;
  let kept = 0;
  async function write(type: string, source: { slug: string }, fields: Record<string, unknown>) {
    const doc = { _id: documentId(type, source.slug), _type: type, ...fields, slug: slug(source.slug) };
    const existing = await client.getDocument(doc._id);
    if (existing && !overwrite) { kept++; return; }
    await client.createOrReplace(doc);
    created++;
  }

  const run = async <T extends { slug: string }>(docs: T[], each: (d: T) => Promise<void>) => {
    for (const d of docs) {
      try { await each(d); } catch (error) { fail(`Sanity import of ${d.slug}: ${(error as Error).message}`); }
    }
  };

  await run(content.caseStudies, async ({ cover, pdf, body: blocks, slug: s, ...rest }) =>
    write("caseStudy", { slug: s }, { ...rest, body: await body(blocks), cover: await picture(cover), pdfFile: pdf ? { _type: "file", asset: await upload("file", pdf) } : undefined }));
  for (const [type, docs] of [["blogPost", content.blogPosts], ["mediaArticle", content.mediaArticles]] as const) {
    await run(docs, async ({ cover, body: blocks, slug: s, publishedAt, ...rest }) =>
      write(type, { slug: s }, { ...rest, publishedAt: publishedAt ? `${publishedAt}T12:00:00Z` : undefined, body: await body(blocks), cover: await picture(cover) }));
  }
  await run(content.jobs, async ({ body: blocks, slug: s, ...rest }) => write("jobOpening", { slug: s }, { ...rest, body: await body(blocks) }));

  return `Sanity: ${created} documents written, ${kept} already there and left alone.`;
}
