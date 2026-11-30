import type { SchemaTypeDefinition } from "sanity";
import { blogPost, mediaArticle } from "./article";
import { body } from "./body";
import { caseStudy } from "./caseStudy";
import { jobOpening } from "./jobOpening";

export const schemaTypes: SchemaTypeDefinition[] = [caseStudy, blogPost, mediaArticle, jobOpening, body];
