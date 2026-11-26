/* A canvas that follows the device pixel ratio, redraws on resize and only animates while on screen.
   Nothing is drawn until the canvas has a real size: some preview panels load a page at zero width. */

export interface Size { w: number; h: number }
export interface Scene extends Size { ctx: CanvasRenderingContext2D }
export interface Stage { draw: () => void; destroy: () => void }

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Canvas text uses the same mono face as the micro-labels in the page. */
export const monoFont = (weight: number, size: number) => `${weight} ${size}px "JetBrains Mono", ui-monospace, monospace`;

export function createStage(
  canvas: HTMLCanvasElement,
  { resize, frame, min = 80 }: { resize?: (s: Scene) => void; frame: (s: Scene, time: number) => void; min?: number },
): Stage {
  const reduce = prefersReducedMotion();
  const scene: Scene = { ctx: canvas.getContext("2d")!, w: 0, h: 0 };
  let visible = true;
  let alive = true;
  let raf = 0;
  const ready = () => scene.w >= min && scene.h >= min;
  const loop = (t: number) => {
    raf = 0; /* cleared first, so one bad frame can never stop the animation for good */
    if (!ready()) return;
    frame(scene, t);
    if (visible && !reduce && !raf) raf = requestAnimationFrame(loop);
  };
  const draw = () => { if (alive && !raf) raf = requestAnimationFrame(loop); };
  const sizes = new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    scene.w = r.width; scene.h = r.height;
    if (!ready()) return;
    canvas.width = r.width * d; canvas.height = r.height * d;
    scene.ctx.setTransform(d, 0, 0, d, 0, 0);
    resize?.(scene);
    draw();
  });
  const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) draw(); });
  sizes.observe(canvas);
  view.observe(canvas);
  document.fonts.ready.then(draw);
  return {
    draw,
    destroy() { alive = false; cancelAnimationFrame(raf); sizes.disconnect(); view.disconnect(); },
  };
}
