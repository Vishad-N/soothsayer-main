import { defineField, defineType } from "sanity";
import { groups, seo, slug, title } from "./shared";

export const jobOpening = defineType({
  name: "jobOpening",
  title: "Job opening",
  type: "document",
  groups,
  fields: [
    title,
    slug,
    defineField({ name: "isOpen", title: "Open for applications", type: "boolean", initialValue: true, description: "Switch off to close the job. Its address then sends visitors to the careers page." }),
    defineField({ name: "location", title: "Location, as shown", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "group", title: "Location filter", type: "string", options: { list: ["Michigan", "India", "UAE", "Offshore", "Ohio"] }, validation: (rule) => rule.required() }),
    defineField({ name: "experience", title: "Experience", type: "string" }),
    defineField({ name: "workType", title: "Working hours", type: "string" }),
    defineField({ name: "board", title: "Departure board label", type: "string", description: "Capital letters, 24 characters at most.", validation: (rule) => rule.required().max(24) }),
    defineField({ name: "order", title: "Position in lists", type: "number" }),
    defineField({ name: "body", title: "Description", type: "body" }),
    ...seo,
  ],
  preview: {
    select: { title: "title", location: "location", open: "isOpen" },
    prepare: ({ title: name, location, open }) => ({ title: name, subtitle: `${open === false ? "Closed. " : ""}${location ?? ""}` }),
  },
});
