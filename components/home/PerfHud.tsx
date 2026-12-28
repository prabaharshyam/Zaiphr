"use client";

import { useEffect, useRef } from "react";

/** Preview-only readout (add ?perf to the address): frame times, paint timings, layout shift and page weight. Never built into production. */
export function PerfHud() {
  const box = useRef<HTMLPreElement>(null);
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("perf")) return;
    const el = box.current;
    if (!el) return;
    el.hidden = false;
    let lcp = 0;
    let cls = 0;
    let moved = "";
    let blocked = 0;
    const watch = (type: string, fn: (e: PerformanceEntry) => void) => {
      const o = new PerformanceObserver((list) => list.getEntries().forEach(fn));
      try {
        o.observe({ type, buffered: true });
      } catch {}
      return o;
    };
    const observers = [
      watch("largest-contentful-paint", (e) => (lcp = e.startTime)),
      watch("layout-shift", (e) => {
        const s = e as PerformanceEntry & { value: number; hadRecentInput: boolean };
        if (s.hadRecentInput) return;
        cls += s.value;
        if (s.value > 0.005) {
          const from = (e as PerformanceEntry & { sources?: { node?: Element; previousRect: DOMRect; currentRect: DOMRect }[] }).sources?.[0];
          moved = `${s.value.toFixed(3)} ${String((from?.node as HTMLElement)?.className ?? "").slice(0, 24)} ${[from?.previousRect, from?.currentRect].map((r) => r && `${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`).join(" > ")}`;
        }
      }),
      watch("longtask", (e) => (blocked += Math.max(0, e.duration - 50))),
    ];
    let raf = 0;
    let last = performance.now();
    let frames: number[] = [];
    let shown = last;
    const loop = (now: number) => {
      frames.push(now - last);
      last = now;
      if (now - shown > 1000) {
        const s = [...frames].sort((a, b) => a - b);
        const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
        const kb = (f: (r: PerformanceResourceTiming) => boolean) => Math.round(res.filter(f).reduce((t, r) => t + (r.encodedBodySize || 0), 0) / 1024);
        const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
        const gl = document.createElement("canvas").getContext("webgl2");
        const info = gl?.getExtension("WEBGL_debug_renderer_info");
        const gpu = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : "none";
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
        el.textContent = [
          `fps ${Math.round((1000 * frames.length) / (now - shown))}  p95 ${s[Math.floor(s.length * 0.95)]?.toFixed(0)}ms  max ${s[s.length - 1]?.toFixed(0)}ms`,
          `FCP ${Math.round(fcp)}  LCP ${Math.round(lcp)}  CLS ${cls.toFixed(3)}  blocked ${Math.round(blocked)}ms`,
          `js ${kb((r) => r.name.includes(".js"))}kB  all ${kb(() => true)}kB  req ${res.length}`,
          `${innerWidth}x${innerHeight} @${devicePixelRatio}  cores ${navigator.hardwareConcurrency}  overflow ${document.documentElement.scrollWidth - innerWidth}`,
          `${document.documentElement.className.split(" ").filter((c) => /scene|motion/.test(c)).join(" ")}  y ${Math.round(scrollY)}/${document.documentElement.scrollHeight}`,
          gpu.slice(0, 70),
          moved,
        ].join("\n");
        frames = [];
        shown = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      observers.forEach((o) => o.disconnect());
    };
  }, []);
  return <pre ref={box} hidden className="pointer-events-none fixed left-2 top-20 z-[999] rounded bg-black/80 p-2 font-mono text-[10px] leading-snug text-lime-300" />;
}
