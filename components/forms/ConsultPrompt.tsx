"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

/* the form and its styles are downloaded the first time they are needed, not with the page */
const ConsultDialog = dynamic(() => import("./ConsultDialog"), { ssr: false });

/** How long after a visit begins the form first appears, and how long after each appearance it returns. */
const FIRST_AFTER = 30_000;
const AGAIN_AFTER = 180_000;
/* if it was left open for most of that time, it still stays away this long after closing */
const AFTER_CLOSE = 30_000;
/* if the moment is wrong, look again shortly */
const RETRY = 5_000;
/* and nobody meets it the instant a page arrives, however overdue it is */
const SETTLE = 5_000;

const DUE = "consult-due";
const SENT = "consult-sent";

/* these pages are the form already, or are what the form asks people to read */
const QUIET = ["/contact", "/privacy-policy", "/terms-conditions", "/preview"];

/* storage can be switched off; the prompt then keeps time for this page load only */
const read = (store: () => Storage, key: string) => { try { return store().getItem(key); } catch { return null; } };
const write = (store: () => Storage, key: string, value: string) => { try { store().setItem(key, value); } catch { /* not kept */ } };
let memoryDue = 0;
let memorySent = false;
const wasSent = () => memorySent || Boolean(read(() => localStorage, SENT));

const dueAt = () => Number(read(() => sessionStorage, DUE)) || memoryDue;
const setDue = (at: number) => { memoryDue = at; write(() => sessionStorage, DUE, String(at)); };

/** Never interrupt: someone typing, another window or menu already open, or a tab nobody is looking at. */
const busy = () =>
  document.hidden ||
  Boolean(document.querySelector('dialog[open], .burger[aria-expanded="true"]')) ||
  Boolean(document.activeElement?.matches("input, textarea, select, [contenteditable=true]"));

/** Offers the consultation form, in a window over the page, on a timer. Once sent, it stays away. */
export function ConsultPrompt() {
  const pathname = usePathname();
  const quiet = QUIET.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  /* loaded stays true after the first showing, so what was typed survives closing */
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (quiet || open || wasSent()) return;
    if (!dueAt()) setDue(Date.now() + FIRST_AFTER);
    let timer: ReturnType<typeof setTimeout>;
    const wait = (ms: number) => {
      timer = setTimeout(() => {
        if (wasSent()) return;
        if (busy()) { wait(RETRY); return; }
        /* the next one is timed from this appearance */
        setDue(Date.now() + AGAIN_AFTER);
        setLoaded(true);
        setOpen(true);
      }, ms);
    };
    wait(Math.max(SETTLE, dueAt() - Date.now()));
    return () => clearTimeout(timer);
    /* a new page starts the timer again, so the grace above applies to every page */
  }, [pathname, quiet, open]);

  const close = useCallback(() => {
    setDue(Math.max(dueAt(), Date.now() + AFTER_CLOSE));
    setOpen(false);
  }, []);
  const sent = useCallback(() => { memorySent = true; write(() => localStorage, SENT, "1"); }, []);

  return loaded ? <ConsultDialog open={open && !quiet} onClose={close} onSent={sent} /> : null;
}
