import results from "@/scripts/labs/private-model-demo/results.json";
import type { TermLine } from "@/components/ui/Terminal";

/** The private-model Labs demo, as terminal lines built from its measured results file. */
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;
const R = results;

export const demoRunCommand = "./venv/bin/python run.py";

export const demoRunLines: TermLine[] = [
  { kind: "cmd", text: demoRunCommand },
  { kind: "dim", text: `Banking77 · ${R.dataset.train.toLocaleString("en-US")} train / ${R.dataset.test.toLocaleString("en-US")} held-out · ${R.dataset.intents} intents` },
  { kind: "dim", text: `base all-MiniLM-L6-v2 · ${R.deploy.parameters_millions}M params · 4 CPU cores` },
  { kind: "out", text: `A  off-the-shelf           ${pct(R.A_offtheshelf.accuracy)}` },
  { kind: "out", text: `C  10 examples per intent  ${pct(R.C_fewshot_10_per_intent.accuracy)}   ${R.C_fewshot_10_per_intent.train_minutes} min` },
  { kind: "hi", text: `B  private model           ${pct(R.B_private_model.accuracy)}   ${R.B_private_model.train_minutes} min` },
  {
    kind: "ok",
    text: `✓ routing errors ${pct(1 - R.A_offtheshelf.accuracy)} → ${pct(1 - R.B_private_model.accuracy)} (−${Math.round((1 - (1 - R.B_private_model.accuracy) / (1 - R.A_offtheshelf.accuracy)) * 100)}%)`,
  },
  { kind: "ok", text: `✓ ${R.deploy.size_mb_fp32} MB · p50 ${R.deploy.latency_ms_p50} ms · p95 ${R.deploy.latency_ms_p95} ms on CPU` },
];
