"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { search, type SearchEntry } from "@/lib/search";
import { SmartLink } from "../ui/SmartLink";
import { SEARCH_EVENT } from "./openSearch";

/** Search over every page, capability, training course and case study. Ctrl K or Cmd K. */
export function SearchDialog({ published }: { published: readonly SearchEntry[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const results = search(published, query);

  useEffect(() => {
    const open = () => {
      if (dialog.current!.open) return;
      setQuery("");
      dialog.current!.showModal();
      input.current!.focus();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current!.open) dialog.current!.close();
        else open();
      }
    };
    window.addEventListener(SEARCH_EVENT, open);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(SEARCH_EVENT, open);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const onInputKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); dialog.current!.close(); }
    if (e.key === "Enter") { e.preventDefault(); list.current!.querySelector("a")?.click(); }
  };

  const onClick = (e: MouseEvent) => {
    if (e.target === dialog.current || (e.target as Element).closest("a")) dialog.current!.close();
  };

  return (
    <dialog ref={dialog} className="cmd" aria-label="Search the site" onClick={onClick}>
      <div className="cmd-box">
        <input ref={input} type="search" placeholder="Search pages and case studies" aria-label="Search pages and case studies"
          autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onInputKey} />
        <ul ref={list}>
          {results.map((r) => (
            <li key={`${r.kind}:${r.href}:${r.title}`}>
              <SmartLink href={r.href}><span>{r.title}</span><small>{r.kind}</small></SmartLink>
            </li>
          ))}
          {!results.length && (
            <li><SmartLink href="/contact"><span>No match. Ask the team instead.</span><small>Contact</small></SmartLink></li>
          )}
        </ul>
        <p className="cmd-hint">Enter opens the first result. Esc closes.</p>
      </div>
    </dialog>
  );
}
