"use client";

import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/utm";
import { TransitionLink } from "@/components/ui/TransitionLink";

const NOTICE = "zl-cookie-notice";

/** Small client-only bits: first-touch UTM capture and a lightweight cookie notice. */
export function SiteChrome() {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    captureAttribution();
    let timer = 0;
    try {
      if (!localStorage.getItem(NOTICE)) timer = window.setTimeout(() => setShowNotice(true), 2500);
    } catch {}
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setShowNotice(false);
    try {
      localStorage.setItem(NOTICE, "1");
    } catch {}
  };

  if (!showNotice) return null;
  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed border border-line-strong bg-bg/90 backdrop-blur-xl bottom-3 left-3 z-[85] md:z-[60] md:bottom-6 md:left-6 flex max-w-[calc(100vw-1.5rem)] items-center gap-3 rounded-full py-1.5 pr-1.5 pl-4 text-xs shadow-2xl sm:bottom-4 sm:left-4"
    >
      <p className="text-muted">
        No ad trackers, only cookieless analytics.{" "}
        <TransitionLink href="/legal/cookies" className="text-text underline underline-offset-4">
          Details
        </TransitionLink>
      </p>
      <button type="button" onClick={dismiss} className="label-mono shrink-0 rounded-full bg-signature px-3.5 py-1.5 text-[0.62rem] text-signature-ink">
        OK
      </button>
    </div>
  );
}
