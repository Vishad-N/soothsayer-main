import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: new URL(p.href, SITE_URL).toString() }));
}
