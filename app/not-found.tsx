import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found | Soothsayer Analytics",
  alternates: { canonical: null },
  openGraph: null,
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="hero s-deep" style={{ minHeight: "70vh", paddingBlock: "180px 96px" }}>
        <div className="wrap">
          <h1>Page not found</h1>
          <p style={{ marginTop: 20 }}>The page you asked for has moved or does not exist.</p>
          <div className="row" style={{ marginTop: 32 }}>
            <Button href="/" kind="sky">Go to the home page</Button>
            <Button href="/contact" kind="line">Contact us</Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
