"""
Packages the 30-day calendar into one folder per day plus posts.json for the delivery page.

    python3 marketing/reels/package.py

Reads $BUILD/dayNN/{reel.mp4,cover.png,slide-XX.png}; writes $BUILD/package/NN-<slug>/ with the
files to upload and caption.txt, and $BUILD/package/posts.json.
"""
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys

HERE = pathlib.Path(__file__).parent
sys.path.insert(0, str(HERE))
import post  # noqa: E402

BUILD = pathlib.Path(os.environ.get("BUILD", "/home/user/reels-build"))
PKG = BUILD / "package"

# Sundays are Stories days: no feed post, a short sequence instead (the owner shoots frame 3).
STORIES = {
    7: ("Week 1 recap", "Day 1 reel (the AI opportunity filter)",
        "Poll: Which question kills most of your AI ideas? Volume / Data / Cost of error",
        "A real photo or 10-second clip from your week: a whiteboard, a client workshop, the team at work",
        "Question sticker: What's one task your team does 50+ times a week?"),
    14: ("Week 2 recap", "Day 9 reel (3 follow-ups that get replies)",
         "Quiz: Which follow-up gets the most replies? Just checking in / One proof / An easy no (answer: an easy no)",
         "Behind the scenes: a screen recording of something being built in the lab (no client data on screen)",
         "Question sticker: Which growth loop leaks most in your business?"),
    21: ("Week 3 recap", "Day 17 reel (the 1-page decision memo)",
         "Poll: Does your team still run status meetings? Yes, weekly / We moved to a rhythm",
         "A real photo from the week: your own weekly numbers sheet, blurred where needed",
         "Slider: How much of your week is meetings?"),
    28: ("Week 4 recap", "Day 22 reel (our website's AI assistant)",
         "Poll: Agent or automation for invoices in one fixed format? Agent / Automation (answer: automation)",
         "Behind the scenes: the AI news brief arriving in the inbox at 6 AM",
         "Question sticker: What should we build in the lab next?"),
}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:40]


def probe(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    return round(float(r.stdout.strip()), 1)


def main():
    plan = json.loads((HERE / "plan.json").read_text())
    if PKG.exists():
        shutil.rmtree(PKG)
    PKG.mkdir(parents=True)
    posts = []
    for r in plan["reels"]:
        d = r["day"]
        src = BUILD / f"day{d:02d}"
        out = PKG / f"{d:02d}-{slug(r['title'])}"
        out.mkdir()
        shutil.copy(src / "reel.mp4", out / f"zaiphr-day{d:02d}-reel.mp4")
        shutil.copy(src / "cover.png", out / f"zaiphr-day{d:02d}-cover.png")
        (out / "caption.txt").write_text(post.full(d) + "\n")
        posts.append({
            "day": d, "date": r["date"], "weekday": r["weekday"], "time": r["time"], "kind": "reel",
            "title": r["title"], "pillar": r["pillar"], "hook": r["hook"]["onscreen"], "cta": r["cta"],
            "seconds": probe(src / "reel.mp4"), "mb": round((src / "reel.mp4").stat().st_size / 1e6, 1),
            "caption": post.full(d), "sources": r["sources"],
            "files": {"video": f"zaiphr-day{d:02d}-reel.mp4", "cover": f"zaiphr-day{d:02d}-cover.png"},
        })
    for c in plan["carousels"]:
        d = c["day"]
        src = BUILD / f"day{d:02d}"
        out = PKG / f"{d:02d}-carousel-{slug(c['title'])}"
        out.mkdir()
        slides = sorted(src.glob("slide-*.png"))
        names = []
        for i, s in enumerate(slides, 1):
            n = f"zaiphr-day{d:02d}-slide-{i:02d}.png"
            shutil.copy(s, out / n)
            names.append(n)
        (out / "caption.txt").write_text(post.full(d) + "\n")
        posts.append({
            "day": d, "date": c["date"], "weekday": c["weekday"], "time": c["time"], "kind": "carousel",
            "title": c["title"], "pillar": next(x["pillar"] for x in plan["reels"] if x["day"] == c["from_day"]),
            "from_day": c["from_day"], "caption": post.full(d), "files": {"slides": names},
        })
    reel_dates = {p["day"]: p["date"] for p in posts}
    import datetime

    start = datetime.date.fromisoformat(plan["start"])
    for d, (title, repost, f2, f3, f4) in STORIES.items():
        date = start + datetime.timedelta(days=d - 1)
        frames = [f"1. Repost the {repost} to Stories", f"2. {f2}", f"3. {f3}", f"4. {f4}"]
        out = PKG / f"{d:02d}-stories"
        out.mkdir()
        (out / "stories-plan.txt").write_text(f"Day {d}, {date:%a %d %b %Y}: {title}\n\n" + "\n".join(frames) + "\n\nThen 15 minutes of replies and comments on 10 founder accounts.\n")
        posts.append({"day": d, "date": date.isoformat(), "weekday": f"{date:%a}", "time": "Any time", "kind": "stories", "title": title, "frames": frames})
    assert len(reel_dates) == 26
    posts.sort(key=lambda p: p["day"])
    # Hosted copies (delivery page asset store), keyed by build path; filled in as files upload.
    amap = BUILD / "assets.json"
    hosted = json.loads(amap.read_text()) if amap.exists() else {}
    for p in posts:
        src = BUILD / f"day{p['day']:02d}"
        if p["kind"] == "reel":
            p["urls"] = {"video": hosted.get(str(src / "reel.mp4")), "cover": hosted.get(str(src / "cover.png"))}
        elif p["kind"] == "carousel":
            p["urls"] = {"slides": [hosted.get(str(src / f"slide-{i:02d}.png")) for i in range(1, len(p["files"]["slides"]) + 1)]}
    (PKG / "posts.json").write_text(json.dumps(posts, ensure_ascii=False, indent=1))
    print(len(posts), "days packaged in", PKG)


if __name__ == "__main__":
    main()
