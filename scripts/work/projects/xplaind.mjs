/** Xplaind: live AI-careers learning platform. Imagery is real screenshots of xplaind.in. */
import { stage, win, phone, backdrop } from "../kit.mjs";

const URL = "https://www.xplaind.in";
/** The 2026 redesign: warm paper, deep teal, mint and sand. */
const T = { ink: "#0B3B3D", teal: "#0F4C4F", mint: "#D7E9E4", paper: "#FAF8F4", sand: "#E9E1D3" };
const at = (name, path, scroll = 0, mobile = false) => ({ name, url: URL + path, scroll, width: mobile ? 390 : 1440, height: mobile ? 790 : 900, settle: 3500 });

export default async function xplaind() {
  return {
    screens: [
      at("home", "/"),
      at("roles", "/", 900),
      at("learn", "/", 2080),
      at("lang", "/", 2750),
      at("paths", "/paths"),
      at("library", "/library?view=topics"),
      at("interview", "/interview/simulator"),
      at("m-home", "/", 0, true),
      at("m-roles", "/", 1500, true),
      at("m-learn", "/", 2350, true),
      at("m-lang", "/", 3300, true),
      at("m-paths", "/paths", 0, true),
    ],
    comps: [
      {
        file: "hero.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`radial-gradient(110% 90% at 80% 0%,#2F7A76,${T.teal} 45%,${T.ink})`, "rgba(215,233,228,.28)")}
${win({ src: s.home, left: 100, top: 150, w: 1500, h: 937, url: "xplaind.in" })}
${phone({ src: s["m-home"], left: 1480, top: 290, w: 400 })}`,
          }),
      },
      {
        file: "roles.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`linear-gradient(160deg,${T.paper},${T.mint})`)}
${win({ src: s.roles, left: 160, top: 130, w: 1680, h: 1050, url: "xplaind.in" })}`,
          }),
      },
      {
        file: "mobile.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`linear-gradient(150deg,#1F6461,${T.ink})`, "rgba(215,233,228,.4)")}
${phone({ src: s["m-home"], left: 300, top: 150, w: 430 })}
${phone({ src: s["m-roles"], left: 785, top: 90, w: 430 })}
${phone({ src: s["m-learn"], left: 1270, top: 150, w: 430 })}`,
          }),
      },
      {
        file: "lesson.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`linear-gradient(160deg,${T.paper},${T.sand})`)}
${win({ src: s.learn, left: 160, top: 130, w: 1680, h: 1050, url: "xplaind.in" })}`,
          }),
      },
      {
        file: "topics.jpg",
        w: 2000,
        h: 1250,
        html: (s) =>
          stage({
            w: 2000,
            h: 1250,
            body: `${backdrop(`linear-gradient(160deg,${T.mint},#B9D6CF)`)}
${win({ src: s.library, left: 100, top: 110, w: 1200, h: 750, url: "xplaind.in/library", extra: "z-index:1" })}
${win({ src: s.interview, left: 700, top: 420, w: 1200, h: 750, url: "xplaind.in/interview/simulator", extra: "z-index:2" })}`,
          }),
      },
      {
        file: "detail.jpg",
        w: 1000,
        h: 1250,
        html: (s) =>
          stage({
            w: 1000,
            h: 1250,
            body: `${backdrop(`linear-gradient(170deg,#2F7A76,${T.teal})`, "rgba(255,255,255,.25)")}${phone({ src: s["m-paths"], left: 285, top: 220, w: 430 })}`,
          }),
      },
      {
        file: "detail-2.jpg",
        w: 1000,
        h: 1250,
        html: (s) =>
          stage({
            w: 1000,
            h: 1250,
            body: `${backdrop(T.sand, "rgba(255,255,255,.7)")}${phone({ src: s["m-lang"], left: 285, top: 220, w: 430 })}`,
          }),
      },
    ],
  };
}
