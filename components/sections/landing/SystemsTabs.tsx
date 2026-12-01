"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { KnowledgeBody, Panel, VoiceBody, WorkflowBody } from "./panels";

const TABS = [
  {
    id: "voice",
    short: "Voice agents",
    title: "Voice & conversational agents",
    text: "Answers every call and chat, resolves it end to end and updates your systems.",
    label: "Voice agent · inbound call",
    body: <VoiceBody />,
  },
  {
    id: "knowledge",
    short: "Knowledge AI",
    title: "Enterprise knowledge AI",
    text: "Answers from your approved documents, with a citation for every claim.",
    label: "Knowledge AI · internal assistant",
    body: <KnowledgeBody />,
  },
  {
    id: "workflow",
    short: "Workflows",
    title: "Autonomous workflows",
    text: "Runs multi-step work across your tools, with people approving what matters.",
    label: "Workflow · invoice processing",
    body: <WorkflowBody />,
  },
];
const DURATION = 7; // seconds per tab

/**
 * Auto-advancing tabs (after reducto.ai's feature list): a progress line runs under the
 * active tab, then the next one opens. Pauses on hover, on focus and while off screen.
 */
export function SystemsTabs() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const paused = hover || !onScreen;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () => setActive((a) => (a + 1) % TABS.length);
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + TABS.length) % TABS.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div
      ref={root}
      className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div role="tablist" aria-label="Systems we build" aria-orientation="vertical" onKeyDown={onKey} className="grid grid-cols-3 gap-2 lg:col-span-4 lg:flex lg:flex-col lg:gap-0">
        {TABS.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`sys-tab-${t.id}`}
              aria-selected={on}
              aria-controls={`sys-panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl border px-3 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-6 ${
                on ? "border-line-strong text-text" : "border-line text-muted hover:text-text"
              }`}
            >
              <span className="label-mono hidden text-[0.6rem] lg:block">0{i + 1}</span>
              <span className="block text-[0.8rem] leading-snug font-medium lg:mt-3 lg:text-xl lg:tracking-[-0.02em]">
                <span className="lg:hidden">{t.short}</span>
                <span className="hidden lg:inline">{t.title}</span>
              </span>
              <span
                className={`hidden overflow-hidden text-sm leading-relaxed text-muted transition-[max-height,opacity,margin] duration-500 lg:block ${
                  on ? "mt-2 max-h-24 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {t.text}
              </span>
              {/* Progress line */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-line lg:top-0 lg:bottom-auto">
                {on && (
                  <span
                    key={`${active}`}
                    className="block h-full origin-left bg-accent"
                    style={
                      reduced
                        ? { transform: "scaleX(1)" }
                        : { animation: `tab-progress ${DURATION}s linear both`, animationPlayState: paused ? "paused" : "running" }
                    }
                    onAnimationEnd={reduced ? undefined : next}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-8">
        {TABS.map((t, i) => (
          <div
            key={t.id}
            role="tabpanel"
            id={`sys-panel-${t.id}`}
            aria-labelledby={`sys-tab-${t.id}`}
            hidden={i !== active}
          >
            {i === active && (
              <div key={active} className="swap-in">
                <Panel label={t.label} className="lg:min-h-[25rem]">
                  {t.body}
                </Panel>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
