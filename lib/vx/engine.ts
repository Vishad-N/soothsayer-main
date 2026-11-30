/* Mounts a drawing into an element, redraws it when the element changes size and animates it only while it is
   on screen. One animation frame loop and one pair of observers are shared by every background on the page. */
import { rng } from "./geometry";
import { KIND, type Art, type Box, type DrawOptions, type VxKind } from "./kinds";

export interface MountOptions extends DrawOptions { kind: VxKind; seed: number; variant: string }
interface Item extends MountOptions {
  el: HTMLElement; w: number; h: number; built: boolean; seen: boolean; tick?: Art["tick"];
}

/* Still lines and moving parts go on separate layers, so the still ones are painted only once. */
const MOVING = ".p,.tw,.spin,.fl,.stream,.lvl,.needle,.smoke,.ping,.vox,.bars,.web,.fs-go,.fs-link,.fs-glint,.nx-fire,.nx-bar,.oc-row";

const items = new Map<Element, Item>();
const live = new Set<Item>();
const dirty = new Set<Element>();
let frame = 0;
let last = 0;
let wait = 0;
let seen: IntersectionObserver | undefined;
let size: ResizeObserver | undefined;

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function loop(t: number) {
  frame = 0;
  if (t - last > 31) { last = t; live.forEach((it) => it.tick?.(t, it.el)); }
  if (live.size) frame = requestAnimationFrame(loop);
}

function run(it: Item) {
  const on = it.seen && it.built;
  it.el.classList.toggle("on", on);
  if (on && it.tick && !reduced()) {
    live.add(it);
    if (!frame) frame = requestAnimationFrame(loop);
  } else live.delete(it);
}

function split(el: HTMLElement) {
  const base = el.firstElementChild;
  if (!base || !base.querySelector(MOVING)) return;
  const top = base.cloneNode(true) as Element;
  base.querySelectorAll(MOVING).forEach((n) => n.remove());
  (function prune(n: Element) {
    Array.from(n.children).forEach((c) => {
      if (c.matches(MOVING)) return;
      prune(c);
      if (!c.children.length) c.remove();
    });
  })(top);
  el.append(top);
}

const sheet = (x: number, y: number, w: number, h: number, html: string) =>
  `<svg viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" style="left:${x}px;top:${y}px" focusable="false">${html}</svg>`;

/* these keep their shapes clear of what is in front of them */
const AVOIDING: ReadonlySet<VxKind> = new Set<VxKind>(["foresight", "nexus", "outcomes"]);

/* The boxes of each line of text, and of the controls and pictures, that sit in front of a background. */
function wordsOver(el: HTMLElement): Box[] {
  const section = el.parentElement;
  if (!section) return [];
  const origin = el.getBoundingClientRect(), range = document.createRange(), boxes: Box[] = [];
  const add = ({ left, top, width, height }: DOMRect) => {
    if (width > 1 && height > 1) boxes.push({ x: left - origin.left, y: top - origin.top, w: width, h: height });
  };
  section.querySelectorAll("h1,h2,h3,h4,p,li,dt,dd,label").forEach((node) => {
    if (el.contains(node)) return;
    range.selectNodeContents(node);
    Array.from(range.getClientRects()).forEach(add);
  });
  section.querySelectorAll(".btn,figure,form,input,.fx-card,.crumbs a,.crumbs span,.ih-second").forEach((node) => add(node.getBoundingClientRect()));
  /* at the top of a page the header sits over the sky, so nothing is joined up under it */
  if (section.classList.contains("hero")) boxes.push({ x: 0, y: 0, w: el.clientWidth, h: 104 });
  return boxes;
}

function build(it: Item) {
  const w = Math.round(it.el.clientWidth), h = Math.round(it.el.clientHeight);
  if (w < 60 || h < 40 || (w === it.w && Math.abs(h - it.h) < 2)) return;
  it.w = w; it.h = h;
  const avoid = AVOIDING.has(it.kind) ? wordsOver(it.el) : undefined;
  const art = KIND[it.kind](w, h, rng(it.seed), it.variant, { uid: it.uid, pins: it.pins, avoid });
  if (art.tiles) it.el.innerHTML = art.tiles.map((a) => sheet(a.x, a.y, a.w, a.h, a.html)).join("");
  else { it.el.innerHTML = sheet(0, 0, w, h, art.html ?? ""); split(it.el); }
  it.tick = art.tick; it.built = true;
  it.tick?.(performance.now(), it.el);
  run(it);
}

function observers() {
  seen ??= new IntersectionObserver((entries) => entries.forEach((e) => {
    const it = items.get(e.target);
    if (!it) return;
    it.seen = e.isIntersecting;
    if (it.seen) build(it);
    run(it);
  }), { rootMargin: "120px 0px" });
  size ??= new ResizeObserver((entries) => {
    entries.forEach((e) => dirty.add(e.target));
    clearTimeout(wait);
    wait = window.setTimeout(() => {
      dirty.forEach((el) => { const it = items.get(el); if (it) build(it); });
      dirty.clear();
    }, 140);
  });
  return { seen, size };
}

/** Draws into `el` and returns the function that removes it again. */
export function mountBackdrop(el: HTMLElement, options: MountOptions): () => void {
  const o = observers();
  const item: Item = { ...options, el, w: 0, h: 0, built: false, seen: false };
  items.set(el, item);
  build(item);
  o.seen.observe(el);
  o.size.observe(el);
  /* labels are measured with the mono face, and a sky keeps clear of words in their final faces,
     so both are drawn again once the fonts have loaded */
  if (options.kind === "world" || AVOIDING.has(options.kind)) {
    const fonts = options.kind === "world" ? document.fonts.load('700 12.5px "JetBrains Mono"') : document.fonts.ready;
    fonts.then(() => {
      if (items.get(el) === item) { item.w = 0; build(item); }
    }).catch(() => {});
  }
  return () => {
    o.seen.unobserve(el);
    o.size.unobserve(el);
    items.delete(el);
    live.delete(item);
    dirty.delete(el);
    el.classList.remove("on");
    el.innerHTML = "";
  };
}
