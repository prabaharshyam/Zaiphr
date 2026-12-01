"use client";

import { useEffect, useRef } from "react";
import { MARK_PATHS } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * The Zaiphr mark drawn as a faint grid of small squares. Squares near the pointer light up
 * in the signature colour and fade out, leaving a short trail. Inspired by the pixel-logo
 * hero on appliedcompute.com.
 *
 * Canvas-only and idle when nothing is lit, so it costs nothing while the pointer is away.
 * Touch devices and reduced-motion users see the static grid.
 */
export function PixelField({
  className,
  tone = "light",
  cell = 11,
  radius = 90,
}: {
  className?: string;
  /** "light" for paper backgrounds, "dark" for ink backgrounds. */
  tone?: "light" | "dark";
  /** Cell pitch in CSS pixels. */
  cell?: number;
  /** Glow radius in CSS pixels. */
  radius?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const base = tone === "light" ? "rgba(10,12,16,0.09)" : "rgba(237,238,242,0.08)";
    const glowStroke = tone === "light" ? "rgba(79,107,0,0.55)" : "rgba(200,255,46,0.8)";
    const glowFill = [200, 255, 46];
    const interactive = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let cells: { x: number; y: number }[] = [];
    let heat = new Float32Array(0);
    let index = new Int32Array(0); // grid position -> cell index (-1 if empty)
    let raf = 0;
    let w = 0;
    let h = 0;
    const size = cell - 3; // square size; the rest is the gap

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.floor(w / cell);
      rows = Math.floor(h / cell);
      // Hidden (e.g. display:none on phones) or too small: nothing to draw. getImageData on a
      // zero-size canvas throws, which would take the whole page down.
      if (cols < 2 || rows < 2) {
        cells = [];
        heat = new Float32Array(0);
        index = new Int32Array(0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      // Rasterise the mark at grid resolution and keep the cells it covers.
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d")!;
      const markW = 661;
      const markH = 523;
      const scale = Math.min(cols / markW, rows / markH) * 0.92;
      o.translate((cols - markW * scale) / 2, (rows - markH * scale) / 2);
      o.scale(scale, scale);
      o.fill(new Path2D(MARK_PATHS.brackets));
      o.fill(new Path2D(MARK_PATHS.slash));
      const data = o.getImageData(0, 0, cols, rows).data;

      cells = [];
      index = new Int32Array(cols * rows).fill(-1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (data[(r * cols + c) * 4 + 3] > 96) {
            index[r * cols + c] = cells.length;
            cells.push({ x: c * cell + (w - cols * cell) / 2, y: r * cell + (h - rows * cell) / 2 });
          }
        }
      }
      heat = new Float32Array(cells.length);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let active = false;
      for (let i = 0; i < cells.length; i++) {
        const { x, y } = cells[i];
        const t = heat[i];
        if (t > 0.02) {
          active = true;
          ctx.fillStyle = `rgba(${glowFill[0]},${glowFill[1]},${glowFill[2]},${(tone === "light" ? 0.85 : 0.75) * t})`;
          ctx.fillRect(x, y, size, size);
          ctx.strokeStyle = glowStroke;
          ctx.globalAlpha = Math.min(1, t * 1.2);
          ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
          ctx.globalAlpha = 1;
        } else {
          heat[i] = 0;
          ctx.strokeStyle = base;
          ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
        }
      }
      return active;
    };

    const loop = () => {
      for (let i = 0; i < heat.length; i++) heat[i] *= 0.92;
      raf = draw() ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (!cells.length || px < -radius || py < -radius || px > rect.width + radius || py > rect.height + radius) return;
      const ox = (w - cols * cell) / 2;
      const oy = (h - rows * cell) / 2;
      const span = Math.ceil(radius / cell);
      const cc = Math.floor((px - ox) / cell);
      const cr = Math.floor((py - oy) / cell);
      for (let r = cr - span; r <= cr + span; r++) {
        if (r < 0 || r >= rows) continue;
        for (let c = cc - span; c <= cc + span; c++) {
          if (c < 0 || c >= cols) continue;
          const i = index[r * cols + c];
          if (i < 0) continue;
          const d = Math.hypot(cells[i].x + size / 2 - px, cells[i].y + size / 2 - py);
          if (d < radius) heat[i] = Math.max(heat[i], 1 - d / radius);
        }
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const safeBuild = () => {
      try {
        build();
      } catch {
        // Decorative only: never let the effect break the page.
        cells = [];
        heat = new Float32Array(0);
      }
    };
    safeBuild();
    const ro = new ResizeObserver(() => safeBuild());
    ro.observe(canvas);
    if (interactive) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [cell, radius, tone]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none block", className)} />;
}
