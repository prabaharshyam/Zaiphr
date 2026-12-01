/**
 * "Built to run, not to demo": three illustrative interfaces of the kinds of systems we ship.
 * Static markup + CSS motion; contents are clearly labelled as illustrative.
 */
function Panel({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-3xl border border-line bg-bg-2">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <p className="label-mono text-[0.6rem] text-muted">{label}</p>
        <p className="label-mono flex items-center gap-2 text-[0.58rem] text-accent">
          <span className="h-1.5 w-1.5 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-accent" aria-hidden />
          Live
        </p>
      </div>
      <div className="flex-1 p-5 md:p-6">{children}</div>
      <figcaption className="border-t border-line px-5 py-4 text-sm text-text">{title}</figcaption>
    </figure>
  );
}

const BARS = [0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.55, 0.8, 0.45, 0.75, 0.5, 0.9, 0.6, 0.7, 0.4, 0.85, 0.5, 0.65];

export function Systems() {
  return (
    <section aria-labelledby="systems-heading" className="theme-dark relative z-10 bg-bg py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-mono text-muted">( In production )</p>
            <h2 id="systems-heading" className="mt-6 font-editorial text-[clamp(2.4rem,5vw,5rem)] leading-[0.98]">
              Built to run, <span className="italic text-muted">not to demo.</span>
            </h2>
          </div>
          <p className="max-w-md self-end text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Most AI never leaves the pilot. Ours is integrated with your systems, measured against your metrics and watched in
            production from day one.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Panel label="Voice agent · inbound call" title="Voice & conversational agents">
            <div className="flex h-14 items-center gap-1" aria-hidden>
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="block w-full rounded-full bg-accent"
                  style={{ height: `${h * 100}%`, transformOrigin: "center", animation: `eq ${0.9 + (i % 5) * 0.15}s ${i * 0.05}s ease-in-out infinite` }}
                />
              ))}
            </div>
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
          </Panel>

          <Panel label="Knowledge AI · internal assistant" title="Enterprise knowledge AI">
            <p className="rounded-2xl bg-surface-2 p-4 text-[0.88rem]">What&apos;s our cancellation window for enterprise contracts?</p>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-text">
              Enterprise contracts can be cancelled within the first 30 days for a full refund
              <sup className="text-accent"> [1]</sup>. After that, unused months are credited pro rata
              <sup className="text-accent"> [2]</sup>.
            </p>
            <ol className="mt-5 space-y-2 border-t border-line pt-4 text-[0.76rem] text-muted">
              <li>
                <span className="text-accent">[1]</span> Master services agreement · section 8.2
              </li>
              <li>
                <span className="text-accent">[2]</span> Billing policy · current version
              </li>
            </ol>
            <p className="label-mono mt-5 text-[0.56rem] text-muted">Answered only from approved sources · access-aware</p>
          </Panel>

          <Panel label="Workflow · invoice processing" title="Autonomous workflows">
            <ol className="relative space-y-4 border-l border-line pl-5 text-[0.84rem]">
              {[
                ["Invoice received by email", "done"],
                ["Fields extracted and validated", "done"],
                ["Matched to purchase order", "done"],
                ["Amount mismatch flagged to finance", "human"],
                ["Approved and posted to ERP", "done"],
              ].map(([t, k], i) => (
                <li key={t} className="relative rise" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
                  <span
                    aria-hidden
                    className={`absolute top-1.5 -left-[1.6rem] h-2.5 w-2.5 rounded-full ${k === "human" ? "border border-accent bg-bg" : "bg-accent"}`}
                  />
                  <span className={k === "human" ? "text-accent" : "text-text"}>{t}</span>
                  {k === "human" && <span className="label-mono ml-2 text-[0.56rem] text-muted">human in the loop</span>}
                </li>
              ))}
            </ol>
          </Panel>
        </div>
        <p className="label-mono mt-5 text-[0.6rem] text-muted">Illustrative interfaces of the systems we build.</p>
      </div>
    </section>
  );
}
