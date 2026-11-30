import { Montserrat } from "next/font/google";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TagManager } from "@/components/layout/TagManager";
import { IS_PREVIEW, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Soothsayer Analytics | AI and data science consulting",
  description: "Soothsayer Analytics designs, builds and deploys machine learning and AI solutions, from strategy to production.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "Soothsayer Analytics", locale: "en_US", url: "./" },
  twitter: { card: "summary_large_image" },
  ...(IS_PREVIEW ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { themeColor: "#061F31" };

/* Montserrat sets the headings; next/font serves it from this site. */
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

/* Satoshi (body) and Clash Display (footer wordmark) are served by Fontshare. */
const FONTS = [
  "https://api.fontshare.com/v2/css?f[]=clash-display@600&display=swap",
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap",
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={montserrat.variable}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {FONTS.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      </head>
      <body>
        <TagManager />
        {children}
      </body>
    </html>
  );
}
