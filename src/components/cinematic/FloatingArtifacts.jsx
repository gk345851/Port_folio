/**
 * FloatingArtifacts.jsx
 *
 * PLACEHOLDER — Future home for holographic UI artifacts, drifting code fragments,
 * constellation node systems, and floating tech glyphs.
 *
 * When implemented, this component will receive the chapter's artifact config
 * and render a canvas or SVG-based overlay of interactive/animated elements.
 *
 * Currently renders nothing — import it and mount it when ready.
 */

/**
 * @param {{ chapterId: string, enabled?: boolean }} props
 */
export function FloatingArtifacts({ chapterId, enabled = false }) {
  if (!enabled) return null;

  // TODO: Implement constellation lines, holographic data badges,
  //       floating code characters, and tech glyphs per chapter.
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      data-artifacts={chapterId}
    />
  );
}
