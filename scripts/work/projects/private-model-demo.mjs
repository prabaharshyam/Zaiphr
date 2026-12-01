/**
 * Private model demo (Zaiphr Labs, public data). All figures are read from the measured
 * results file produced by the training run (scripts/labs/private-model-demo/results.json).
 */
import fs from "node:fs";
import path from "node:path";
import { doc, stage, win, backdrop } from "../kit.mjs";

const R = JSON.parse(fs.readFileSync(path.join(process.cwd(), "scripts/labs/private-model-demo/results.json"), "utf8"));
const pct = (x) => `${(x * 100).toFixed(1)}%`;
const C = { bg: "#0A0C12", panel: "#11141C", line: "rgba(255,255,255,.09)", text: "#EDEEF2", mute: "#8A90A2", lime: "#C8FF2E", paper: "#F5F4EF", ink: "#0B0C10" };
const fonts = ["Inter:wght@400;500;600", "Newsreader:opsz,wght@6..72,400", "Geist Mono:wght@500"];
const base = `body{font-family:'Inter',sans-serif;color:${C.text};background:${C.bg};margin:0}
.mono{font:500 12px 'Geist Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:${C.mute}}
.serif{font-family:'Newsreader',serif;letter-spacing:-.02em}
.card{background:${C.panel};border:1px solid ${C.line};border-radius:22px}`;

const bars = [
  ["Off-the-shelf model", "No training on your data", R.A_offtheshelf.accuracy, false],
  ["Private model · 10 examples per intent", `${R.C_fewshot_10_per_intent.examples} examples, ${R.C_fewshot_10_per_intent.train_minutes} min on CPU`, R.C_fewshot_10_per_intent.accuracy, false],
  ["Private model · full training set", `${R.B_private_model.examples.toLocaleString("en-US")} examples, ${R.B_private_model.train_minutes} min on CPU`, R.B_private_model.accuracy, true],
];

/** Results dashboard (desktop screen). */
const results = () =>
  doc({
    fonts,
    css: `${base}body{width:1440px;height:900px;display:grid;grid-template-columns:250px 1fr}
.side{border-right:1px solid ${C.line};padding:26px 18px}.side .i{padding:10px 14px;border-radius:10px;font-size:15px;color:${C.mute};margin-top:4px}.side .i.on{background:rgba(255,255,255,.06);color:${C.text}}
main{padding:34px 40px}.bar{height:58px;border-radius:14px;background:rgba(255,255,255,.07);position:relative;overflow:hidden;margin-top:14px}
.bar i{position:absolute;inset:0 auto 0 0;border-radius:12px}.row{margin-top:34px}.row b{font-weight:500;font-size:19px}.row span{color:${C.mute};font-size:15px;margin-left:10px}
.v{position:absolute;top:15px;font:600 23px 'Inter'}`,
    body: `<aside class="side"><div class="mono" style="margin-bottom:16px">Workspace</div>${["Data sources", "Datasets", "Training", "Evaluations", "Deployments", "Monitoring"].map((x) => `<div class="i ${x === "Evaluations" ? "on" : ""}">${x}</div>`).join("")}</aside>
<main><div style="display:flex;justify-content:space-between;align-items:center"><div class="mono">support-intents / evaluation / held-out test set · ${R.dataset.test.toLocaleString("en-US")} queries · ${R.dataset.intents} intents</div><div class="mono" style="color:${C.lime}">● Private · on-premise CPU</div></div>
<div class="serif" style="font-size:46px;margin-top:22px">Intent accuracy on real customer queries</div>
${bars
  .map(([t, s, v, hi]) => `<div class="row"><b>${t}</b><span>${s}</span><div class="bar"><i style="width:${v * 100}%;background:${hi ? C.lime : "rgba(255,255,255,.28)"}"></i><div class="v" style="left:calc(${v * 100}% - 96px);color:${hi ? C.ink : C.text}">${pct(v)}</div></div></div>`)
  .join("")}
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:34px">
${[
  ["Model size", `${R.deploy.parameters_millions}M params`],
  ["Footprint", `${R.deploy.size_mb_fp32} MB`],
  ["Latency (p50)", `${R.deploy.latency_ms_p50} ms / query`],
  ["Runs on", "4 CPU cores"],
]
  .map(([k, v]) => `<div class="card" style="padding:18px 20px"><div class="mono">${k}</div><div style="font-size:24px;font-weight:500;margin-top:10px">${v}</div></div>`)
  .join("")}</div>
<div class="mono" style="margin-top:30px;line-height:1.8;text-transform:none;letter-spacing:.04em;font-size:13px">Data: Banking77 (PolyAI, CC BY 4.0), official split · Base model: all-MiniLM-L6-v2 · Every run scored on the same ${R.dataset.test.toLocaleString("en-US")} held-out queries · Macro-F1 ${R.A_offtheshelf.macro_f1.toFixed(2)} → ${R.B_private_model.macro_f1.toFixed(2)}</div></main>`,
  });

/** Before / after examples (desktop screen). */
const examples = () =>
  doc({
    fonts,
    css: `${base}body{width:1440px;height:900px;padding:40px 48px;box-sizing:border-box}
.ex{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:18px;padding:24px 0;border-top:1px solid ${C.line};font-size:20px;align-items:center}
.bad{color:#F87171}.good{color:${C.lime}}`,
    body: `<div class="mono">Held-out queries · where the private model corrected the off-the-shelf answer</div>
<div class="serif" style="font-size:54px;margin:20px 0 34px">Same model. Trained on your data.</div>
<div class="ex mono" style="border-top:0;padding-top:0"><div>Customer query</div><div>Off-the-shelf</div><div>Private model</div></div>
${R.examples_fixed
  .slice(0, 6)
  .map((e) => `<div class="ex"><div>“${e.query}”</div><div class="bad">✗ ${e.offtheshelf.replace(/_/g, " ")}</div><div class="good">✓ ${e.private.replace(/_/g, " ")}</div></div>`)
  .join("")}
<div class="mono" style="margin-top:26px;text-transform:none;letter-spacing:.04em;font-size:13px">Errors on the held-out set fell from ${pct(1 - R.A_offtheshelf.accuracy)} to ${pct(1 - R.B_private_model.accuracy)}.</div>`,
  });

export default async function privateModelDemo() {
  return {
    screens: [
      { name: "results", html: results(), width: 1440, height: 900 },
      { name: "examples", html: examples(), width: 1440, height: 900 },
    ],
    comps: [
      {
        file: "hero.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`radial-gradient(110% 90% at 75% 0%,#2B3A12,#0A0C12 60%)`, "rgba(200,255,46,.18)")}
${win({ src: s.results, left: 160, top: 120, w: 1680, h: 1050, url: "labs.zaiphr / private-model-demo", dark: true })}`,
          }),
      },
      {
        file: "examples.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`linear-gradient(160deg,${C.paper},#E3E8D2)`)}
${win({ src: s.examples, left: 160, top: 120, w: 1680, h: 1050, url: "labs.zaiphr / private-model-demo / examples", dark: true })}`,
          }),
      },
    ],
  };
}
