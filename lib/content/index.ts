/**
 * Everything editors can change, read on the server. It comes from Sanity when a project is configured,
 * and otherwise from the copy in content/ that the migration writes.
 */
import { createClient } from "next-sanity";
import { cache } from "react";
import localCases from "@/content/caseStudies.json";
import localJobs from "@/content/jobs.json";
import localMedia from "@/content/mediaArticles.json";
import localPosts from "@/content/blogPosts.json";
import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";
import type { CaseStudy } from "../data";
import type { ContentType } from "./tags";
import type { ArticleDoc, CaseStudyDoc, JobDoc } from "./types";

/* the Next.js cache does the caching, so the CDN is skipped: it could hand back what was just replaced */
const client = sanityConfigured ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" }) : null;

/* the webhook refreshes at once; the hour is a safety net in case a call is ever missed */
const query = <T,>(type: ContentType, groq: string, params: Record<string, string> = {}) =>
  client!.fetch<T>(groq, params, { cache: "force-cache", next: { tags: [type], revalidate: 3600 } });

const IMAGE_FIELDS = `"src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height`;
const COVER = `"cover": select(defined(cover.asset) => cover{ "alt": coalesce(alt, ""), ${IMAGE_FIELDS} })`;
const BODY = `"body": coalesce(body[]{ ..., _type == "image" => { _key, _type, "alt": coalesce(alt, ""), ${IMAGE_FIELDS} } }, [])`;
const LIVE = `_type == $type && defined(slug.current)`;

const CASE_FIELDS = `"slug": slug.current, title, "listTitle": coalesce(listTitle, title), "summary": coalesce(summary, ""), "industry": coalesce(industry, "cross"), capability, "order": coalesce(order, 999), ${COVER}, "pdf": coalesce(pdfFile.asset->url, pdf), publishedAt, seoTitle, seoDescription`;
const ARTICLE_FIELDS = `"slug": slug.current, title, "excerpt": coalesce(excerpt, ""), author, tag, ${COVER}, publishedAt, seoTitle, seoDescription`;
const JOB_FIELDS = `"slug": slug.current, title, "group": coalesce(group, "India"), "location": coalesce(location, ""), "experience": coalesce(experience, ""), "workType": coalesce(workType, ""), "board": coalesce(board, upper(title)), "order": coalesce(order, 999), "isOpen": coalesce(isOpen, true), seoTitle, seoDescription`;

type Listed<T> = Omit<T, "body">;
const withoutBody = <T extends { body: unknown }>(docs: readonly T[]): Listed<T>[] => docs.map(({ body: _, ...rest }) => rest);
const one = <T extends { slug: string }>(docs: readonly T[], slug: string) => docs.find((d) => d.slug === slug) ?? null;

/* case studies */
const cases = localCases as unknown as CaseStudyDoc[];

export const getCaseStudyList = cache(async (): Promise<Listed<CaseStudyDoc>[]> =>
  client
    ? query("caseStudy", `*[${LIVE}] | order(coalesce(order, 999) asc, publishedAt desc){ ${CASE_FIELDS} }`, { type: "caseStudy" })
    : withoutBody(cases));

export const getCaseStudy = cache(async (slug: string): Promise<CaseStudyDoc | null> =>
  client
    ? query("caseStudy", `*[${LIVE} && slug.current == $slug][0]{ ${CASE_FIELDS}, ${BODY} }`, { type: "caseStudy", slug })
    : one(cases, slug));

/** The short form that lists, filters and search use. */
export const getCases = cache(async (): Promise<CaseStudy[]> =>
  (await getCaseStudyList()).map((c) => ({ slug: c.slug, title: c.listTitle, industry: c.industry })));

/* blog posts and media articles */
export type ArticleType = "blogPost" | "mediaArticle";
const localArticles = { blogPost: localPosts, mediaArticle: localMedia } as unknown as Record<ArticleType, ArticleDoc[]>;

export const getArticleList = cache(async (type: ArticleType): Promise<Listed<ArticleDoc>[]> =>
  client
    ? query(type, `*[${LIVE}] | order(publishedAt desc){ ${ARTICLE_FIELDS} }`, { type })
    : withoutBody(localArticles[type]));

export const getArticle = cache(async (type: ArticleType, slug: string): Promise<ArticleDoc | null> =>
  client
    ? query(type, `*[${LIVE} && slug.current == $slug][0]{ ${ARTICLE_FIELDS}, ${BODY} }`, { type, slug })
    : one(localArticles[type], slug));

/* jobs */
const jobs = localJobs as unknown as JobDoc[];

export const getAllJobs = cache(async (): Promise<Listed<JobDoc>[]> =>
  client
    ? query("jobOpening", `*[${LIVE}] | order(coalesce(order, 999) asc, title asc){ ${JOB_FIELDS} }`, { type: "jobOpening" })
    : withoutBody(jobs));

export const getOpenJobs = async () => (await getAllJobs()).filter((j) => j.isOpen);

export const getJob = cache(async (slug: string): Promise<JobDoc | null> =>
  client
    ? query("jobOpening", `*[${LIVE} && slug.current == $slug][0]{ ${JOB_FIELDS}, ${BODY} }`, { type: "jobOpening", slug })
    : one(jobs, slug));
