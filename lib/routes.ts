import { CAPABILITIES, INDUSTRIES, live, type IndustryKey } from "./data";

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

export interface FooterLink { label: string; href: string }

const industry = (k: IndustryKey): FooterLink => ({ label: INDUSTRIES[k].name, href: `/industries#${k}` });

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
  { title: "Industries", links: (["mfg", "retail", "ins", "energy", "health"] as const).map(industry) },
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
