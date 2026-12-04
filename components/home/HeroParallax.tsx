"use client";

import { useEffect, useRef } from "react";

/* a mouse on a wide screen, and no request for less motion; phones and touch screens do none of this */
const FOLLOWS = "(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)";
/* tracking stays off until the page has been still this long */
const SCROLL_REST = 180;
/* how quickly the layers catch up with the pointer: the time, in ms, to close most of the gap */
const EASE = 110;

/** Moves every `[data-depth]` element in the hero a little as the mouse moves. It only writes `translate`,
    which the browser can apply without laying the page out again, and it does no work at all while the
    page is scrolling, while the hero is off screen, or once the layers have arrived. */
export function HeroParallax() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = marker.current!.parentElement!;
    const query = matchMedia(FOLLOWS);
    let stop = () => {};

    const start = () => {
      stop();
      stop = () => {};
      if (!query.matches) return;

      const layers = Array.from(hero.querySelectorAll<HTMLElement | SVGElement>("[data-depth]"), (el) => ({ el, depth: Number(el.dataset.depth) }));
      let goalX = 0, goalY = 0, x = 0, y = 0;
      let frame = 0, before = 0, scrolledAt = -Infinity, visible = true;

      const draw = (now: number) => {
        const step = 1 - Math.exp(-Math.min(64, now - before) / EASE);
        before = now;
        x += (goalX - x) * step;
        y += (goalY - y) * step;
        const arrived = Math.abs(goalX - x) < .002 && Math.abs(goalY - y) < .002;
        if (arrived) { x = goalX; y = goalY; }
        /* whole device pixels, so moving text stays sharp */
        const ratio = devicePixelRatio || 1, snap = (v: number) => Math.round(v * ratio) / ratio;
        for (const { el, depth } of layers) el.style.translate = `${snap(-x * depth)}px ${snap(-y * depth * .6)}px`;
        frame = arrived ? 0 : requestAnimationFrame(draw);
      };
      const run = () => { if (!frame) { before = performance.now(); frame = requestAnimationFrame(draw); } };
      const halt = () => { cancelAnimationFrame(frame); frame = 0; };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !visible || performance.now() - scrolledAt < SCROLL_REST) return;
        const r = hero.getBoundingClientRect();
        /* -1 to 1 from the middle of the hero */
        goalX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        goalY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        run();
      };
      const rest = () => { if (performance.now() - scrolledAt >= SCROLL_REST) { goalX = 0; goalY = 0; run(); } };
      /* scrolling: stop where they are, so nothing competes with the scroll */
      const scrolled = () => { scrolledAt = performance.now(); halt(); };

      const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) halt(); });
      view.observe(hero);
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", rest, { passive: true });
      addEventListener("scroll", scrolled, { passive: true });
      addEventListener("wheel", scrolled, { passive: true });
      hero.setAttribute("data-parallax", "");

      stop = () => {
        halt();
        view.disconnect();
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", rest);
        removeEventListener("scroll", scrolled);
        removeEventListener("wheel", scrolled);
        hero.removeAttribute("data-parallax");
        for (const { el } of layers) el.style.translate = "";
      };
    };

    query.addEventListener("change", start);
    start();
    return () => { query.removeEventListener("change", start); stop(); };
  }, []);

  return <span ref={marker} hidden />;
}
