"""
Scores every hook and times every script with the ig-reel tools, then writes calendar.md
and plan.json (used by the approval page and later by the video renders).

    python3 marketing/reels/build.py
"""
import datetime as dt
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).parent
SKILL = HERE.parent.parent / ".claude/skills/ig-reel"
sys.path.insert(0, str(HERE))
import plan  # noqa: E402

DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
POST_TIME = "8:30 AM IST"


def run_json(args, stdin=None):
    out = subprocess.run([sys.executable, *args], input=stdin, capture_output=True, text=True, cwd=SKILL)
    return json.loads(out.stdout)


def score(hook):
    return run_json(["hookscore.py", "--hook", hook, "--json"])


def timing(lines):
    return run_json(["beats.py", "-", "--target", "30", "--json"], stdin="\n".join(lines) + "\n")


start = dt.date.fromisoformat(plan.START)
formulas = {h["id"]: h["name"] for h in json.loads((SKILL / "hooks.json").read_text())["hooks"]}

reels = []
for r in plan.REELS:
    scored = []
    for fid, spoken, onscreen in r["hooks"]:
        s = score(spoken)
        scored.append(dict(formula=fid, name=formulas[fid], spoken=spoken, onscreen=onscreen, score=round(s["score"]), verdict=s["verdict"], weakest=s["weakest"]))
    scored.sort(key=lambda h: -h["score"])
    best = scored[0]
    t = timing([best["spoken"], *[b[0] for b in r["beats"]]])
    date = start + dt.timedelta(days=r["day"] - 1)
    reels.append(dict(
        **{k: v for k, v in r.items() if k not in ("hooks", "beats")},
        date=date.isoformat(), weekday=DAY_NAMES[date.weekday()], time=POST_TIME,
        hooks=scored, hook=best,
        beats=[dict(vo=vo, onscreen=os_, visual=vis, start=round(b["start"], 1)) for (vo, os_, vis), b in zip(r["beats"], t["beats"][1:])],
        seconds=round(t["total_seconds"], 1), words=t["total_words"], notes=t.get("notes", []),
    ))

carousels = []
for c in plan.CAROUSELS:
    date = start + dt.timedelta(days=c["day"] - 1)
    carousels.append(dict(**c, date=date.isoformat(), weekday=DAY_NAMES[date.weekday()], time="10:00 AM IST"))

(HERE / "plan.json").write_text(json.dumps(dict(start=plan.START, pillars=plan.PILLARS, formats=plan.FORMATS, reels=reels, carousels=carousels), indent=2, ensure_ascii=False))

# ── calendar.md ──
md = ["# Zaiphr Labs · 30-day Instagram plan", "", f"{start:%d %b %Y} to {start + dt.timedelta(days=29):%d %b %Y}. "
      f"{len(reels)} Reels (Mon to Fri, {POST_TIME}), {len(carousels)} carousels (Saturdays), Sundays for Stories.", "",
      "## Calendar", "", "| Day | Date | Format | Pillar | Title | Hook | Score | Length |", "|---|---|---|---|---|---|---|---|"]
rows = [(r["day"], r["date"], r["weekday"], "Reel", r["pillar"], r["title"], f'#{r["hook"]["formula"]} {r["hook"]["name"]}', r["hook"]["score"], f'{r["seconds"]}s') for r in reels]
rows += [(c["day"], c["date"], c["weekday"], "Carousel", "-", c["title"], f'repurposes day {c["from_day"]}', "-", f'{len(c["slides"])} slides') for c in carousels]
for d in range(1, 31):
    match = [x for x in rows if x[0] == d]
    if match:
        x = match[0]
        md.append(f"| {x[0]} | {x[2]} {x[1][5:]} | {x[3]} | {x[4]} | {x[5]} | {x[6]} | {x[7]} | {x[8]} |")
    else:
        date = start + dt.timedelta(days=d - 1)
        md.append(f"| {d} | {DAY_NAMES[date.weekday()]} {date.isoformat()[5:]} | Stories | - | Behind the scenes + engagement round | - | - | - |")
md += ["", "## Scripts", ""]
for r in reels:
    md += [f"### Day {r['day']} · {r['weekday']} {r['date']} · {r['title']}", "",
           f"**Pillar:** {plan.PILLARS[r['pillar']]}  ", f"**Type:** {r['type']} · **Format:** {plan.FORMATS[r['format']]}  ",
           f"**Length:** ~{r['seconds']}s ({r['words']} words at 165 wpm) · **CTA:** {plan.CTA_TEXT[r['cta']]}", "", "**Hook options (scored):**", ""]
    for h in r["hooks"]:
        md.append(f"- {h['score']} {h['verdict']} · #{h['formula']} {h['name']}: \"{h['spoken']}\" · on screen: **{h['onscreen']}**")
    md += ["", "| Time | Voiceover | On screen | Visual |", "|---|---|---|---|", f"| 0:00 | {r['hook']['spoken']} | **{r['hook']['onscreen']}** | Hook card at frame 1 |"]
    for b in r["beats"]:
        md.append(f"| 0:{int(b['start']):02d} | {b['vo']} | {b['onscreen']} | {b['visual']} |")
    if r["sources"]:
        md += ["", "Sources: " + " ".join(r["sources"])]
    md.append("")
md += ["## Carousels", ""]
for c in carousels:
    md += [f"### Day {c['day']} · {c['weekday']} {c['date']} · {c['title']}", ""] + [f"{i + 1}. {s}" for i, s in enumerate(c["slides"])] + [""]
(HERE / "calendar.md").write_text("\n".join(md))

for r in reels:
    print(f"day {r['day']:>2}  {r['hook']['score']:>3} {r['hook']['verdict']:<6} {r['seconds']:>5}s  {r['title']}")
