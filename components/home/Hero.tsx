import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { MarkPoster } from "./MarkPoster";

/**
 * The opening view. The 3D logo is drawn by <HomeCanvas> behind this section; until it is ready (or
 * if it can't run) the flat pixel logo stands in the same place. The h1 is plain text, so search
 * engines and screen readers read the thesis once.
 */
export function Hero() {
  const { lead, follow } = site.thesis;
  const cut = follow.lastIndexOf(", ");
  return (
    <section data-scene-window data-nav-theme="dark" data-dock="" className="theme-dark relative z-10 flex min-h-[100svh] flex-col justify-end overflow-clip md:justify-center">
      <div aria-hidden className="scene-poster absolute top-[calc(var(--nav-h)+1rem)] right-0 left-0 mx-auto h-[calc(31svh-2.75rem)] w-[88vw] md:top-[14%] md:right-[2vw] md:left-auto md:mx-0 md:h-[72%] md:w-[46vw]">
        <MarkPoster id="hero-mark" />
      </div>
      {/* Keeps the words readable where the scene passes behind them. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-bg via-bg/80 to-transparent md:hidden" />

      <div className="container-x relative pt-[calc(var(--nav-h)+31svh)] pb-10 md:pt-[var(--nav-h)] md:pb-12">
        <div className="flex flex-col md:max-w-[50%]">
          <p data-scene-words className="rise label-mono flex items-center gap-3 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {site.name} · {site.category}
          </p>
          <h1 className="mt-5 font-editorial text-[clamp(3.1rem,7vw,8.4rem)] leading-[0.92] tracking-[-0.035em] md:mt-6 md:text-[clamp(3.1rem,min(7vw,12.5svh),8.4rem)]">
            <span className="rise-solid block max-w-[6.6em]">
              {lead}
            </span>
            <span className="rise mt-4 block text-[0.4em] leading-[1.08] tracking-[-0.018em] text-muted md:mt-6" style={{ animationDelay: "0.2s" }}>
              {cut < 0 ? (
                follow
              ) : (
                <>
                  <span className="block">{follow.slice(0, cut + 1)}</span>
                  <span className="block">{follow.slice(cut + 2)}</span>
                </>
              )}
            </span>
          </h1>
          <p className="rise order-2 mt-6 max-w-[34rem] text-base leading-relaxed text-muted md:order-none md:mt-8 md:text-lg" style={{ animationDelay: "0.3s" }}>
            {site.positioning}
          </p>
          <div className="rise mt-5 flex flex-wrap gap-3 md:mt-10" style={{ animationDelay: "0.4s" }}>
            <Button href="/contact" size="lg">
              Book a strategy call
            </Button>
            <Button href="/services" size="lg" variant="outline">
              Explore capabilities
            </Button>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute right-[var(--gutter)] bottom-8 hidden items-center gap-3 md:flex">
        <span className="label-mono text-[0.62rem] text-muted">Scroll to build it</span>
        <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
          <span className="absolute inset-0 block animate-[scroll-cue_1.8s_var(--ease-in-out)_infinite] bg-accent" />
        </span>
      </div>
    </section>
  );
}
