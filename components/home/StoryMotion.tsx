"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";
import { STEPS, STORY_ID, storyProgress } from "./track";

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);

/** Cross-fades the story's words in step with the 3D scene. */
export function StoryMotion() {
  useEffect(() => {
    const root = document.getElementById(STORY_ID);
    if (!root || prefersReducedMotion()) return;
    const steps = [...root.querySelectorAll<HTMLElement>("[data-story-step]")];
    const bars = [...root.querySelectorAll<HTMLElement>("[data-story-rail] span")];
    let last = -1;

    const tick = () => {
      const vh = window.innerHeight;
      const rect = root.getBoundingClientRect();
      if (rect.top > vh || rect.bottom < 0) return;
      if (document.documentElement.classList.contains("no-scene")) {
        // Unpinned layout: every step is simply visible.
        if (last !== -2) {
          last = -2;
          for (const el of steps) el.removeAttribute("style");
          for (const el of bars) el.style.transform = "scaleX(1)";
        }
        return;
      }
      const x = storyProgress(rect, vh);
      if (x === last) return;
      last = x;
      steps.forEach((el, i) => {
        const d = x - (i + 0.5);
        const edge = (i === 0 && d < 0) || (i === STEPS - 1 && d > 0);
        const o = edge ? 1 : 1 - clamp((Math.abs(d) - 0.34) / 0.14);
        el.style.opacity = o.toFixed(3);
        el.style.transform = edge ? "none" : `translate3d(0, ${(-Math.sign(d) * (1 - o) * 36).toFixed(1)}px, 0)`;
      });
      bars.forEach((el, i) => {
        el.style.transform = `scaleX(${clamp(x - i).toFixed(3)})`;
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return null;
}
