import React from "react";
import { AbsoluteFill } from "remotion";
import { C, F, display, label } from "./theme";
import { Mark, Wordmark } from "./ui";

const Grid: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${C.line}66 1px, transparent 1px), linear-gradient(90deg, ${C.line}66 1px, transparent 1px)`,
        backgroundSize: "90px 90px",
        maskImage: "radial-gradient(ellipse 80% 65% at 50% 45%, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 65% at 50% 45%, black 30%, transparent 80%)",
      }}
    />
    <AbsoluteFill style={{ background: `radial-gradient(800px 640px at 78% 26%, ${C.lime}2A, transparent 70%)` }} />
    <AbsoluteFill style={{ background: `radial-gradient(1100px 800px at 5% 100%, #2a3a0a50, transparent 70%)` }} />
  </>
);

const Words: React.FC<{ text: string; size: number; center?: boolean }> = ({ text, size, center }) => {
  const tokens = text.split(/\s+/);
  let next = false;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: size * 0.26, rowGap: size * 0.06, justifyContent: center ? "center" : "flex-start", ...display(size), textTransform: "uppercase" }}>
      {tokens.map((t, i) => {
        const em = next || /\d/.test(t) || /^[₹$]/.test(t);
        next = /^(=|→|>|≠|vs)$/.test(t);
        return (
          <span key={i} style={{ color: em ? C.lime : C.text, textShadow: em ? `0 0 40px ${C.lime}55` : "none" }}>
            {t}
          </span>
        );
      })}
    </div>
  );
};

export type CoverProps = { day: number; hook: string; title: string; pillar: string };

/** Reel cover, 1080x1920. Everything important sits inside the centre 1080x1350 (the grid crop). */
export const Cover: React.FC<CoverProps> = ({ day, hook, title, pillar }) => {
  const words = hook.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(words.length <= 3 ? 170 : words.length <= 5 ? 140 : 116, Math.floor(900 / (longest * 0.88)));
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Grid />
      <div style={{ position: "absolute", top: 330, left: 90, right: 90, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ ...label(26), color: C.lime, border: `1.5px solid ${C.lime}77`, borderRadius: 999, padding: "10px 20px" }}>{pillar}</div>
        <div style={{ ...label(26), color: C.muted }}>No. {String(day).padStart(2, "0")}</div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 90, right: 90 }}>
        <Words text={hook} size={size} />
      </div>
      <div style={{ position: "absolute", top: 1330, left: 90, right: 90, borderTop: `2px solid ${C.lineStrong}`, paddingTop: 34, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 38, color: C.text, maxWidth: 640 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Mark size={64} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1500, left: 90 }}>
        <Wordmark height={24} />
      </div>
    </AbsoluteFill>
  );
};

export type SlideProps = { day: number; title: string; slides: [string, string, string][]; index: number };

/** Carousel slide, 1080x1350. Slide 1 is the cover; the last is the ask. */
export const Slide: React.FC<SlideProps> = ({ slides, index }) => {
  const [kicker, big, small] = slides[index];
  const total = slides.length;
  const first = index === 0;
  const last = index === total - 1;
  const len = big.length;
  const size = first ? (len > 32 ? 100 : 116) : len > 30 ? 84 : len > 18 ? 100 : 132;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Grid />
      <div style={{ position: "absolute", top: 70, left: 80, right: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Mark size={52} />
          <Wordmark height={20} />
        </div>
        <div style={{ ...label(22), color: C.muted }}>
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      </div>
      {!first && !last ? (
        <div style={{ position: "absolute", top: 150, right: 60, ...display(420, 100), color: `${C.lime}12`, lineHeight: 1 }}>{String(index).padStart(2, "0")}</div>
      ) : null}
      <div style={{ position: "absolute", left: 80, right: 80, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 36 }}>
        {kicker ? <div style={{ ...label(28), color: C.lime }}>{kicker}</div> : null}
        <Words text={big} size={size} />
        {small ? <div style={{ fontFamily: F.body, fontWeight: 500, fontSize: 44, lineHeight: 1.3, color: C.muted, maxWidth: 860 }}>{small}</div> : null}
        {last ? <div style={{ ...label(28), color: C.limeInk, background: C.lime, alignSelf: "flex-start", borderRadius: 999, padding: "16px 30px" }}>@zaiphr.ai</div> : null}
      </div>
      {!last ? (
        <div style={{ position: "absolute", bottom: 70, right: 80, ...label(22), color: C.lime }}>Swipe →</div>
      ) : (
        <div style={{ position: "absolute", bottom: 70, left: 80, ...label(22), color: C.muted }}>zaiphr.in · AI Consulting &amp; Labs</div>
      )}
    </AbsoluteFill>
  );
};

export type Cover2Props = { day: number; hook: string; title: string; pillar: string; promise: string; chapters: number };

/** Season 2 cover, 1080x1920. Key content inside the centre 1080x1350 grid crop. */
export const Cover2: React.FC<Cover2Props> = ({ day, hook, title, pillar, promise, chapters }) => {
  const words = hook.split(/\s+/);
  const longest = Math.max(...words.map((w) => w.length));
  const size = Math.min(words.length <= 3 ? 168 : words.length <= 5 ? 136 : 116, Math.floor(900 / (longest * 0.88)));
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Grid />
      <div style={{ position: "absolute", right: -40, top: 520, ...display(720, 100), color: `${C.lime}0F`, lineHeight: 1 }}>{chapters > 1 ? chapters : ""}</div>
      <div style={{ position: "absolute", top: 320, left: 90, right: 90, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ ...label(26), color: C.limeInk, background: C.lime, borderRadius: 999, padding: "10px 20px" }}>Save for later</div>
        <div style={{ ...label(26), color: C.muted }}>Playbook {String(day).padStart(2, "0")}</div>
      </div>
      <div style={{ position: "absolute", top: 500, left: 90, right: 90 }}>
        <Words text={hook} size={size} />
        <div style={{ marginTop: 44, ...label(30), color: C.lime }}>→ {promise}</div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 90, right: 90, borderTop: `2px solid ${C.lineStrong}`, paddingTop: 30, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ ...label(20), color: C.lime, marginBottom: 10 }}>{pillar}</div>
          <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 36, color: C.text, maxWidth: 680 }}>{title}</div>
        </div>
        <Mark size={70} />
      </div>
      <div style={{ position: "absolute", top: 1520, left: 90 }}>
        <Wordmark height={24} />
      </div>
    </AbsoluteFill>
  );
};
