"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A quiet dot-matrix of small squares where a few pixels at a time light up and fade
 * (after the flickering pixel grids on reducto.ai). Decorative and aria-hidden.
 * Runs only while on screen, at ~24fps; reduced-motion users get the still grid.
 * The edges fade out with a radial mask so it sits behind content without framing it.
 */
export function PixelTwinkle({
  className,
  tone = "light",
  cell = 14,
  density = 0.012,
}: {
  className?: string;
  tone?: "light" | "dark";
  /** Cell pitch in CSS pixels. */
  cell?: number;
  /** Share of cells that start lighting up per frame. */
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dot = tone === "light" ? "rgba(10,12,16,0.07)" : "rgba(237,238,242,0.07)";
    const lit = tone === "light" ? [79, 107, 0] : [200, 255, 46];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = cell - 4;

    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let visible = false;

    const build = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(w / cell);
      rows = Math.floor(h / cell);
      heat = new Float32Array(Math.max(0, cols * rows));
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v = heat[y * cols + x];
          if (v > 0.02) {
            ctx.fillStyle = `rgba(${lit[0]},${lit[1]},${lit[2]},${(tone === "light" ? 0.5 : 0.42) * v})`;
          } else {
            ctx.fillStyle = dot;
          }
          ctx.fillRect(x * cell, y * cell, size, size);
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 42) return;
      last = now;
      const n = heat.length;
      if (!n) return;
      for (let i = 0; i < n; i++) if (heat[i] > 0) heat[i] = heat[i] < 0.02 ? 0 : heat[i] * 0.9;
      const spawn = Math.max(1, Math.round(n * density * 0.15));
      for (let k = 0; k < spawn; k++) heat[(Math.random() * n) | 0] = 0.6 + Math.random() * 0.4;
      draw();
    };

    const start = () => {
      if (still || raf || !visible) return;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
  }, [tone, cell, density]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_72%)]", className)}
    />
  );
}
