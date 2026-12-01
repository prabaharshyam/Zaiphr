"use client";

import { useState } from "react";

/**
 * The booking calendar loads only when asked for: no third-party cookies or scripts until
 * the visitor chooses to book, and a lighter Contact page for everyone else.
 */
export function CalendarEmbed({ src, title }: { src: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe src={src} title={title} className="h-[760px] w-full" />;
  return (
    <div className="grid h-[360px] place-items-center p-8 text-center">
      <div>
        <p className="text-lg text-muted">Pick a time that suits you. The calendar opens here.</p>
        <button
          type="button"
          onClick={() => setOn(true)}
          className="mt-6 inline-flex h-12 items-center rounded-full bg-signature px-6 text-sm font-medium text-signature-ink transition-[filter] hover:brightness-95"
        >
          Show available times
        </button>
      </div>
    </div>
  );
}
