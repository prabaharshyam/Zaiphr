"""
Combines plan.json + viz.py + audio timings into one Remotion props file per reel:
studio/public/props/dayNN.json (also used for covers).   python3 marketing/reels/props.py
"""
import json
import os
import pathlib
import sys

HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))
import viz  # noqa: E402

BUILD = pathlib.Path(os.environ.get("BUILD", "/home/user/reels-build"))
OUT = HERE / "studio/public/props"
OUT.mkdir(parents=True, exist_ok=True)
PILLAR = {"AI": "AI leverage", "GROWTH": "Growth systems", "FOUNDER": "Founder OS", "LABS": "From the labs"}

plan = json.loads((HERE / "plan.json").read_text())
for r in plan["reels"]:
    t = json.loads((BUILD / f"day{r['day']:02d}/timing.json").read_text())
    segs = t["segments"]
    scenes = []
    for i, s in enumerate(segs):
        start = 0.0 if i == 0 else round(segs[i]["start"] - 0.12, 3)  # cut slightly before the line
        end = t["duration"] if i == len(segs) - 1 else round(segs[i + 1]["start"] - 0.12, 3)
        if i == 0:
            scenes.append({"kind": "hook", "start": start, "end": end, "text": r["hook"]["onscreen"], "words": s["words"]})
        else:
            b = r["beats"][i - 1]
            scenes.append({"kind": "beat", "start": start, "end": end, "text": b["onscreen"], "viz": viz.VIZ[r["day"]][i - 1], "words": s["words"]})
    props = {
        "day": r["day"], "date": r["date"], "title": r["title"], "pillar": PILLAR[r["pillar"]], "pillarKey": r["pillar"],
        "hook": r["hook"]["onscreen"], "duration": t["duration"], "audio": f"audio/day{r['day']:02d}.wav", "scenes": scenes,
        "sources": r["sources"],
    }
    (OUT / f"day{r['day']:02d}.json").write_text(json.dumps(props, ensure_ascii=False, indent=1))
print("props for", len(plan["reels"]), "reels")
