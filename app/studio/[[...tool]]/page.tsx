import type { Metadata } from "next";
import { sanityConfigured } from "@/sanity/env";
import { Studio } from "./Studio";

export { viewport } from "next-sanity/studio";

export const metadata: Metadata = {
  title: "Content studio | Soothsayer Analytics",
  referrer: "same-origin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-static";
export const generateStaticParams = () => [{ tool: [] }];

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <main style={{ fontFamily: "system-ui", maxWidth: 640, margin: "15vh auto", padding: 24 }}>
        <h1>The content studio is not connected yet</h1>
        <p>Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET, then build the site again. See docs/editing.md.</p>
      </main>
    );
  }
  return <Studio />;
}
