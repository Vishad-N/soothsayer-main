/*
 * A placeholder. The old address was serving a gambling page, so nothing from it has been read or copied.
 * Replace this with the client's own text, then remove the noindex line and add the page to the sitemap.
 */
import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { Button } from "@/components/ui/Button";
import "@/app/content.css";

export const metadata: Metadata = {
  title: "Philanthropy | Soothsayer Analytics",
  robots: { index: false, follow: true },
};

export default function PhilanthropyPage() {
  return (
    <div className="p-content">
      <PageHero title="Philanthropy" seed={2263} crumbs={[{ label: "Home", href: "/" }, { label: "Philanthropy" }]}
        lede="This page is being updated.">
        <div className="row ph-actions">
          <Button href="/contact" kind="sky">Contact us</Button>
        </div>
      </PageHero>
    </div>
  );
}
