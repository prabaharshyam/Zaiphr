# Instagram reels pipeline

The 30-day calendar for @zaiphr_labs (7 Dec 2026 to 5 Jan 2027): 22 reels, 4 carousels and 4 Stories days.
Everything is generated from code, so a script change or a new month is a re-run, not a re-edit.

## Source of truth

| File | What it holds |
| --- | --- |
| `plan.py` | Every reel: hook, beats (voice-over + on-screen text), CTA, sources. Carousels too. |
| `viz.py` | The animated visual for each beat (motif name + its data). |
| `post.py` | Captions and hashtags for every post, and the final carousel slide copy. Run it to lint all captions. |

## Build steps

```bash
python3 marketing/reels/build.py          # scores hooks, times beats -> plan.json, calendar.md
python3 marketing/reels/audio/music.py    # original music beds (synthesised, no licensing)
python3 marketing/reels/audio/voice.py    # Kokoro voice-over + mix per reel (needs model files in $TTS_DIR)
python3 marketing/reels/props.py          # per-reel props for Remotion
cd marketing/reels/studio
npx remotion render src/index.ts Reel out/day01.mp4 --props=public/props/day01.json
npx remotion still src/index.ts Cover out/day01.png --props=<cover props>
python3 marketing/reels/package.py        # one folder per day + posts.json for the delivery page
```

`studio/` is a Remotion project: `src/Reel.tsx` (timeline), `src/motifs.tsx` (the 30 animated
visuals), `src/ui.tsx` (background, header, headline, captions), `src/Stills.tsx` (covers and
carousel slides). Output: 1080x1920, 30 fps, H.264, audio at -14 LUFS.

## Licences

- Remotion is free for individuals and companies of up to 3 people. Above that, a company licence
  is needed (remotion.pro).
- Voice: Kokoro-82M (Apache-2.0), voice `af_heart`.
- Music: synthesised in `audio/music.py`, owned outright.
- Fonts in `studio/public/`: Archivo, Inter and JetBrains Mono, all SIL Open Font License 1.1.
