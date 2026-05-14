/**
 * SceneOverlay.jsx
 *
 * Renders the three gradient overlays that sit on top of the background image
 * for each chapter — the accent gradient, the vertical vignette, and the
 * radial vignette. Kept separate so ChapterLayout stays clean.
 */

/**
 * @param {{ accent: string }} props
 */
export function SceneOverlay({ accent }) {
  return (
    <>
      {/* Accent color gradient (chapter-specific hue) */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />

      {/* Vertical vignette — darkens top and bottom */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,9,0.2),rgba(3,4,9,0.44)_55%,rgba(3,4,9,0.72))]" />

      {/* Radial vignette — darkens the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(6,7,11,0.2)_58%,rgba(6,7,11,0.78))]" />
    </>
  );
}
