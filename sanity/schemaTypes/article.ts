import { defineField, defineType } from "sanity";
import { cover, groups, seo, slug, title } from "./shared";

/** Blog posts and media articles have the same fields. */
const article = (name: "blogPost" | "mediaArticle", label: string) =>
  defineType({
    name,
    title: label,
    type: "document",
    groups,
    fields: [
      title,
      slug,
      defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3, validation: (rule) => rule.max(300) }),
      defineField({ name: "author", title: "Author", type: "string" }),
      defineField({ name: "tag", title: "Topic", type: "string" }),
      cover,
      defineField({ name: "body", title: "Body", type: "body" }),
      defineField({ name: "publishedAt", title: "Publication date", type: "datetime", initialValue: () => new Date().toISOString(), validation: (rule) => rule.required() }),
      ...seo,
    ],
    orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
    preview: { select: { title: "title", subtitle: "publishedAt", media: "cover" } },
  });

export const blogPost = article("blogPost", "Blog post");
export const mediaArticle = article("mediaArticle", "Media article");
