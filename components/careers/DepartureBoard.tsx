"use client";

import { useEffect, useRef } from "react";
import { type Role } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/stage";
import { useRoleFilter } from "./RoleFilter";

const SIZE = 6;
const ABC = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+";
const BLANK = " ";

const experience = (e: string) =>
  e.toUpperCase().replace(" TO ", "-").replace(/ YEARS?/, " YRS").replace("MASTER'S + 12 MONTHS", "MS + 1 YR").replace("SEE POSTING", "ON REQUEST");
const city = (c: string) => c.toUpperCase().replace("LIVONIA AND US SITES", "LIVONIA + US").replace("REMOTE, INDIA", "REMOTE IN");

/** Builds the split-flap cells inside `wrap` and returns the controls for them. */
function createBoard(wrap: HTMLElement, caption: HTMLElement) {
  const reduce = prefersReducedMotion();
  const widths = window.innerWidth <= 860 ? [22, 14, 10] : [24, 12, 10];
  const rows = Array.from({ length: SIZE }, () => {
    const row = document.createElement("div");
    row.className = "brow";
    for (const n of widths) {
      const cells = document.createElement("div");
      cells.className = "cells";
      cells.style.setProperty("--n", String(n));
      for (let i = 0; i < n; i++) cells.append(Object.assign(document.createElement("b"), { textContent: BLANK }));
      row.append(cells);
    }
    wrap.append(row);
    return row;
  });

  const timers = new Map<Element, number>();
  function flip(cell: Element, ch: string, delay: number) {
    clearTimeout(timers.get(cell));
    const set = (c: string) => { cell.textContent = c === " " ? BLANK : c; };
    if (reduce || cell.textContent === ch) return set(ch);
    let left = 2 + (delay % 3);
    const step = () => {
      cell.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.35)" }, { transform: "scaleY(1)" }], 80);
      set(left ? ABC[(Math.random() * ABC.length) | 0] : ch);
      if (left--) timers.set(cell, window.setTimeout(step, 70));
    };
    timers.set(cell, window.setTimeout(step, delay * 14));
  }

  let list: readonly Role[] = [];
  let page = 0;
  function draw() {
    page %= Math.max(1, Math.ceil(list.length / SIZE));
    rows.forEach((row, r) => {
      const role = list[page * SIZE + r];
      const text = role ? [role.board, city(role.city), experience(role.experience)] : [r === 0 && !list.length ? "NO OPENINGS TODAY" : "", "", ""];
      Array.from(row.children).forEach((cells, c) => Array.from(cells.children).forEach((b, i) => flip(b, text[c][i] || " ", r * 3 + i)));
    });
    caption.textContent = list.length
      ? `Roles ${page * SIZE + 1} to ${Math.min(list.length, (page + 1) * SIZE)} of ${list.length}`
      : "No openings for this location";
  }

  return {
    show(next: readonly Role[]) { list = next; page = 0; draw(); },
    turn() { if (list.length > SIZE) { page++; draw(); } },
    destroy() { timers.forEach((t) => clearTimeout(t)); wrap.replaceChildren(); },
  };
}

export function DepartureBoard() {
  const { matching } = useRoleFilter();
  const wrap = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLSpanElement>(null);
  const board = useRef<ReturnType<typeof createBoard>>(null);
  const paused = useRef(false);

  useEffect(() => {
    const b = createBoard(wrap.current!, caption.current!);
    board.current = b;
    const timer = prefersReducedMotion() ? 0 : window.setInterval(() => {
      if (!paused.current && window.scrollY < window.innerHeight) b.turn();
    }, 6500);
    return () => { clearInterval(timer); b.destroy(); board.current = null; };
  }, []);

  useEffect(() => { board.current?.show(matching); }, [matching]);

  return (
    <div className="board" onPointerEnter={() => { paused.current = true; }} onPointerLeave={() => { paused.current = false; }}>
      <div className="board-h" aria-hidden="true"><span>Role</span><span>Where</span><span>Experience</span></div>
      <div ref={wrap} className="board-rows" aria-hidden="true" />
      <div className="board-f">
        <span ref={caption} id="page" />
        <a className="btn btn-sky" href="#roles"><span>See every role and apply</span></a>
      </div>
    </div>
  );
}
