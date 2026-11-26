import { SITE } from "./data";

/**
 * The public address of this deployment, used for canonical links, social cards and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL on the host. On Vercel the production domain is picked up without it.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : SITE)
).replace(/\/+$/, "");

/** Preview deployments must stay out of search engines. */
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
