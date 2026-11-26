"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { INDUSTRY_LINKS, MEGA_MENU, PAGES, headerTheme, page } from "@/lib/routes";
import { Button } from "../ui/Button";
import { Logo } from "./Logo";
import { openSearch } from "./openSearch";

/* the order of the top bar; the two with a dropdown are named in MENUS */
const PRIMARY = ["bespoke-ai", "augent", "services", "industries", "case-studies", "about", "careers"] as const;

type Menu = { label: string; className: string; links: readonly { href: string; name: string; summary: string }[] };
const MENUS: Partial<Record<(typeof PRIMARY)[number], Menu>> = {
  "bespoke-ai": { label: "Show Bespoke AI capabilities", className: "mega", links: MEGA_MENU },
  industries: { label: "Show industry pages", className: "mega mega-ind", links: INDUSTRY_LINKS },
};

export function Header() {
  const pathname = usePathname();
  const theme = headerTheme(pathname);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  /* the page key of the dropdown opened by its button */
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => { setOpen(false); setMenu(null); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* following a link closes the menus; a focused link would otherwise hold the dropdown open */
  const onNavigate = (e: MouseEvent) => {
    const link = (e.target as Element).closest("a");
    if (!link) return;
    link.blur();
    setOpen(false);
    setMenu(null);
  };

  const item = (key: (typeof PAGES)[number]["key"]) => {
    const p = page(key);
    /* "page" for the page itself, "true" for the section a sub-page belongs to */
    const current = pathname === p.href ? "page" : p.href !== "/" && pathname.startsWith(`${p.href}/`) ? "true" : undefined;
    return <Link key={key} href={p.href} aria-current={current}>{p.label}</Link>;
  };

  const withMenu = (key: (typeof PRIMARY)[number]) => {
    const m = MENUS[key];
    if (!m) return item(key);
    return (
      <div key={key} className={menu === key ? "has-menu show" : "has-menu"}>
        {item(key)}
        <button type="button" className="menu-t" aria-expanded={menu === key} aria-label={m.label} onClick={() => setMenu((v) => (v === key ? null : key))}>
          <svg viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <div className={m.className}>
          {m.links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}><strong>{l.name}</strong><span>{l.summary}</span></Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={["top", `top-${theme}`, solid && "solid", open && "open"].filter(Boolean).join(" ")} onClick={onNavigate}>
        <div className="top-in">
          <Link className="brand" href="/"><Logo /></Link>
          <nav className="links" aria-label="Primary">
            {PRIMARY.map(withMenu)}
          </nav>
          <button type="button" className="search-t" aria-label="Search the site" onClick={openSearch}>
            <svg viewBox="0 0 20 20">
              <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            <kbd>Ctrl K</kbd>
          </button>
          <Button href="/contact" kind="sky">Talk to us</Button>
          <button type="button" className="burger" aria-expanded={open} aria-controls="drawer" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            <i /><i />
          </button>
        </div>
        <div id="drawer" className="drawer">
          {PAGES.map((p) => (p.key !== "industries" ? item(p.key) : (
            /* the industry pages sit together under their hub, across the full width */
            <div key={p.key} className="drawer-group">
              {item(p.key)}
              {INDUSTRY_LINKS.map((l) => (
                <Link key={l.href} className="sub" href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.name}</Link>
              ))}
            </div>
          )))}
          <a href="https://soothsayeranalytics.com/media" target="_blank" rel="noopener">Media</a>
          <a href="https://soothsayeranalytics.com/blog" target="_blank" rel="noopener">Blog</a>
        </div>
      </header>
    </>
  );
}
