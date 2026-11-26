/* Animates the learning-curve divider with Motion. When it first comes into view the practice runs appear,
   the flat line learns its way into a curve and a trace follows it. A marker then climbs it on a loop. */
import { areaPath, curvePath, curveY } from "./art/learning";
import { prefersReducedMotion } from "./stage";

/* the marker's climb, kept near the middle so it stays visible on narrow screens */
const FROM = 360, TO = 1180;

export function createLearningCurve(el: Element) {
  let alive = true;
  let teardown = () => {};

  /* with reduced motion the finished drawing from the server stays, and Motion is never downloaded */
  if (!prefersReducedMotion()) {
    import("motion").then(({ animate, inView, stagger }) => {
      if (!alive) return;
      const area = el.querySelector(".lc-area")!, line = el.querySelector(".lc-line")!;
      const trace = el.querySelector<SVGPathElement>(".lc-trace")!, marker = el.querySelector<SVGGElement>(".lc-marker")!;
      const runs = Array.from(el.querySelectorAll<SVGCircleElement>(".lc-run"));
      const running: ReturnType<typeof animate>[] = [];
      let started = false, visible = false;

      const shape = (progress: number) => {
        line.setAttribute("d", curvePath(progress));
        area.setAttribute("d", areaPath(progress));
      };
      const place = (x: number) => marker.setAttribute("transform", `translate(${x.toFixed(1)} ${curveY(x).toFixed(1)})`);

      /* the starting state: a flat line, with nothing else showing yet */
      const reset = () => {
        shape(0);
        runs.forEach((run) => { run.style.opacity = "0"; });
        trace.style.opacity = "0";
        marker.style.opacity = "0";
      };
      /* keeps each new animation in step with whether the divider is on screen */
      const track = (controls: ReturnType<typeof animate>) => {
        running.push(controls);
        if (!visible) controls.pause();
        return controls;
      };

      const play = async () => {
        await Promise.all([
          track(animate(runs, { opacity: [0, 0.9] }, { duration: 0.35, delay: stagger(0.022) })),
          track(animate(0, 1, { duration: 1.9, delay: 0.35, ease: [0.65, 0, 0.35, 1], onUpdate: shape })),
        ]);
        if (!alive) return;
        trace.style.opacity = "1";
        await track(animate(trace, { pathLength: [0, 1] }, { duration: 1.3, ease: "easeInOut" }));
        if (!alive) return;
        place(FROM);
        track(animate(marker, { opacity: [0, 1] }, { duration: 0.4 }));
        track(animate(FROM, TO, { duration: 4.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8, onUpdate: place }));
      };

      reset();
      const stopWatching = inView(el, () => {
        visible = true;
        if (started) running.forEach((c) => c.play());
        else { started = true; play(); }
        return () => {
          visible = false;
          /* only what is still going: calling play() on a finished animation would restart it */
          for (let i = running.length - 1; i >= 0; i--) {
            if (running[i].state === "finished") running.splice(i, 1);
            else running[i].pause();
          }
        };
      }, { amount: 0.6 });

      teardown = () => { stopWatching(); running.forEach((c) => c.stop()); };
    }).catch(() => { /* if Motion cannot load, the finished drawing is still on the page */ });
  }

  return { destroy() { alive = false; teardown(); } };
}
