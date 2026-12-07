import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { PixelField } from "@/components/effects/PixelField";
import { PixelTwinkle } from "@/components/effects/PixelTwinkle";

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="theme-dark relative z-10 overflow-hidden border-t border-line bg-bg py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-40 h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(200,255,46,0.14),transparent_65%)]" />
      <PixelTwinkle tone="dark" density={0.008} className="absolute inset-y-0 left-0 w-full md:w-1/2" />
      <PixelField tone="dark" className="absolute top-1/2 right-0 hidden h-[78%] w-[min(50vw,760px)] -translate-y-1/2 md:block" />
      <div className="container-x relative">
        <LogoMark className="h-12 w-12" />
        <h2 id="cta-heading" className="mt-10 max-w-[16ch] font-editorial text-[clamp(2.8rem,7.5vw,8rem)] leading-[0.95]">
          Name the outcome. <span className="italic text-accent">We&apos;ll do the work.</span>
        </h2>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button href="/contact" size="lg">
            Book a strategy call
          </Button>
          <a href={`mailto:${site.email}`} className="label-mono text-muted underline-offset-4 transition-colors hover:text-text hover:underline">
            {site.email}
          </a>
        </div>
        <p className="mt-6 text-sm text-muted">A senior partner replies within one business day.</p>
      </div>
    </section>
  );
}
