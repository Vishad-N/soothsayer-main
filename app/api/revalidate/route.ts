/**
 * Sanity calls this when something is published. The signature is checked with the shared secret, and the
 * pages that show that kind of document are rebuilt on their next visit.
 */
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TYPES, type ContentType } from "@/lib/content/tags";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) return Response.json({ message: "The webhook secret is not set" }, { status: 500 });

  let parsed: Awaited<ReturnType<typeof parseBody<{ _type?: string }>>>;
  try {
    parsed = await parseBody<{ _type?: string }>(request, secret);
  } catch {
    return Response.json({ message: "The request body could not be read" }, { status: 400 });
  }
  if (!parsed.isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });

  const type = parsed.body?._type as ContentType | undefined;
  if (!type || !CONTENT_TYPES.includes(type)) {
    return Response.json({ message: "Nothing to update for this document type" }, { status: 400 });
  }
  /* expire at once, so the next visit shows what was just published */
  revalidateTag(type, { expire: 0 });
  return Response.json({ revalidated: type });
}
