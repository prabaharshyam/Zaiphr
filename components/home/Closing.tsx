import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { PixelField } from "@/components/effects/PixelField";
import { CLOSING_ID } from "./track";

/** The end of the page: the blocks come back together as the logo beside the final call to action. */
export function Closing() {
  return (
    <section id={CLOSING_ID} data-scene-window data-nav-theme="dark" data-dock="" aria-labelledby="cta-heading" className="theme-dark relative z-10 flex min-h-[100svh] flex-col justify-end overflow-clip md:justify-center">
      <div aria-hidden className="scene-poster absolute top-16 right-0 left-0 mx-auto h-[34svh] w-[88vw] md:top-[14%] md:right-[2vw] md:left-auto md:mx-0 md:h-[72%] md:w-[46vw]">
        <PixelField tone="dark" className="h-full w-full" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-bg via-bg/80 to-transparent md:hidden" />
      <div className="container-x relative pt-[46svh] pb-16 md:py-32">
        <div className="md:max-w-[52%]">
          <h2 id="cta-heading" className="font-editorial text-[clamp(3rem,7.4vw,8.6rem)] leading-[0.92] tracking-[-0.035em]">
            Name the outcome. <span className="text-accent">We&apos;ll do the work.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-12">
            <Button href="/contact" size="lg">
              Book a strategy call
            </Button>
            <a href={`mailto:${site.email}`} className="label-mono text-muted underline-offset-4 transition-colors hover:text-text hover:underline">
              {site.email}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">A senior partner replies within one business day.</p>
        </div>
      </div>
    </section>
  );
}
