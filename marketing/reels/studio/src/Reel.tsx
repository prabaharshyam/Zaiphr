import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, label } from "./theme";
import { Background, Captions, Header, Headline, Progress, SceneOut, Word } from "./ui";
import { Motif, Viz } from "./motifs";

export type Scene = { kind: "hook" | "beat"; start: number; end: number; text: string; viz?: Viz; words: Word[] };
export type ReelProps = {
  day: number;
  date: string;
  title: string;
  pillar: string;
  pillarKey: string;
  hook: string;
  duration: number;
  audio: string;
  scenes: Scene[];
  sources: string[];
};

const HookScene: React.FC<{ text: string; dur: number }> = ({ text, dur }) => {
  const f = useCurrentFrame();
  // Visible on frame 0 (Instagram picks up the first frame), then a slow push-in.
  const s = interpolate(f, [0, dur], [1, 1.06], { extrapolateRight: "clamp" });
  const words = text.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(words.length <= 3 ? 150 : words.length <= 5 ? 124 : 104, Math.floor(900 / (longest * 0.88)));
  return (
    <AbsoluteFill style={{ transform: `scale(${s})` }}>
      <div style={{ position: "absolute", top: 470, left: 80, ...label(26), color: C.lime }}>●  Watch to the end</div>
      <Headline text={text} size={size} top={540} visibleAtStart />
    </AbsoluteFill>
  );
};

const fit = (text: string) => {
  const words = text.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  return Math.min(words.length > 4 ? 82 : 96, Math.floor(900 / (longest * 0.88)));
};

export const Reel: React.FC<ReelProps> = (p) => {
  const { fps, durationInFrames } = useVideoConfig();
  let lastText = p.hook;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Background />
      <Audio src={staticFile(p.audio)} />
      {p.scenes.map((sc, i) => {
        const from = Math.round(sc.start * fps);
        const to = i === p.scenes.length - 1 ? durationInFrames : Math.round(p.scenes[i + 1].start * fps);
        const dur = Math.max(1, to - from);
        const prev = p.scenes[i - 1];
        const next = p.scenes[i + 1];
        const text = sc.text || lastText;
        const sameText = i > 0 && text === lastText;
        lastText = text;
        const cont = !!(prev?.viz && sc.viz && prev.viz.m === sc.viz.m && sc.viz.m !== "end");
        const keepMotif = !!(next?.viz && sc.viz && next.viz.m === sc.viz.m);
        const isEnd = sc.viz?.m === "end";
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={`${sc.kind} ${i}`}>
            {sc.kind === "hook" ? (
              <SceneOut dur={dur}>
                <HookScene text={sc.text} dur={dur} />
              </SceneOut>
            ) : (
              <>
                {!isEnd ? (
                  <Headline text={text} visibleAtStart={sameText} size={fit(text)} />
                ) : null}
                {sc.viz ? (
                  keepMotif ? (
                    <Motif v={sc.viz} cont={cont} dur={dur} />
                  ) : (
                    <SceneOut dur={dur}>
                      <Motif v={sc.viz} cont={cont} dur={dur} />
                    </SceneOut>
                  )
                ) : null}
              </>
            )}
            <Captions words={sc.words} offset={sc.start} />
          </Sequence>
        );
      })}
      <Header pillar={p.pillar} />
      <Progress total={durationInFrames} />
    </AbsoluteFill>
  );
};
