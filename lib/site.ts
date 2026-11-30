import { SITE } from "./data";

/**
 * The public address of the site, used for canonical links, social cards and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL on the host. Without it the production domain is used.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || SITE).replace(/\/+$/, "");

/** Preview deployments must stay out of search engines. */
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
