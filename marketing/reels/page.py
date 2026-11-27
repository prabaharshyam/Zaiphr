"""Writes approval.html (the review page) from plan.json.   python3 marketing/reels/page.py"""
import datetime as dt
import html
import json
import pathlib

HERE = pathlib.Path(__file__).parent
P = json.loads((HERE / "plan.json").read_text())
e = html.escape
start = dt.date.fromisoformat(P["start"])
reels = {r["day"]: r for r in P["reels"]}
cars = {c["day"]: c for c in P["carousels"]}
PILL = {"AI": "AI leverage", "GROWTH": "Growth systems", "FOUNDER": "Founder OS", "LABS": "From the labs"}
CTA = {"save": "Save", "share": "Share", "follow": "Follow", "link": "Link in bio", "comment": "Comment keyword"}


def verdict_cls(v):
    return {"STRONG": "s", "OK": "o"}.get(v, "w")


cells = []
for d in range(1, 31):
    date = start + dt.timedelta(days=d - 1)
    lab = f'<span class="cd">{date:%a} {date.day} {date:%b}</span>'
    if d in reels:
        r = reels[d]
        cells.append(f'<a class="cell reel p-{r["pillar"].lower()}" href="#d{d}">{lab}<span class="ck">Reel · {e(PILL[r["pillar"]])}</span><span class="ct">{e(r["title"])}</span><span class="cs"><b class="v {verdict_cls(r["hook"]["verdict"])}">{r["hook"]["score"]}</b> {r["seconds"]:.0f}s</span></a>')
    elif d in cars:
        c = cars[d]
        cells.append(f'<a class="cell car" href="#c{d}">{lab}<span class="ck">Carousel</span><span class="ct">{e(c["title"])}</span><span class="cs">{len(c["slides"])} slides</span></a>')
    else:
        cells.append(f'<div class="cell rest">{lab}<span class="ck">Stories</span><span class="ct">Behind the scenes + 20-min engagement round</span></div>')

scripts = []
for r in P["reels"]:
    hooks = "".join(
        f'<li class="{"pick" if i == 0 else ""}"><b class="v {verdict_cls(h["verdict"])}">{h["score"]}</b><span><span class="fm">#{h["formula"]} {e(h["name"])}</span>“{e(h["spoken"])}”<span class="os">On screen: {e(h["onscreen"])}</span></span></li>'
        for i, h in enumerate(r["hooks"])
    )
    rows = f'<tr class="hk"><td class="tc">0:00</td><td>{e(r["hook"]["spoken"])}</td><td class="ost">{e(r["hook"]["onscreen"])}</td><td class="vis">Hook card on frame 1</td></tr>'
    rows += "".join(
        f'<tr><td class="tc">0:{int(b["start"]):02d}</td><td>{e(b["vo"])}</td><td class="ost">{e(b["onscreen"])}</td><td class="vis">{e(b["visual"])}</td></tr>' for b in r["beats"]
    )
    src = f'<p class="src">Source: {" ".join(e(s) for s in r["sources"])}</p>' if r["sources"] else ""
    scripts.append(f'''<article class="script" id="d{r["day"]}">
<header><p class="eyebrow">Day {r["day"]} · {r["weekday"]} {dt.date.fromisoformat(r["date"]):%d %b} · {r["time"]}</p>
<h3>{e(r["title"])}</h3>
<p class="meta"><span class="chip p-{r["pillar"].lower()}">{e(PILL[r["pillar"]])}</span><span class="chip">{e(r["type"])}</span><span class="chip">{e(r["format"])}</span><span class="chip">~{r["seconds"]}s</span><span class="chip">CTA: {CTA[r["cta"]]}</span></p></header>
<div class="hooks"><p class="lbl">Hook options, scored (top one is used)</p><ol>{hooks}</ol></div>
<div class="tw"><table><thead><tr><th>Time</th><th>Voiceover</th><th>On screen</th><th>Visual</th></tr></thead><tbody>{rows}</tbody></table></div>
{src}</article>''')

carousels = "".join(
    f'<article class="script" id="c{c["day"]}"><header><p class="eyebrow">Day {c["day"]} · {c["weekday"]} {dt.date.fromisoformat(c["date"]):%d %b} · {c["time"]}</p><h3>{e(c["title"])}</h3><p class="meta"><span class="chip">Carousel</span><span class="chip">Repurposes day {c["from_day"]}</span></p></header><ol class="slides">{"".join(f"<li>{e(s)}</li>" for s in c["slides"])}</ol></article>'
    for c in P["carousels"]
)

n_reels = len(P["reels"])
avg = sum(r["hook"]["score"] for r in P["reels"]) / n_reels
end = start + dt.timedelta(days=29)

page = f'''<title>Zaiphr Reels Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,700;125,800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap">
<style>
/* Layout: one reading column; a 7-column month grid, then script cards. Zaiphr brand: black ground, lime signature. */
:root {{
  --bg: #07080c; --panel: #0e1016; --line: #1d2029; --fg: #eceef3; --mute: #8b90a0; --lime: #c8ff2e; --ink: #0a0d02;
  --ai: #c8ff2e; --growth: #7fd3ff; --founder: #ffb86b; --labs: #c59bff;
  --display: "Archivo", "Arial Black", system-ui, sans-serif; --body: "Inter", system-ui, sans-serif; --mono: "JetBrains Mono", ui-monospace, monospace;
  color-scheme: dark;
}}
body {{ background: var(--bg); color: var(--fg); font: 15px/1.6 var(--body); padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); padding-block: 40px 80px; }}
.wrap {{ max-width: 1120px; margin: 0 auto; display: grid; gap: 56px; }}
h1 {{ font: 800 clamp(2.2rem, 6vw, 4.2rem)/0.95 var(--display); font-stretch: 125%; letter-spacing: -0.02em; margin: 14px 0 0; text-wrap: balance; }}
h1 em {{ font-style: normal; color: var(--lime); }}
h2 {{ font: 700 clamp(1.5rem, 3vw, 2.1rem)/1.1 var(--display); font-stretch: 112%; margin: 0 0 18px; }}
h3 {{ font: 700 1.35rem/1.2 var(--display); font-stretch: 112%; margin: 6px 0 10px; text-wrap: balance; }}
.eyebrow, .lbl, .cd, .ck, .fm {{ font: 500 11px/1.4 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: var(--mute); }}
.lede {{ max-width: 68ch; color: var(--mute); font-size: 1.05rem; margin: 18px 0 0; }}
.facts {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin-top: 28px; }}
.facts div {{ background: var(--panel); padding: 16px 18px; display: grid; gap: 4px; }}
.facts b {{ font: 700 1.6rem/1 var(--display); font-variant-numeric: tabular-nums; }}
.facts span {{ color: var(--mute); font-size: .85rem; }}
.two {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }}
.box {{ border: 1px solid var(--line); border-radius: 14px; padding: 20px 22px; background: var(--panel); min-width: 0; }}
.box ul {{ margin: 10px 0 0; padding-left: 18px; display: grid; gap: 6px; }}
.box p {{ margin: 8px 0 0; color: var(--mute); }}
.legend {{ display: flex; flex-wrap: wrap; gap: 8px 18px; margin-bottom: 14px; font-size: .85rem; color: var(--mute); }}
.legend i {{ display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; }}
.grid {{ display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; }}
.dow {{ font: 500 11px var(--mono); color: var(--mute); text-transform: uppercase; letter-spacing: .1em; padding: 0 4px 4px; }}
.cell {{ min-height: 128px; border: 1px solid var(--line); border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 5px; text-decoration: none; color: inherit; background: var(--panel); min-width: 0; }}
.cell .ct {{ font-weight: 600; font-size: .86rem; line-height: 1.3; }}
.cell .cs {{ margin-top: auto; font: 500 11px var(--mono); color: var(--mute); }}
.cell.reel {{ border-left: 3px solid var(--pc); }}
.cell.reel:hover, .cell.car:hover {{ border-color: var(--pc, var(--fg)); }}
.cell.car {{ background: transparent; border-style: dashed; }}
.cell.rest {{ background: transparent; opacity: .55; }}
.p-ai {{ --pc: var(--ai); }} .p-growth {{ --pc: var(--growth); }} .p-founder {{ --pc: var(--founder); }} .p-labs {{ --pc: var(--labs); }}
.v {{ display: inline-block; min-width: 2.2em; text-align: center; border-radius: 6px; padding: 1px 5px; font: 600 12px var(--mono); font-variant-numeric: tabular-nums; }}
.v.s {{ background: var(--lime); color: var(--ink); }} .v.o {{ background: #2a2f1a; color: var(--lime); }} .v.w {{ background: #3a1d1d; color: #ff9a9a; }}
.scripts {{ display: grid; gap: 22px; }}
.script {{ border: 1px solid var(--line); border-radius: 16px; padding: 22px; background: var(--panel); scroll-margin-top: 20px; min-width: 0; }}
.meta {{ display: flex; flex-wrap: wrap; gap: 6px; margin: 0; }}
.chip {{ font: 500 11px var(--mono); text-transform: uppercase; letter-spacing: .08em; border: 1px solid var(--line); border-radius: 99px; padding: 4px 10px; color: var(--mute); }}
.chip[class*="p-"] {{ color: var(--pc); border-color: color-mix(in oklab, var(--pc) 45%, transparent); }}
.hooks {{ margin-top: 18px; }}
.hooks ol {{ list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 8px; }}
.hooks li {{ display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: start; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line); }}
.hooks li.pick {{ border-color: color-mix(in oklab, var(--lime) 50%, transparent); }}
.hooks li > span {{ display: grid; gap: 3px; min-width: 0; }}
.os {{ font: 500 12px var(--mono); color: var(--lime); }}
.tw {{ overflow-x: auto; margin-top: 18px; border: 1px solid var(--line); border-radius: 12px; }}
table {{ border-collapse: collapse; width: 100%; min-width: 680px; font-size: .9rem; }}
th {{ text-align: left; font: 500 11px var(--mono); text-transform: uppercase; letter-spacing: .1em; color: var(--mute); padding: 10px 12px; border-bottom: 1px solid var(--line); }}
td {{ padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }}
tr:last-child td {{ border-bottom: 0; }}
.tc {{ font: 500 12px var(--mono); color: var(--mute); font-variant-numeric: tabular-nums; white-space: nowrap; }}
.ost {{ font: 600 12px var(--mono); letter-spacing: .03em; color: var(--lime); width: 22%; }}
.vis {{ color: var(--mute); width: 26%; }}
tr.hk td {{ background: color-mix(in oklab, var(--lime) 6%, transparent); }}
.src {{ margin: 14px 0 0; font-size: .82rem; color: var(--mute); }}
.slides {{ margin: 12px 0 0; padding-left: 22px; display: grid; gap: 6px; }}
a {{ color: var(--lime); }}
a:focus-visible {{ outline: 2px solid var(--lime); outline-offset: 2px; }}
@media (max-width: 760px) {{
  .grid {{ grid-template-columns: 1fr; }} .dow {{ display: none; }}
  .cell {{ min-height: 0; }} .cell.rest {{ display: none; }}
}}
</style>
<div class="wrap">
<header>
  <p class="eyebrow">Zaiphr Labs · Instagram · for approval</p>
  <h1>30 days of <em>top-grade</em> reels.</h1>
  <p class="lede">{start:%d %b %Y} to {end:%d %b %Y}. Animated, voiced reels on AI leverage, growth, founder operations and our own lab work: the kind people save and send. Every hook is scored and every script is timed with the installed Instagram skills. Nothing claims a client, a result or a number we can't back.</p>
  <div class="facts">
    <div><b>{n_reels}</b><span>Reels, Mon to Fri</span></div>
    <div><b>{len(P["carousels"])}</b><span>Carousels, Saturdays</span></div>
    <div><b>{avg:.0f}</b><span>Average hook score / 100</span></div>
    <div><b>20–32s</b><span>Script length range</span></div>
    <div><b>8:30</b><span>AM IST posting time</span></div>
  </div>
</header>

<section>
  <h2>The strategy</h2>
  <div class="two">
    <div class="box"><p class="lbl">Positioning</p><p>Zaiphr Labs as India's sharpest AI consulting and engineering team. We earn "top 1%" by the quality of every frame and idea, never by saying it: frameworks people save, opinions with reasons, and real systems from our labs.</p></div>
    <div class="box"><p class="lbl">Audience</p><p>Founders, CEOs and business heads in India who want growth and want to use AI properly. Content is useful on its own, so it travels to people who don't follow us yet.</p></div>
    <div class="box"><p class="lbl">Weekly rhythm</p><ul><li>Mon, Thu: teach (frameworks, save-able)</li><li>Tue: opinion (a clear position)</li><li>Wed, Fri: breakdown or proof</li><li>Sat: carousel of the week's best reel</li><li>Sun: Stories only</li></ul></div>
    <div class="box"><p class="lbl">Production standard</p><ul><li>1080×1920, 30 fps, H.264, built in Remotion</li><li>Kinetic type, animated diagrams and system flows in Zaiphr's brand</li><li>Hook card on frame 1, burned-in captions, safe zones respected</li><li>Voiceover plus a subtle music bed</li></ul></div>
  </div>
</section>

<section>
  <h2>Calendar</h2>
  <div class="legend"><span><i style="background:var(--ai)"></i>AI leverage</span><span><i style="background:var(--growth)"></i>Growth systems</span><span><i style="background:var(--founder)"></i>Founder OS</span><span><i style="background:var(--labs)"></i>From the labs</span><span>Score = hook strength out of 100</span></div>
  <div class="grid">
    {"".join(f'<div class="dow">{d}</div>' for d in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])}
    {"".join(cells)}
  </div>
</section>

<section>
  <h2>Before we produce, three decisions</h2>
  <div class="two">
    <div class="box"><p class="lbl">1 · Voice</p><p>Your own voice recorded on your phone feels most authentic. An AI voice (ElevenLabs) is faster but needs a paid account. Or text-only reels with music, no voice.</p></div>
    <div class="box"><p class="lbl">2 · Day 22 and 24 footage</p><p>Both show our real systems. I can screen-record the website assistant and the AI News page myself; no input needed unless you want changes.</p></div>
    <div class="box"><p class="lbl">3 · Day 26 "Comment PILOT"</p><p>This promises a template by DM. I'll make the 6-week pilot template as a PDF; you (or a DM tool) send it to commenters. Or we switch the ask to "Save".</p></div>
  </div>
</section>

<section>
  <h2>Scripts</h2>
  <div class="scripts">{"".join(scripts)}</div>
</section>

<section>
  <h2>Carousels</h2>
  <div class="scripts">{carousels}</div>
</section>
</div>
'''
(HERE / "approval.html").write_text(page)
print("wrote approval.html", len(page) // 1024, "KB")
