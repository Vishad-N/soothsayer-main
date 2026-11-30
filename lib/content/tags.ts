export const CONTENT_TYPES = ["caseStudy", "blogPost", "mediaArticle", "jobOpening"] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];
