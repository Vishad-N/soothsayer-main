"use client";

import { useEffect, useRef } from "react";
import { createSystemScene } from "@/lib/canvas/system";

/** The live background of the Bespoke AI hero: a model with its pipeline, application and operations. */
export function SystemScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => createSystemScene(canvas.current!).destroy, []);
  return <canvas ref={canvas} className="hb-scene" aria-hidden="true" />;
}
