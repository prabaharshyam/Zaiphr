import { STORY_ID } from "./track";
import { StoryMotion } from "./StoryMotion";

/** What happens between a company's raw data and a system that works for it. Each step is one 3D shape. */
const STEPS = [
  {
    label: "Your data",
    title: "It starts with what you already have.",
    text: "Documents, calls, tickets and tables, scattered across the tools your teams use every day.",
  },
  {
    label: "Connected",
    title: "We put it in order.",
    text: "Every source is indexed in one place, and the permissions your teams already have are carried through.",
  },
  {
    label: "Trained",
    title: "We build the model around your work.",
    text: "It is tuned on your data and tested against your own benchmarks before anyone relies on it.",
  },
  {
    label: "In your cloud",
    title: "It lives inside your perimeter.",
    text: "The system runs in your environment. The weights, the code and the data belong to you.",
  },
  {
    label: "Run for you",
    title: "Then we keep it working.",
    text: "Agents answer, file and follow up around the clock, and we report the result against the metric we agreed on day one.",
  },
];

export function Story() {
  return (
    <section id={STORY_ID} data-quiet data-scene-window data-nav-theme="dark" data-dock="How it works" aria-labelledby="story-heading" className="story theme-dark relative z-10">
      <div className="story-stage">
        <div aria-hidden className="story-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-bg via-bg/85 to-transparent md:hidden" />
        <div className="story-inner relative mx-auto w-full max-w-[1600px] px-[var(--gutter)]">
          <h2 id="story-heading" className="label-mono text-muted">
            ( From raw data to working AI )
          </h2>
          <ol data-story-rail aria-hidden className="story-rail mt-5 flex gap-1.5 md:mt-8 md:max-w-[34rem]">
            {STEPS.map((s) => (
              <li key={s.label} className="h-0.5 flex-1 overflow-hidden rounded-full bg-line-strong">
                <span className="block h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
              </li>
            ))}
          </ol>
          <ol className="story-steps mt-6 md:mt-10">
            {STEPS.map((s, i) => (
              <li key={s.label} data-story-step className="story-step">
                <p className="label-mono text-accent">
                  0{i + 1} · {s.label}
                </p>
                <h3 className="mt-4 font-editorial text-[clamp(2.3rem,5vw,5.4rem)] leading-[0.98] tracking-[-0.03em] md:mt-6">{s.title}</h3>
                <p className="mt-4 max-w-[30rem] text-base leading-relaxed text-muted md:mt-7 md:text-xl">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <StoryMotion />
    </section>
  );
}
