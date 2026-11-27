import React from "react";
import { Composition, Still } from "remotion";
import { FPS, H, W } from "./theme";
import { Reel, ReelProps } from "./Reel";
import { Cover, CoverProps, Slide, SlideProps } from "./Stills";
import day01 from "../public/props/day01.json";

const d1 = day01 as unknown as ReelProps;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Reel"
      component={Reel as unknown as React.FC<Record<string, unknown>>}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={Math.ceil(d1.duration * FPS)}
      defaultProps={d1 as unknown as Record<string, unknown>}
      calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil((props as unknown as ReelProps).duration * FPS) })}
    />
    <Still
      id="Cover"
      component={Cover as unknown as React.FC<Record<string, unknown>>}
      width={W}
      height={H}
      defaultProps={{ day: d1.day, hook: d1.hook, title: d1.title, pillar: d1.pillar } satisfies CoverProps}
    />
    <Still
      id="Slide"
      component={Slide as unknown as React.FC<Record<string, unknown>>}
      width={1080}
      height={1350}
      defaultProps={{ day: 6, title: "The AI opportunity filter", slides: [["The AI opportunity filter", "Most AI projects fail before code", "Swipe."], ["Question 1", "Does it happen 50+ times a week?", "Rare tasks never pay back the build."]], index: 1 } satisfies SlideProps}
    />
  </>
);
