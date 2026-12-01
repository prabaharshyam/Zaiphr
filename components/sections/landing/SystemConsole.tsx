import { StatusChip } from "@/components/ui/StatusChip";

/**
 * The hero's "product as proof": an illustrative console for a private model built on a
 * client's data. Markup + CSS animation; only the status chip is a tiny client island.
 * Deliberately shows no result figures: it depicts how the system works, not invented outcomes.
 */
const NAV = ["Data sources", "Datasets", "Training", "Evaluations", "Deployments", "Agents", "Monitoring"];
const STAGES = [
  { name: "Ingest", note: "Your sources connected" },
  { name: "Index", note: "Permissions carried through" },
  { name: "Fine-tune", note: "Open-weight base model" },
  { name: "Evaluate", note: "Your benchmarks" },
  { name: "Deploy", note: "Your cloud" },
];
const SOURCES = ["CRM", "Policy library", "Support tickets", "Product catalogue", "Contracts"];

export function SystemConsole() {
  return (
    <div
      className="theme-dark relative overflow-hidden rounded-[28px] border border-black/10 bg-bg shadow-[0_60px_120px_-40px_rgba(10,12,16,0.45)]"
      role="img"
      aria-label="Illustration of a Zaiphr private-model workspace: company data sources flow through indexing, fine-tuning, evaluation against the company's own benchmarks, and deployment in the company's cloud."
    >
      {/* Window bar */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <p className="label-mono hidden text-[0.62rem] text-muted sm:block">your-company / support-intelligence / training</p>
        <p className="label-mono flex items-center gap-2 rounded-full border border-line-strong px-3 py-1 text-[0.6rem] text-accent">
          <span className="h-1.5 w-1.5 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-accent" />
          Private · your VPC
        </p>
      </div>

      <div className="grid grid-cols-12">
        {/* Sidebar */}
        <aside className="col-span-3 hidden border-r border-line p-5 lg:block xl:col-span-2">
          <p className="label-mono text-[0.58rem] text-muted">Workspace</p>
          <ul className="mt-4 space-y-1">
            {NAV.map((n) => (
              <li
                key={n}
                className={`rounded-lg px-3 py-2 text-[0.8rem] ${n === "Training" ? "bg-surface-2 text-text" : "text-muted"}`}
              >
                {n}
              </li>
            ))}
          </ul>
        </aside>

        <div className="col-span-12 space-y-5 p-5 md:p-7 lg:col-span-9 xl:col-span-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text">
              Run 14 <span className="text-muted">· support-intelligence</span>
            </p>
            <StatusChip steps={["Ingesting sources…", "Indexing with permissions…", "Fine-tuning…", "Evaluating on your benchmarks…", "Deploying to your cloud…"]} />
          </div>
          {/* Pipeline */}
          <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {STAGES.map((s, i) => (
              <li
                key={s.name}
                className="rounded-2xl border border-line bg-surface-2 p-4"
                style={{ animation: `stage-on 5s ${i * 0.9}s ease-in-out infinite` }}
              >
                <p className={`label-mono text-[0.58rem] text-text/75`}>0{i + 1}</p>
                <p className="mt-2 text-sm font-medium text-text">{s.name}</p>
                <p className={`mt-1 text-[0.72rem] leading-snug text-text/75`}>{s.note}</p>
              </li>
            ))}
          </ol>

          <div className="hidden grid-cols-1 gap-5 md:grid md:grid-cols-12">
            {/* Chart */}
            <div className="rounded-2xl border border-line p-5 md:col-span-8">
              <div className="flex items-center justify-between">
                <p className="text-sm text-text">Task quality on your benchmarks</p>
                <p className="label-mono flex items-center gap-4 text-[0.58rem] text-muted">
                  <span className="flex items-center gap-1.5">
                    <i className="block h-px w-4 bg-white/40" /> Baseline
                  </span>
                  <span className="flex items-center gap-1.5 text-accent">
                    <i className="block h-0.5 w-4 bg-accent" /> Your model
                  </span>
                </p>
              </div>
              <svg viewBox="0 0 600 200" className="mt-4 h-40 w-full md:h-48" aria-hidden>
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
                  style={{ animation: "draw 2.4s 0.6s var(--ease-out) forwards" }}
                />
              </svg>
            </div>

            {/* Sources & ownership */}
            <div className="flex flex-col gap-4 rounded-2xl border border-line p-5 md:col-span-4">
              <div>
                <p className="label-mono text-[0.58rem] text-muted">Trained only on</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {SOURCES.map((s) => (
                    <li key={s} className="rounded-full border border-line-strong px-2.5 py-1 text-[0.7rem] text-text/85">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="mt-auto space-y-2.5 border-t border-line pt-4 text-[0.78rem]">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Weights</dt>
                  <dd className="text-text">Owned by you</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Data</dt>
                  <dd className="text-text">Never leaves your perimeter</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Improves on</dt>
                  <dd className="text-text">Real usage</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
