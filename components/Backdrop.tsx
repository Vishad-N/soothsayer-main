"use client";

import { useEffect, useId, useRef } from "react";
import { mountBackdrop } from "@/lib/vx/engine";
import type { VxKind } from "@/lib/vx/kinds";
import type { Pin } from "@/lib/vx/pins";

interface Props {
  kind: VxKind;
  /** Change the seed to get a different arrangement of the same drawing. */
  seed: number;
  /** Passed to the drawing: "left", "right", "wide", "band" and so on. */
  variant?: string;
  /** Placement classes from globals.css, such as "vx-hero". */
  className?: string;
  pins?: readonly Pin[];
}

/** A moving vector background that fills its section (or the box its class gives it). */
export function Backdrop({ kind, seed, variant = "", className = "", pins }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^\w-]/g, "");

  useEffect(() => mountBackdrop(ref.current!, { kind, seed, variant, uid, pins }), [kind, seed, variant, uid, pins]);

  /* the office map sizes itself, so it takes no per-kind placement class */
  const classes = ["vx", variant === "offices" ? "" : `vx-${kind}`, className].filter(Boolean).join(" ");

  return <div ref={ref} className={classes} aria-hidden="true" />;
}
