import { MARK_PATHS } from "@/lib/brand";

/**
 * The logo as a still wall of blocks. It holds the place of the 3D logo until that is drawing, and
 * stays when it can't run. Plain SVG, so it arrives with the page.
 */
export function MarkPoster({ id }: { id: string }) {
  return (
    <svg viewBox="-20 -20 701 563" className="h-full w-full" style={{ transform: "perspective(1100px) rotateY(-20deg) rotateX(6deg)" }}>
      <defs>
        {[
          ["stone", "#4a4d57", "#6d717d"],
          ["lime", "#93bf1c", "#c8ff2e"],
        ].map(([name, side, top]) => (
          <pattern key={name} id={`${id}-${name}`} width="13" height="13" patternUnits="userSpaceOnUse">
            <rect width="11.4" height="11.4" rx="1" fill={side} />
            <rect width="11.4" height="2.4" rx="1" fill={top} />
          </pattern>
        ))}
      </defs>
      <path d={MARK_PATHS.brackets} fill={`url(#${id}-stone)`} />
      <path d={MARK_PATHS.slash} fill={`url(#${id}-lime)`} />
    </svg>
  );
}
