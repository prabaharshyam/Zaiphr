/**
 * Where the visitor is in the 3D story, worked out from the page itself. The words and the 3D scene
 * both read this, so they can never drift apart.
 */
export const STORY_ID = "story";
export const CLOSING_ID = "closing";
export const STEPS = 5;

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const smooth = (t: number) => t * t * (3 - 2 * t);

/** 0 to STEPS while the story is pinned. */
export function storyProgress(rect: { top: number; height: number }, vh: number) {
  return clamp(-rect.top / Math.max(rect.height - vh, 1)) * STEPS;
}

/**
 * Position along the scene's SEQUENCE: 1 is the logo in the hero, 2 to 6 are the story's steps,
 * and 7 is the logo again at the end of the page.
 */
export function sceneTrack(story: DOMRect | null, closing: DOMRect | null, vh: number) {
  if (closing && closing.top < vh) return 6 + smooth(clamp((vh - closing.top) / (vh * 0.85)));
  if (!story) return 1;
  if (story.top > 0) return 1 + smooth(clamp(1 - story.top / (vh * 0.92)));
  const g = clamp(storyProgress(story, vh) - 0.5, 0, STEPS - 1);
  const i = Math.min(Math.floor(g), STEPS - 2);
  // Hold each shape for a moment, then travel to the next.
  return 2 + i + clamp((g - i - 0.16) / 0.68);
}
