"use client";

import { useSelectedLayoutSegments } from "next/navigation";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";

/**
 * Footer CTA band - hidden on pages that end with their own closing CTA.
 *
 * Reads the route's segments, not usePathname(): when the host re-renders the cached home page, the
 * server can see its path as "/index" instead of "/". The band was then in the HTML but not in the
 * browser, so React threw the page away and rebuilt it, which dropped the classes the 3D story needs.
 */
export function FooterCta() {
  const path = useSelectedLayoutSegments().join("/");
  if (["", "index", "services", "about", "contact"].includes(path)) return null;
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
