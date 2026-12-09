/**
 * Decoy addresses only (docs/honeytokens.md). The matcher keeps this off every real page, file and form.
 * No page links to these, and they are deliberately absent from robots.txt and the sitemap.
 */
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { alert, describe, inspect } from "./lib/decoys";

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;
  const hit = inspect(request.nextUrl, request.headers);
  const entry = describe(hit.level, request.method, pathname, request.headers);

  console.warn(`SECURITY-DECOY ${JSON.stringify(entry)}`);
  event.waitUntil(alert(entry));

  return new NextResponse(hit.body, {
    status: hit.status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      /* a cached reply would never reach this code, so the next visit would go unseen */
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: [
    "/.env",
    "/.env.local",
    "/.env.production",
    "/.env.backup",
    "/.git/config",
    "/wp-login.php",
    "/wp-config.php",
    "/wp-config.php.bak",
    "/xmlrpc.php",
    "/wp-admin/:path*",
    "/phpmyadmin/:path*",
    "/administrator/:path*",
    "/backup.zip",
    "/backup.sql",
    "/database.sql",
    "/api/internal/:path*",
  ],
};
