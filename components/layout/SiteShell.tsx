import type { ReactNode } from "react";
import { getCases } from "@/lib/content";
import { caseHref } from "@/lib/data";
import "@/app/globals.css";
import { ConsultPrompt } from "../forms/ConsultPrompt";
import { CookieNotice } from "./CookieNotice";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SearchDialog } from "./SearchDialog";

/** The header, footer, search and styles of the public site. The content studio does without them. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const published = (await getCases()).map((c) => ({ title: c.title, href: caseHref(c.slug), kind: "Case study" }));
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <SearchDialog published={published} />
      <ConsultPrompt />
      <CookieNotice />
    </>
  );
}
