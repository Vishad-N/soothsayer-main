import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Soothsayer Analytics | AI and data science consulting",
  description: "Soothsayer Analytics designs, builds and deploys machine learning and AI solutions, from strategy to production.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Soothsayer Analytics", locale: "en_US", url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#061F31" };

/* Clash Display (headings) and Satoshi (body) are served by Fontshare. */
const FONTS = [
  "https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap",
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap",
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {FONTS.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SearchDialog />
      </body>
    </html>
  );
}
