"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";
import { onReady } from "@/lib/ready";
import { CLOSING_ID, sceneTrack, STORY_ID } from "./track";
import type { PhoneLayout, Scene } from "./scene/scene";

/**
 * The fixed 3D layer behind the home page. It loads once the browser is idle, draws only while
 * a transparent section is on screen, and lowers its resolution if the device can't keep up.
 * Without WebGL2, with reduced motion or in data-saver mode the static pixel logo stays instead.
 */
export function HomeCanvas() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    const html = document.documentElement;
    if (!el) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (prefersReducedMotion() || connection?.saveData) {
      html.classList.add("no-scene");
      return () => html.classList.remove("no-scene");
    }

    // Swap the story to its plain layout while its words are hidden, so nothing visibly jumps.
    const unpin = () => {
      const words = document.querySelector<HTMLElement>(".story-inner");
      if (words) words.style.visibility = "hidden";
      requestAnimationFrame(() => {
        if (!gone) html.classList.add("no-scene");
        requestAnimationFrame(() => words?.style.removeProperty("visibility"));
      });
    };

    let scene: Scene | null = null;
    let gone = false;
    let teardown = () => {};
    let off: () => void = () => {};

    // Gets everything ready while the preloader is up, then starts drawing when the page is shown.
    const shown = new Promise<void>((resolve) => {
      off = onReady(resolve);
    });
    const start = async () => {
      try {
        const { createScene } = await import("./scene/scene");
        if (gone) return;
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        canvas.className = "block h-full w-full";
        const phone = window.matchMedia("(max-width: 767px)").matches;
        const cores = navigator.hardwareConcurrency || 4;
        const light = phone || cores <= 4;
        const made = await createScene(canvas, { count: phone ? 1150 : light ? 1800 : 2600, chamfer: phone ? 0.07 : 0.055 });
        if (gone) return made.dispose();
        scene = made;
        await shown;
        if (gone) return;
        el.appendChild(canvas);
        teardown = run(el, made, phone ? 1.6 : 1.75);
      } catch {
        // No WebGL2, or the driver refused: the page reads as a normal, unpinned page.
        if (!gone) unpin();
      }
    };

    const idle = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 120));
    idle(() => void start(), { timeout: 900 });

    return () => {
      gone = true;
      off();
      teardown();
      scene?.dispose();
      el.replaceChildren();
      html.classList.remove("no-scene", "scene-on");
    };
  }, []);

  return (
    <div ref={host} data-home-canvas aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh] overflow-hidden" />
  );
}

function run(el: HTMLElement, scene: Scene, maxDpr: number) {
  const story = document.getElementById(STORY_ID);
  const closing = document.getElementById(CLOSING_ID);
  const windows = document.querySelectorAll("[data-scene-window]");

  // ── Size and quality ─────────────────────────────────────────────
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const floor = Math.min(0.75, dpr);
  // Stands as tall as the screen is with the browser's bars showing.
  const visible = document.createElement("div");
  visible.style.cssText = "position:absolute;top:0;width:0;height:100svh";
  el.appendChild(visible);
  const words = document.querySelector<HTMLElement>("[data-scene-words]");
  const nav = document.querySelector("header nav");
  const stage = document.querySelector<HTMLElement>(".story-stage");
  const storyWords = document.getElementById("story-heading");
  /** The free space between the menu bar and the first line of the opening view. */
  const phoneLayout = (): PhoneLayout => {
    const view = visible.offsetHeight || window.innerHeight;
    const top = ((nav as HTMLElement | null)?.offsetHeight ?? 72) + 6;
    // offsetTop, because the line's entrance animation moves its painted position.
    let first = words ? 0 : view * 0.4;
    for (let n = words; n; n = n.offsetParent as HTMLElement | null) first += n.offsetTop;
    let storyTop = 0;
    for (let n = storyWords; n && n !== stage; n = n.offsetParent as HTMLElement | null) storyTop += n.offsetTop;
    return { view, top, bottom: Math.max(first - 24, top + 60), story: storyWords && stage ? Math.max(storyTop, view * 0.3) : view * 0.55 };
  };
  const resize = (force = false) => {
    const w = el.clientWidth;
    const h = el.clientHeight;
    // Phones resize the viewport as the address bar moves; only react to real changes.
    if (!force && w === width && Math.abs(h - height) < 130) return;
    width = w;
    height = h;
    scene.resize(w, h, dpr, phoneLayout());
  };
  resize(true);
  const onResize = () => resize();
  window.addEventListener("resize", onResize);
  // The first line can still move a little when the fonts arrive.
  let live = true;
  void document.fonts?.ready.then(() => live && resize(true));

  // ── Only draw when the scene can be seen ─────────────────────────
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) seen.add(e.target);
      else seen.delete(e.target);
    el.style.visibility = seen.size ? "visible" : "hidden";
  });
  windows.forEach((w) => io.observe(w));
  let covered = false; // a page transition or menu could cover it; the tab may be hidden

  // ── Pointer ──────────────────────────────────────────────────────
  const pointer = { x: 0, y: 0, on: false };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const move = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    pointer.on = true;
  };
  const leave = () => (pointer.on = false);
  if (fine) {
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
  }

  // ── Frame ────────────────────────────────────────────────────────
  const born = performance.now();
  let last = born;
  let track = -1;
  let slow = 0;
  let count = 0;
  const tick = () => {
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.1);
    const raw = now - last;
    last = now;
    if (!seen.size || covered) return;

    const vh = window.innerHeight;
    const want = sceneTrack(story?.getBoundingClientRect() ?? null, closing?.getBoundingClientRect() ?? null, vh);
    // The blocks fly in to form the logo the first time.
    const age = (now - born) / 1000;
    const intro = Math.min(age / 1.9, 1);
    const target = want <= 1 ? intro * want : want;
    if (track < 0) track = want > 1.5 ? want : 0;
    // A jump (menu link, back button, the closing section) lands directly instead of replaying the story.
    track = Math.abs(target - track) > 1.6 ? target : track + (target - track) * (1 - Math.exp(-9 * dt));

    scene.frame({ dt, time: age, track, pointer, fade: Math.min(age / 0.7, 1), lift: Math.max(window.scrollY, 0) });

    // Adaptive resolution: step down when frames run long.
    if (raw < 250 && age > 1) {
      count++;
      if (raw > 21) slow++;
      if (count === 45) {
        if (slow > 22 && dpr > floor) {
          dpr = Math.max(floor, dpr * 0.8);
          resize(true);
        }
        count = 0;
        slow = 0;
      }
    }
  };
  // After Lenis in the same ticker, so the scene and the page move in the same frame.
  gsap.ticker.add(tick);
  const onVisibility = () => {
    covered = document.hidden;
    last = performance.now();
  };
  document.addEventListener("visibilitychange", onVisibility);
  document.documentElement.classList.add("scene-on");

  return () => {
    live = false;
    gsap.ticker.remove(tick);
    io.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
