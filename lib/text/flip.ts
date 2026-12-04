/* The headline's change: the "3D Stagger Flip" component (Originkit), turning each character from the old
   headline to the new one. Each character is a box with two faces, the old letter in front and the new
   one on the other face; the box turns a quarter towards the top, one character after the next, on the
   component's spring (stiffness 300, damping 30, mass 1). Driven here by one animation frame loop, with
   no library. Between changes a line is plain text, so it is drawn and read like any other. */

/* milliseconds from one character to the next, from one line to the next, and for one turn to settle */
const STAGGER = 36, LINE = 90, TURN = 560;

/* where a damped spring is, from 0 to 1, a number of seconds after it is let go */
const STIFFNESS = 300, DAMPING = 30, MASS = 1;
const natural = Math.sqrt(STIFFNESS / MASS);
const zeta = DAMPING / (2 * Math.sqrt(STIFFNESS * MASS));
const damped = natural * Math.sqrt(1 - zeta * zeta);
const spring = (s: number) =>
  1 - Math.exp(-zeta * natural * s) * (Math.cos(damped * s) + ((zeta * natural) / damped) * Math.sin(damped * s));

/* a face holds one character in a flex box, which drops a lone ordinary space: this one keeps its width */
const held = (letter: string) => (letter === " " ? " " : letter);

interface Cell {
  box: HTMLElement;
  cube: HTMLElement;
  /* the widths of the old and new letters, in pixels */
  was: number;
  will: number;
  from: string;
  to: string;
  front: HTMLElement;
  next: HTMLElement;
  start: number;
  /* how far round it was last drawn, so a cube that is waiting or has arrived is left alone */
  drawn: number;
}

const span = (className: string, text = "") => {
  const el = document.createElement("span");
  el.className = className;
  el.textContent = text;
  return el;
};

export function createFlip(elements: readonly HTMLElement[]) {
  /* its own list: React empties the caller's as the page is left, before the clean-up that ends here runs */
  const lines = [...elements];
  let frame = 0;
  let target: readonly string[] = lines.map((el) => el.textContent ?? "");

  const settle = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lines.forEach((el, i) => { el.textContent = target[i]; });
  };

  return {
    to(next: readonly string[], instant = false) {
      /* a change that is interrupted starts from where it was heading */
      settle();
      const before = target;
      target = next;
      if (instant) { settle(); return; }

      const cells: Cell[] = [];
      lines.forEach((el, l) => {
        const a = Array.from(before[l]), b = Array.from(next[l]);
        const parts: Node[] = [];
        for (let i = 0; i < Math.max(a.length, b.length); i++) {
          const from = a[i] ?? "", to = b[i] ?? "";
          /* a space in both stays a plain space */
          if (!from.trim() && !to.trim()) { parts.push(document.createTextNode(to)); continue; }
          const box = span("cx-c"), cube = span("cx-cube"), front = span("cx-f", held(from)), second = span("cx-t", held(to));
          cube.append(front, second);
          box.append(cube);
          parts.push(box);
          cells.push({ box, cube, front, next: second, from: held(from), to: held(to), was: 0, will: 0, start: l * LINE + i * STAGGER, drawn: -1 });
        }
        el.replaceChildren(...parts);
      });

      /* measure every letter, new then old: all the writes and then all the reads, so each pass lays out once */
      for (const c of cells) c.front.textContent = c.to;
      const coming = cells.map((c) => c.box.getBoundingClientRect().width);
      for (const c of cells) c.front.textContent = c.from;
      const going = cells.map((c) => c.box.getBoundingClientRect().width);
      const height = (lines[0] ? parseFloat(getComputedStyle(lines[0]).fontSize) : 16) * 1.12;
      cells.forEach((c, i) => {
        c.was = going[i];
        c.will = coming[i];
        c.box.style.setProperty("--h", `${height.toFixed(2)}px`);
        c.box.style.width = `${c.was}px`;
      });

      const end = cells.reduce((last, c) => Math.max(last, c.start + TURN), 0);
      const half = (height / 2).toFixed(2);
      let begun = -1;
      const tick = (now: number) => {
        if (begun < 0) begun = now;
        const t = now - begun;
        if (t >= end) { settle(); return; }
        for (const c of cells) {
          const p = t <= c.start ? 0 : t >= c.start + TURN ? 1 : spring((t - c.start) / 1000);
          if (p === c.drawn) continue;
          c.drawn = p;
          c.cube.style.transform = `translateZ(-${half}px) rotateX(${(90 * p).toFixed(2)}deg)`;
          /* the space eases from the old letter's width to the new one's, so a line never outgrows
             the longer of the two and nothing around it moves */
          /* a width change lays the line out again, so only letters whose widths differ are given one */
          if (c.was !== c.will) c.box.style.width = `${(c.was + (c.will - c.was) * Math.min(1, p)).toFixed(2)}px`;
        }
        frame = requestAnimationFrame(tick);
      };
      tick(performance.now());
    },
    destroy: settle,
  };
}
