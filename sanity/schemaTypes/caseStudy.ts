import { defineField, defineType } from "sanity";
import { cover, groups, seo, slug, title } from "./shared";

const INDUSTRY_OPTIONS = [
  { title: "Manufacturing and automotive", value: "mfg" },
  { title: "Supply chain and retail", value: "retail" },
  { title: "Insurance", value: "ins" },
  { title: "Energy and utilities", value: "energy" },
  { title: "Healthcare", value: "health" },
  { title: "Cross-industry", value: "cross" },
];

const CAPABILITY_OPTIONS = [
  { title: "Generative AI", value: "generative-ai" },
  { title: "Pattern recognition", value: "pattern" },
  { title: "Predictive analytics", value: "predictive" },
  { title: "Optimization", value: "optimization" },
  { title: "Unstructured data", value: "unstructured" },
  { title: "Text analytics and NLP", value: "nlp" },
  { title: "Computer vision", value: "vision" },
  { title: "IoT and big data", value: "iot" },
];

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  groups,
  fields: [
    title,
    slug,
    defineField({ name: "listTitle", title: "Short title for lists", type: "string", description: "Used in lists and on the dot field. The title is used when this is empty." }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (rule) => rule.max(300) }),
    defineField({ name: "industry", title: "Industry", type: "string", options: { list: INDUSTRY_OPTIONS }, initialValue: "cross", validation: (rule) => rule.required() }),
    defineField({ name: "capability", title: "Capability", type: "string", options: { list: CAPABILITY_OPTIONS } }),
    defineField({ name: "order", title: "Position in lists", type: "number", description: "Smaller numbers come first. Studies without a number follow, newest first." }),
    cover,
    defineField({ name: "body", title: "Body", type: "body" }),
    defineField({ name: "pdfFile", title: "PDF", type: "file", options: { accept: "application/pdf" }, description: "Adds the download form to the page. Anyone with the file's address can open it, so never upload anything private." }),
    defineField({ name: "pdf", title: "PDF kept at its old address", type: "string", readOnly: true, hidden: ({ value }) => !value }),
    defineField({ name: "publishedAt", title: "Publication date", type: "datetime" }),
    ...seo,
  ],
  orderings: [{ title: "List order", name: "list", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "industry", media: "cover" } },
});
