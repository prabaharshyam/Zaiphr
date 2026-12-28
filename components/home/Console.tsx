import { SystemConsole } from "@/components/sections/landing/SystemConsole";

/** The story lands on a working system: the console swings up from flat as it scrolls in. */
export function Console() {
  return (
    <section data-nav-theme="dark" data-dock="In production" aria-labelledby="console-heading" className="theme-dark relative z-10 bg-bg pt-16 pb-28 md:pt-24 md:pb-40">
      {/* Fades the 3D scene out instead of cutting it off. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full h-56 bg-gradient-to-t from-bg to-transparent" />
      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          <p className="label-mono text-muted">( In production )</p>
          <h2 id="console-heading" className="mt-6 font-editorial text-[clamp(2.7rem,6.4vw,6.6rem)] leading-[0.95] tracking-[-0.03em]">
            Built to run, <span className="text-muted">not to demo.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Most AI never leaves the pilot. Ours is integrated with your systems, measured against your metrics and watched in
            production from day one.
          </p>
        </div>
        <div data-fx="tilt" data-r-done="1" className="relative mt-14 md:mt-20">
          <div aria-hidden className="absolute inset-x-[8%] -top-10 h-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(200,255,46,0.16),transparent)]" />
          <div data-fx-target className="relative origin-[50%_100%] will-change-transform">
            <SystemConsole />
          </div>
        </div>
        <p className="label-mono mt-6 text-center text-[0.6rem] text-muted">Illustrative interface. A system we build and run for you, in your cloud.</p>
      </div>
    </section>
  );
}
