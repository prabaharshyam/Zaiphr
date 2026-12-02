import { loadFont as loadLocal } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Zaiphr Labs brand, matched to zaiphrlabs.com. */
export const C = {
  bg: "#05060A",
  bg2: "#0B0D12",
  panel: "#11141B",
  line: "#1E222C",
  lineStrong: "#2B3040",
  text: "#EDEEF2",
  muted: "#8A90A2",
  lime: "#C8FF2E",
  limeInk: "#0A0D02",
  red: "#FF5A4F",
  amber: "#FFB547",
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;

loadLocal({ family: "Archivo", url: staticFile("Archivo-Variable.woff2"), weight: "100 900", stretch: "62% 125%" });
// Fonts are bundled in public/ (both OFL), so renders never depend on the network.
loadLocal({ family: "Inter", url: staticFile("Inter-Variable.woff2"), weight: "100 900" });
loadLocal({ family: "JetBrains Mono", url: staticFile("JetBrainsMono-Variable.woff2"), weight: "100 800" });

export const F = {
  display: "Archivo, 'Arial Black', sans-serif",
  body: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace",
};

/** Display type: Archivo, extra-wide, heavy. */
export const display = (size: number, stretch = 118): React.CSSProperties => ({
  fontFamily: F.display,
  fontWeight: 800,
  fontStretch: `${stretch}%`,
  fontSize: size,
  lineHeight: 0.98,
  letterSpacing: "-0.02em",
});

export const label = (size = 24): React.CSSProperties => ({
  fontFamily: F.mono,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
});
