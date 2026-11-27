import { CAPABILITIES, live } from "./data";

export type PageKey =
  | "index" | "bespoke-ai" | "augent" | "services" | "industries"
  | "case-studies" | "about" | "careers" | "contact";

export interface Page { key: PageKey; href: string; label: string; header: "dark" | "light" }

/** `header` is the colour of the header text while it sits over the top of the page. */
export const PAGES: readonly Page[] = [
  { key: "index", href: "/", label: "Home", header: "dark" },
  { key: "bespoke-ai", href: "/bespoke-ai", label: "Bespoke AI", header: "dark" },
  { key: "augent", href: "/augent", label: "AuGENT", header: "dark" },
  { key: "services", href: "/services", label: "Services", header: "light" },
  { key: "industries", href: "/industries", label: "Industries", header: "dark" },
  { key: "case-studies", href: "/case-studies", label: "Case studies", header: "light" },
  { key: "about", href: "/about", label: "About", header: "dark" },
  { key: "careers", href: "/careers", label: "Careers", header: "light" },
  { key: "contact", href: "/contact", label: "Contact", header: "dark" },
];

export const page = (key: PageKey) => PAGES.find((p) => p.key === key)!;

/* The pages under /industries. Kept here, apart from their copy, so the header does not ship all of it. */
export const INDUSTRY_LINKS: readonly { href: string; name: string; summary: string }[] = [
  { href: "/industries/manufacturing", name: "Manufacturing", summary: "Proven across the manufacturing landscape" },
  { href: "/industries/energy", name: "Energy", summary: "From the pipe wall to the power grid" },
  { href: "/industries/supply-chain-retail", name: "Supply Chain & Retail", summary: "From the forecast to the front door" },
  { href: "/industries/finance", name: "Finance", summary: "From the invoice to the investment case" },
  { href: "/industries/insurance", name: "Insurance", summary: "From the first notice of loss to the renewal" },
  { href: "/industries/healthcare", name: "Healthcare", summary: "From the bedside to the back office" },
];

/** Industry pages open on a dark hero, like the hub above them. */
export const headerTheme = (pathname: string) =>
  PAGES.find((p) => p.href === pathname)?.header ??
  (pathname.startsWith("/preview/") || INDUSTRY_LINKS.some((l) => l.href === pathname) ? "dark" : "light");

export interface FooterLink { label: string; href: string }

export const FOOTER_COLUMNS: readonly { title: string; links: FooterLink[] }[] = [
  { title: "What we build", links: [
    { label: "Bespoke AI", href: "/bespoke-ai" },
    { label: "AuGENT platform", href: "/augent" },
    { label: "ESG analytics", href: live("/solutions") },
    { label: "Gen AI transformation", href: live("/gen-ai-for-business-transformation") },
    { label: "Multilingual virtual assistant", href: live("/multilingual-virtual-assistant") },
  ] },
  { title: "Services", links: [
    { label: "AI consulting", href: live("/data-science-consulting") },
    { label: "Strategy and blueprint", href: live("/strategy-blueprint") },
    { label: "Research and development", href: live("/research-and-development") },
    { label: "Corporate training", href: live("/corporate-training") },
    { label: "All services", href: "/services" },
  ] },
  { title: "Industries", links: INDUSTRY_LINKS.map(({ name, href }) => ({ label: name, href })) },
  { title: "Resources", links: [
    { label: "Case studies", href: "/case-studies" },
    { label: "Blog", href: live("/blog") },
    { label: "Podcasts", href: live("/podcasts") },
    { label: "Videos", href: live("/videos") },
    { label: "Media", href: live("/media") },
    { label: "Events", href: live("/events") },
  ] },
  { title: "Company", links: [
    { label: "About us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Philanthropy", href: live("/philanthropy/") },
    { label: "Employee referral", href: live("/employee-referral-program") },
    { label: "Contact", href: "/contact" },
  ] },
];

export const MEGA_MENU = CAPABILITIES.map((c) => ({ href: `/bespoke-ai#${c.id}`, name: c.name, summary: c.summary }));
