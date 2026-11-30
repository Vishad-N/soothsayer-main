import type { MetadataRoute } from "next";
import { getArticleList, getCaseStudyList, getOpenJobs } from "@/lib/content";
import { STATIC_PAGES } from "@/lib/content/pages";
import { INDUSTRY_LINKS, PAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, posts, media, jobs] = await Promise.all([
    getCaseStudyList(), getArticleList("blogPost"), getArticleList("mediaArticle"), getOpenJobs(),
  ]);
  const entry = (path: string, lastModified?: string) => ({ url: new URL(path, SITE_URL).toString(), ...(lastModified ? { lastModified } : {}) });
  /* the philanthropy placeholder is noindex, so it is left out */
  return [
    ...[...PAGES, ...INDUSTRY_LINKS].map((p) => entry(p.href)),
    ...STATIC_PAGES.map((p) => entry(p.path)),
    entry("/blog"),
    entry("/media"),
    ...cases.map((c) => entry(`/case-studies/${c.slug}`, c.publishedAt)),
    ...posts.map((a) => entry(`/blog/${a.slug}`, a.publishedAt)),
    ...media.map((a) => entry(`/media/${a.slug}`, a.publishedAt)),
    ...jobs.map((j) => entry(`/careers/${j.slug}`)),
  ];
}
