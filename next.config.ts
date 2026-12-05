import type { NextConfig } from "next";
import { MOVED } from "./lib/content/links";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const NOINDEX = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

/* Every permanent redirect of the site is set up here and nowhere else. The table of moved pages is shared
   with the code that rewrites links in content. Together with the old jobs below it matches the
   "redirect" rows of migration/url-list.csv, which `npm run verify` checks. A job closed in Sanity is
   redirected temporarily by its own page instead, because it can be opened again. */
const OLD_JOBS = [
  "cloud-big-data-architect", "it-developers", "data-scientist-intern", "business-development-professional-michigan",
  "business-development-executive", "business-development-professional", "technical-writer", "junior-data-scientist",
  "computer-systems-analyst", "software-developer", "business-intelligence-analyst", "junior-data-scientist-hyderabad",
  "it-openings-multiple-roles",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      /* the old site also answered under /index.php */
      { source: "/index.php", destination: "/", permanent: true },
      /* the retail page was /industries/supply-chain-retail; its copy document asks for a 301 */
      { source: "/industries/supply-chain-retail", destination: "/industries/retail", statusCode: 301 },
      { source: "/index.php/:path*", destination: "/:path*", permanent: true },
      ...MOVED.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...OLD_JOBS.map((slug) => ({ source: `/careers/${slug}`, destination: "/careers", permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      /* preview deployments, and the vercel.app address of the live one, stay out of search engines */
      ...(process.env.VERCEL_ENV === "preview" ? [{ source: "/:path*", headers: NOINDEX }] : []),
      { source: "/:path*", has: [{ type: "host" as const, value: "(?<preview>.*)\\.vercel\\.app" }], headers: NOINDEX },
      { source: "/studio/:path*", headers: NOINDEX },
    ];
  },
};

export default nextConfig;
