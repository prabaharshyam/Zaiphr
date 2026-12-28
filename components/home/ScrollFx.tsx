"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/hooks";

/**
 * Scroll-driven 3D for ordinary page content. Mark an element with data-fx and the page's scroll
 * position drives the element inside it marked data-fx-target:
 *
 *   tilt   a panel that swings up from lying flat
 *   cover  a picture that turns in from one side (data-side="-1" or "1") with a slower image inside
 *   deck   a card that tips back as the next card slides over it
 *   words  words ([data-w]) that light up one after another
 *   flip   a row whose answer turns over into view once (CSS, in globals.css)
 *
 * Only elements on screen are measured. All reads happen before all writes, and only transform and
 * opacity change, so it stays smooth on phones. The HTML is complete without it.
 */
const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

interface Item {
  el: HTMLElement;
  target: HTMLElement;
  kind: string;
  side: number;
  shade: HTMLElement | null;
  image: HTMLElement | null;
  words: HTMLElement[];
  next: HTMLElement | null;
}

export function ScrollFx() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>("[data-fx]")];
    const reduced = prefersReducedMotion();

    const items = new Map<Element, Item>();
    for (const el of nodes)
      items.set(el, {
        el,
        target: el.querySelector<HTMLElement>("[data-fx-target]") ?? el,
        kind: el.dataset.fx ?? "",
        side: Number(el.dataset.side ?? 1),
        shade: el.querySelector<HTMLElement>("[data-fx-shade]"),
        image: el.querySelector<HTMLElement>("[data-fx-image]"),
        words: [...el.querySelectorAll<HTMLElement>("[data-w]")],
        next: el.dataset.fx === "deck" ? (el.nextElementSibling as HTMLElement | null) : null,
      });

    const active = new Set<Item>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const item = items.get(e.target);
          if (!item) continue;
          // Panels animate only while visible, so their loops cost nothing off screen.
          item.el.toggleAttribute("data-on", e.isIntersecting);
          if (e.isIntersecting) active.add(item);
          else active.delete(item);
        }
        dirty = true;
      },
      { rootMargin: "12% 0px" },
    );
    let dirty = true;
    items.forEach((i) => io.observe(i.el));
    // One-off reveals (chart lines, flipping rows) wait until the element is properly in view.
    const first = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.toggleAttribute("data-seen", true);
          first.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    items.forEach((i) => first.observe(i.el));
    const stop = () => {
      io.disconnect();
      first.disconnect();
    };
    if (reduced) return stop;

    // A deck card taller than the screen must scroll to its end before it sticks.
    const placeDeck = () => {
      dirty = true;
      const vh = window.innerHeight;
      items.forEach((i) => {
        if (i.kind !== "deck") return;
        const index = Number(i.el.dataset.index ?? 0);
        const top = Math.min(vh * 0.1 + index * 10, vh - i.target.offsetHeight - 24);
        i.el.style.top = `${Math.round(top)}px`;
        i.el.dataset.top = String(top);
      });
    };
    placeDeck();
    const ro = new ResizeObserver(placeDeck);
    ro.observe(document.body);

    let lastY = -1;
    const tick = () => {
      const y = window.scrollY;
      if (y === lastY && !dirty) return;
      lastY = y;
      dirty = false;
      const vh = window.innerHeight;
      const phone = window.innerWidth < 768;
      const list = [...active];
      const rects = list.map((i) => (i.next ?? i.el).getBoundingClientRect());

      list.forEach((i, n) => {
        const r = rects[n];
        const s = i.target.style;
        if (i.kind === "tilt") {
          const p = easeOut(clamp((vh - r.top) / (vh * 0.9)));
          s.transform = `perspective(1500px) translate3d(0, ${(1 - p) * 90}px, 0) rotateX(${(1 - p) * (phone ? 26 : 42)}deg) scale(${0.86 + p * 0.14})`;
        } else if (i.kind === "cover") {
          const p = easeOut(clamp((vh - r.top) / (vh * 0.85)));
          const c = (r.top + r.height / 2 - vh / 2) / vh;
          s.transform = `perspective(1300px) translate3d(0, ${(1 - p) * 60}px, 0) rotateX(${(1 - p) * 20}deg) rotateY(${(1 - p) * (phone ? 8 : 24) * i.side}deg) scale(${0.88 + p * 0.12})`;
          if (i.image) i.image.style.transform = `translate3d(0, ${(clamp(c, -1, 1) * 5).toFixed(2)}%, 0) scale(1.1)`;
        } else if (i.kind === "deck" && i.next) {
          const stick = Number(i.next.dataset.top ?? vh * 0.1);
          const p = clamp((vh - r.top) / (vh - stick));
          s.transform = `perspective(1500px) translate3d(0, ${p * -14}px, 0) rotateX(${p * -7}deg) scale(${1 - p * 0.07})`;
          if (i.shade) i.shade.style.opacity = String(p * 0.62);
        } else if (i.kind === "words") {
          const p = clamp((vh * 0.88 - r.top) / (vh * 0.5));
          const total = i.words.length;
          i.words.forEach((w, k) => {
            w.style.opacity = String(0.14 + 0.86 * clamp(p * (total + 3) - k, 0, 3) / 3);
          });
        }
      });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      stop();
      ro.disconnect();
    };
  }, []);

  return null;
}
