"""
Voiceover + mix for every reel in plan.json.

For each reel: voices the hook and every beat with Kokoro (af_heart), trims silence, lays the
lines out with tight reel pacing, estimates word timings for captions, then mixes the voice over
the pillar's music bed with ducking and loudness normalisation.

    python3 marketing/reels/audio/voice.py [day ...]

Needs: kokoro-onnx + model files in $TTS_DIR (default /home/user/tts), ffmpeg.
Writes: $BUILD/dayNN/{voice.wav,mix.wav,timing.json} and studio/public/audio/dayNN.wav
"""
import json
import os
import pathlib
import re
import subprocess
import sys

import numpy as np
import soundfile as sf

HERE = pathlib.Path(__file__).parent
REELS = HERE.parent
TTS_DIR = pathlib.Path(os.environ.get("TTS_DIR", "/home/user/tts"))
BUILD = pathlib.Path(os.environ.get("BUILD", "/home/user/reels-build"))
MUSIC = BUILD / "music"
PUBLIC = REELS / "studio/public/audio"

VOICE, SPEED, SR = "af_heart", 1.08, 24000
LEAD, GAP_AFTER_HOOK, GAP, GAP_BEFORE_CTA, TAIL = 0.12, 0.28, 0.16, 0.24, 1.6
BED_BY_PILLAR = {"AI": "a", "GROWTH": "c", "FOUNDER": "d", "LABS": "b"}

# Spoken forms for things the TTS would otherwise read awkwardly.
SAY = [
    (r"\b7x\b", "seven times"),
    (r"zaiphr\.in", "Zayfer dot in"),
    (r"\bzaiphr\b", "Zayfer"),
    (r"\bWhatsApp\b", "WhatsApp"),
    (r"\bCRM\b", "C R M"),
    (r"\bHBR\b", "Harvard Business Review"),
]


def spoken(text):
    for pat, rep in SAY:
        text = re.sub(pat, rep, text, flags=re.I)
    return text


def trim(x, thresh=0.012, pad=0.03):
    idx = np.where(np.abs(x) > thresh)[0]
    if not len(idx):
        return x
    a = max(0, idx[0] - int(pad * SR))
    b = min(len(x), idx[-1] + int(pad * SR))
    return x[a:b]


def word_times(text, start, dur):
    words = text.split()
    weights = [len(re.sub(r"[^\w]", "", w)) + 2 for w in words]
    total = sum(weights)
    t, out = start, []
    for w, wt in zip(words, weights):
        d = dur * wt / total
        out.append({"w": w, "s": round(t, 3), "e": round(t + d, 3)})
        t += d
    return out


def main(days):
    from kokoro_onnx import Kokoro

    plan = json.loads((REELS / "plan.json").read_text())
    k = Kokoro(str(TTS_DIR / "kokoro-v1.0.onnx"), str(TTS_DIR / "voices-v1.0.bin"))
    PUBLIC.mkdir(parents=True, exist_ok=True)
    for r in plan["reels"]:
        if days and r["day"] not in days:
            continue
        out = BUILD / f"day{r['day']:02d}"
        out.mkdir(parents=True, exist_ok=True)
        lines = [r["hook"]["spoken"]] + [b["vo"] for b in r["beats"]]
        pieces, segs, t = [np.zeros(int(LEAD * SR))], [], LEAD
        for i, line in enumerate(lines):
            audio, sr = k.create(spoken(line), voice=VOICE, speed=SPEED, lang="en-us")
            assert sr == SR
            audio = trim(np.asarray(audio, dtype=np.float32))
            dur = len(audio) / SR
            segs.append({"i": i, "text": line, "start": round(t, 3), "end": round(t + dur, 3), "words": word_times(line, t, dur)})
            pieces.append(audio)
            t += dur
            gap = GAP_AFTER_HOOK if i == 0 else (GAP_BEFORE_CTA if i == len(lines) - 2 else GAP)
            if i < len(lines) - 1:
                pieces.append(np.zeros(int(gap * SR)))
                t += gap
        pieces.append(np.zeros(int(TAIL * SR)))
        total = t + TAIL
        voice = np.concatenate(pieces)
        sf.write(out / "voice.wav", voice, SR)

        bed = MUSIC / f"bed-{BED_BY_PILLAR[r['pillar']]}.wav"
        mix = out / "mix.wav"
        # Voice: loudness-normalised and slightly brightened. Music: low, ducked under the voice,
        # faded out at the end. Final: -14 LUFS (Instagram's playback target), true peak -1.
        fc = (
            f"[0:a]aresample=48000,highpass=f=70,equalizer=f=3500:t=q:w=1:g=2,loudnorm=I=-16:TP=-2:LRA=7,asplit=2[vo][sc];"
            f"[1:a]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,volume=-17dB,afade=t=in:d=0.4,afade=t=out:st={total - 1.4:.3f}:d=1.4[mu];"
            f"[mu][sc]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=350[duck];"
            f"[vo][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1:LRA=9[out]"
        )
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(out / "voice.wav"), "-i", str(bed),
                        "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-ac", "2", str(mix)], check=True)
        subprocess.run(["cp", str(mix), str(PUBLIC / f"day{r['day']:02d}.wav")], check=True)
        (out / "timing.json").write_text(json.dumps({"day": r["day"], "duration": round(total, 3), "segments": segs}, indent=1))
        print(f"day {r['day']:>2}: {total:5.1f}s  ({len(lines)} lines)  bed {BED_BY_PILLAR[r['pillar']]}")


if __name__ == "__main__":
    main([int(a) for a in sys.argv[1:]])
