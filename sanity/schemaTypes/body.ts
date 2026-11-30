import { defineArrayMember, defineField, defineType } from "sanity";
import { cleanHref, youTubeId } from "../../lib/content/links";

/** Rich text shared by every document type. */
export const body = defineType({
  name: "body",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Heading", value: "h2" },
        { title: "Subheading", value: "h3" },
        { title: "Small heading", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Address",
                type: "string",
                description: "A page on this site such as /contact, or a full https:// address. Email and phone links work too.",
                validation: (rule) => rule.required().custom((value) => (!value || cleanHref(value) ? true : "This address cannot be used")),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Description for people who cannot see the picture", type: "string" })],
    }),
    defineArrayMember({
      name: "youtube",
      title: "YouTube video",
      type: "object",
      fields: [
        defineField({
          name: "videoId",
          title: "YouTube link or video ID",
          type: "string",
          validation: (rule) => rule.required().custom((value) => (!value || /^[A-Za-z0-9_-]{11}$/.test(value) || youTubeId(value) ? true : "Paste a YouTube link")),
        }),
        defineField({ name: "title", title: "Title", type: "string" }),
      ],
      preview: { select: { title: "title", subtitle: "videoId" } },
    }),
    defineArrayMember({
      name: "dataTable",
      title: "Table",
      type: "object",
      fields: [
        defineField({
          name: "rows",
          type: "array",
          of: [defineArrayMember({ name: "dataRow", title: "Row", type: "object", fields: [defineField({ name: "cells", type: "array", of: [{ type: "string" }] })] })],
        }),
      ],
      preview: { prepare: () => ({ title: "Table" }) },
    }),
  ],
});
