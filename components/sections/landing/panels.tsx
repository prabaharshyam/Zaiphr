import type { ReactNode } from "react";

/**
 * Illustrative "system" panels, shared by the homepage and the capability pages.
 * Static markup + CSS motion (keyframes in globals.css). They depict how a system works,
 * never invented client results. Render inside a .theme-dark surface.
 */
export function Panel({ label, title, status = "Live", children, className = "" }: { label: string; title?: string; status?: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`flex flex-col overflow-hidden rounded-3xl border border-line bg-bg-2 ${className}`}>
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <p className="label-mono text-[0.6rem] text-muted">{label}</p>
        <p className="label-mono flex items-center gap-2 text-[0.58rem] text-accent">
          <span className="h-1.5 w-1.5 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-accent" aria-hidden />
          {status}
        </p>
      </div>
      <div className="flex-1 p-5 md:p-6">{children}</div>
      {title && <figcaption className="border-t border-line px-5 py-4 text-sm text-text">{title}</figcaption>}
    </figure>
  );
}

const BARS = [0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.55, 0.8, 0.45, 0.75, 0.5, 0.9, 0.6, 0.7, 0.4, 0.85, 0.5, 0.65, 0.35, 0.8, 0.6, 0.95, 0.5, 0.7];

function VoiceBars() {
  return (
    <div className="flex h-14 items-center justify-between gap-1" aria-hidden>
      {BARS.map((h, i) => (
        <span
          key={i}
          className="block w-full max-w-[7px] rounded-full bg-accent"
          style={{ height: `${h * 100}%`, transformOrigin: "center", animation: `eq ${0.9 + (i % 5) * 0.15}s ${i * 0.05}s ease-in-out infinite` }}
        />
      ))}
    </div>
  );
}

export function VoiceBody() {
  return (
    <>
      <VoiceBars />
      <ul className="mt-6 space-y-3 text-[0.86rem] leading-snug">
        <li className="text-muted">Caller · I need to move my appointment to Friday.</li>
        <li className="text-text">Agent · Of course. I have 10:30 or 2:15 on Friday. Which suits you?</li>
        <li className="text-muted">Caller · 2:15, please.</li>
        <li className="text-text">Agent · Done. Your confirmation is on WhatsApp.</li>
      </ul>
      <ul className="mt-6 flex flex-wrap gap-1.5">
        {["Calendar updated ✓", "CRM logged ✓", "Summary sent ✓"].map((c) => (
          <li key={c} className="label-mono rounded-full border border-line-strong px-2.5 py-1 text-[0.58rem] text-text/80">
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}

/** The AI screening caller, which is in development: always shown with that status, never as a client's system. */
export function ScreeningBody() {
  return (
    <>
      <VoiceBars />
      <ul className="mt-6 space-y-3 text-[0.86rem] leading-snug">
        <li className="text-text">Agent · Hi, I&apos;m an AI assistant calling about the support role you applied for. Is now a good time?</li>
        <li className="text-muted">Applicant · Yes, go ahead.</li>
        <li className="text-text">Agent · How long have you worked in customer support?</li>
        <li className="text-muted">Applicant · About three years, mostly on the phone.</li>
      </ul>
      <ul className="mt-6 flex flex-wrap gap-1.5">
        {["Experience ✓", "Notice period", "Shift hours"].map((c) => (
          <li key={c} className="label-mono rounded-full border border-line-strong px-2.5 py-1 text-[0.58rem] text-text/80">
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}

export function KnowledgeBody() {
  return (
    <>
      <p className="rounded-2xl bg-surface-2 p-4 text-[0.88rem]">What&apos;s our cancellation window for enterprise contracts?</p>
      <p className="mt-4 text-[0.88rem] leading-relaxed text-text">
        Enterprise contracts can be cancelled within the first 30 days for a full refund
        <sup className="text-accent"> [1]</sup>. After that, unused months are credited pro rata
        <sup className="text-accent"> [2]</sup>.
      </p>
      <DocScan />
      <ol className="mt-4 space-y-2 text-[0.76rem] text-muted">
        <li>
          <span className="text-accent">[1]</span> Master services agreement · section 8.2
        </li>
        <li>
          <span className="text-accent">[2]</span> Billing policy · current version
        </li>
      </ol>
      <p className="label-mono mt-5 text-[0.56rem] text-muted">Answered only from approved sources · access-aware</p>
    </>
  );
}

/** A source document being read: a scan line passes and the cited passages light up. */
const DOC_LINES = [0.92, 0.78, 0.86, 0.64, 0.9, 0.72, 0.5];
const CITED: Record<number, string> = { 2: "[1]", 4: "[2]" };

function DocScan() {
  return (
    <div aria-hidden className="relative mt-5 overflow-hidden rounded-xl border border-line bg-bg px-3.5 py-3">
      <p className="label-mono flex justify-between text-[0.52rem] text-muted">
        <span>Reading sources</span>
        <span className="shimmer">2 passages cited</span>
      </p>
      <div className="mt-2.5 space-y-[7px]">
        {DOC_LINES.map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className="block h-[5px] rounded-sm bg-white/12"
              style={{ width: `${w * 88}%`, ...(CITED[i] ? { animation: `cite 4.2s ${i * 0.14}s ease-in-out infinite` } : {}) }}
            />
            {CITED[i] && <span className="text-[0.55rem] leading-none text-accent">{CITED[i]}</span>}
          </div>
        ))}
      </div>
      <span
        className="absolute inset-x-0 top-0 block h-[18%] border-b border-accent/70 bg-gradient-to-b from-transparent to-[color-mix(in_oklab,var(--accent)_18%,transparent)]"
        style={{ animation: "scan 4.2s ease-in-out infinite" }}
      />
    </div>
  );
}

const STEPS: [string, "done" | "human"][] = [
  ["Invoice received by email", "done"],
  ["Fields extracted and validated", "done"],
  ["Matched to purchase order", "done"],
  ["Amount mismatch flagged to finance", "human"],
  ["Approved and posted to ERP", "done"],
];

export function WorkflowBody() {
  return (
    <ol className="relative space-y-4 border-l border-line pl-5 text-[0.84rem]">
      {STEPS.map(([t, k], i) => (
        <li key={t} className="rise relative" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
          <span aria-hidden className={`absolute top-1.5 -left-[1.6rem] h-2.5 w-2.5 rounded-full ${k === "human" ? "border border-accent bg-bg" : "bg-accent"}`} />
          <span className={k === "human" ? "text-accent" : "text-text"}>{t}</span>
          {k === "human" && <span className="label-mono ml-2 text-[0.56rem] text-muted">human in the loop</span>}
        </li>
      ))}
    </ol>
  );
}

/** A product surface: storefront on desktop with an app beside it. */
export function PlatformBody() {
  return (
    <div className="grid grid-cols-12 gap-3" aria-hidden>
      <div className="col-span-8 overflow-hidden rounded-2xl border border-line bg-bg">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <i className="h-2 w-2 rounded-full bg-white/15" />
          <i className="h-2 w-2 rounded-full bg-white/15" />
          <i className="h-2 w-2 rounded-full bg-white/15" />
          <span className="label-mono ml-3 text-[0.5rem] text-muted">yourcompany.com</span>
        </div>
        <div className="p-4">
          <div className="h-3 w-2/3 rounded bg-white/15" />
          <div className="mt-2 h-2 w-1/3 rounded bg-white/10" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            {["#2B3A12", "#1D2A3F", "#3A2416"].map((c, i) => (
              <div key={c} className="rise rounded-xl p-2" style={{ background: "rgba(255,255,255,0.04)", animationDelay: `${0.2 + i * 0.15}s` }}>
                <div className="h-14 rounded-lg" style={{ background: c }} />
                <div className="mt-2 h-1.5 w-3/4 rounded bg-white/15" />
              </div>
            ))}
          </div>
          <div className="mt-4 h-6 w-24 rounded-full bg-accent" />
        </div>
      </div>
      <div className="col-span-4 overflow-hidden rounded-[1.4rem] border border-line-strong bg-bg p-2.5">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/10" />
        <div className="rounded-xl bg-accent p-2.5">
          <div className="h-1.5 w-1/2 rounded bg-black/30" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded bg-black/20" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-2 rounded-xl bg-white/5 p-2.5">
            <div className="h-1.5 w-2/3 rounded bg-white/15" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** A brand system: palette, type and a growth curve, without figures. */
export function BrandBody() {
  return (
    <div aria-hidden>
      <div className="grid grid-cols-5 gap-2">
        {["#C8FF2E", "#F4F5F7", "#2B3A12", "#1D2A3F"].map((c, i) => (
          <div key={c} className="rise h-24 rounded-xl border border-line" style={{ background: c, animationDelay: `${0.15 + i * 0.1}s` }} />
        ))}
        <div className="grid h-24 place-items-center rounded-xl border border-line bg-bg font-editorial text-4xl italic">Aa</div>
      </div>
      <div className="mt-4 rounded-2xl border border-line p-4">
        <p className="label-mono text-[0.55rem] text-muted">Reach</p>
        <svg viewBox="0 0 400 110" className="mt-2 h-24 w-full">
          <path
            d="M10 100 C 80 96, 120 80, 180 72 S 290 40, 340 28 S 380 16, 392 14"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{ animation: "draw 2.2s 0.5s var(--ease-out) forwards" }}
          />
        </svg>
      </div>
    </div>
  );
}

/** A private model measured against the client's own benchmark. A shape, not a result: no figures are shown. */
export function ModelBody() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <p className="text-[0.86rem] text-text">Task quality on your benchmarks</p>
        <p className="label-mono flex shrink-0 items-center gap-3 text-[0.52rem] text-muted">
          <span className="flex items-center gap-1.5">
            <i className="block h-px w-3 bg-white/40" /> Baseline
          </span>
          <span className="flex items-center gap-1.5 text-accent">
            <i className="block h-0.5 w-3 bg-accent" /> Your model
          </span>
        </p>
      </div>
      <svg viewBox="0 0 600 200" className="mt-4 h-36 w-full md:h-44" preserveAspectRatio="none" aria-hidden>
        {[40, 90, 140].map((y) => (
          <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
        ))}
        <path d="M0 150 C 120 148, 240 152, 360 147 S 520 150, 600 146" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeDasharray="6 6" />
        <path
          d="M0 156 C 70 150, 110 120, 170 112 S 270 96, 330 78 S 450 52, 510 44 S 580 36, 600 34"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="1"
          style={{ animation: "draw 2.4s 0.4s var(--ease-out) forwards" }}
        />
      </svg>
      <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[0.8rem]">
        {[
          ["Weights", "Owned by you"],
          ["Data", "Never leaves your perimeter"],
          ["Improves on", "Real usage"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-muted">{k}</dt>
            <dd className="text-text">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
