"use client";

import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";

/** Footer CTA band - hidden on pages that end with their own closing CTA. */
export function FooterCta() {
  const pathname = usePathname();
  if (["/", "/services", "/about", "/contact"].includes(pathname)) return null;
  return (
      <div className="container-x relative grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-8">
          <p className="label-mono mb-6 text-muted">Next step</p>
          <p className="font-editorial text-[clamp(2.6rem,6vw,6rem)] leading-[0.96]">
            Let&apos;s build intelligence <span className="italic text-accent">you own.</span>
          </p>
        </div>
        <div className="flex flex-col items-start justify-end gap-4 md:col-span-4 md:items-end">
          <Button href="/contact" size="lg">
            Book a strategy call
          </Button>
          <a
            href={`mailto:${site.email}`}
            className="label-mono text-muted transition-colors hover:text-text"
          >
            {site.email}
          </a>
        </div>
      </div>
  );
}
