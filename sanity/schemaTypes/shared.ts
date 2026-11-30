import { defineField } from "sanity";

export const title = defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() });

export const slug = defineField({
  name: "slug",
  title: "Address (slug)",
  type: "slug",
  description: "The last part of the page address. Changing it after publishing breaks existing links.",
  options: { source: "title", maxLength: 200 },
  validation: (rule) => rule.required(),
});

export const cover = defineField({
  name: "cover",
  title: "Cover picture",
  type: "image",
  options: { hotspot: true },
  fields: [defineField({ name: "alt", title: "Description", type: "string" })],
});

export const seo = [
  defineField({ name: "seoTitle", title: "Search title", type: "string", group: "seo", description: "Shown in the browser tab and in search results. The title is used when this is empty." }),
  defineField({ name: "seoDescription", title: "Search description", type: "text", rows: 3, group: "seo" }),
];

export const groups = [{ name: "seo", title: "Search engines" }];
