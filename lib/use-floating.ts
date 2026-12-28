"use client";

import { useEffect, useState } from "react";

/**
 * Whether the floating buttons may show. Never on the first screen. On phones they would cover the
 * words being read, so there they come out only when the visitor scrolls back up, and stay away from
 * the footer and any section marked data-quiet.
 */
export function useFloating() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)");
    let last = window.scrollY;
    let up = false;

    const quiet = () => {
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll("body > footer, [data-quiet]")) {
        const r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > vh - 96) return true;
      }
      return false;
    };
    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        up = y < last;
        last = y;
      }
      const past = y > window.innerHeight * 0.6;
      setShow(past && (!phone.matches || (up && !quiet())));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    phone.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      phone.removeEventListener("change", update);
    };
  }, []);

  return show;
}
