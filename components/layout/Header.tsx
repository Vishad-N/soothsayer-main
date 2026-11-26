"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { MEGA_MENU, PAGES, page } from "@/lib/routes";
import { Button } from "../ui/Button";
import { Logo } from "./Logo";
import { openSearch } from "./openSearch";

const PRIMARY = ["augent", "services", "industries", "case-studies", "about", "careers"] as const;

export function Header() {
  const pathname = usePathname();
  const theme = PAGES.find((p) => p.href === pathname)?.header ?? "light";
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => { setOpen(false); setMenu(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* following a link closes the menus; a focused link would otherwise hold the dropdown open */
  const onNavigate = (e: MouseEvent) => {
    const link = (e.target as Element).closest("a");
    if (!link) return;
    link.blur();
    setOpen(false);
    setMenu(false);
  };

  const item = (key: (typeof PAGES)[number]["key"]) => {
    const p = page(key);
    return <Link key={key} href={p.href} aria-current={pathname === p.href ? "page" : undefined}>{p.label}</Link>;
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={["top", `top-${theme}`, solid && "solid", open && "open"].filter(Boolean).join(" ")} onClick={onNavigate}>
        <div className="top-in">
          <Link className="brand" href="/"><Logo /></Link>
          <nav className="links" aria-label="Primary">
            <div className={menu ? "has-menu show" : "has-menu"}>
              {item("bespoke-ai")}
              <button type="button" className="menu-t" aria-expanded={menu} aria-label="Show Bespoke AI capabilities" onClick={() => setMenu((v) => !v)}>
                <svg viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
              <div className="mega">
                {MEGA_MENU.map((m) => (
                  <Link key={m.href} href={m.href}><strong>{m.name}</strong><span>{m.summary}</span></Link>
                ))}
              </div>
            </div>
            {PRIMARY.map(item)}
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
          {PAGES.map((p) => item(p.key))}
          <a href="https://soothsayeranalytics.com/media" target="_blank" rel="noopener">Media</a>
          <a href="https://soothsayeranalytics.com/blog" target="_blank" rel="noopener">Blog</a>
        </div>
      </header>
    </>
  );
}
