/**
 * AmbientParticles.jsx
 *
 * Renders the pre-computed dust particle and star dot elements
 * that are subsequently animated by GSAP via [data-particle] and [data-star] selectors.
 *
 * Particle positions are generated deterministically so there is no
 * layout thrash on re-renders and GSAP can safely grab them by data attribute.
 */

import { AMBIENT_PARTICLES, AMBIENT_STARS } from "../../animations/motionConfig";

// ─── Pre-computed particle data (generated once at module load) ───────────────

const dustParticles = Array.from(
  { length: AMBIENT_PARTICLES.count },
  (_, i) => ({
    id: i,
    left: `${AMBIENT_PARTICLES.baseLeft + i * AMBIENT_PARTICLES.leftStep}%`,
    top: `${AMBIENT_PARTICLES.baseTop + ((i * 11) % AMBIENT_PARTICLES.topMod)}%`,
    size: AMBIENT_PARTICLES.baseSize + (i % AMBIENT_PARTICLES.sizeMod) * AMBIENT_PARTICLES.sizeStep,
    opacity: AMBIENT_PARTICLES.baseOpacity + (i % 3) * AMBIENT_PARTICLES.opacityStep,
  }),
);

const starPoints = Array.from(
  { length: AMBIENT_STARS.count },
  (_, i) => ({
    id: i,
    left: `${AMBIENT_STARS.baseLeft + ((i * AMBIENT_STARS.leftMultiplier) % AMBIENT_STARS.leftMod)}%`,
    top: `${AMBIENT_STARS.baseTop + ((i * AMBIENT_STARS.topMultiplier) % AMBIENT_STARS.topMod)}%`,
    size: AMBIENT_STARS.baseSize + (i % 3),
    opacity: AMBIENT_STARS.baseOpacity + (i % 4) * AMBIENT_STARS.opacityStep,
  }),
);

// ─── Components ───────────────────────────────────────────────────────────────

/**
 * @param {{ sceneId: string }} props
 */
export function DustParticles({ sceneId }) {
  return (
    <>
      {dustParticles.map((p) => (
        <span
          key={`${sceneId}-dust-${p.id}`}
          data-particle
          className="absolute rounded-full bg-white/20 blur-[2px]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
        />
      ))}
    </>
  );
}

/**
 * @param {{ sceneId: string, chapterIndex: number }} props
 */
export function StarField({ sceneId, chapterIndex }) {
  const shadowColor =
    chapterIndex === 2
      ? "0 0 10px rgba(188,201,255,0.2)"
      : "0 0 8px rgba(255,255,255,0.12)";

  return (
    <>
      {starPoints.map((s) => (
        <span
          key={`${sceneId}-star-${s.id}`}
          data-star
          className="absolute rounded-full bg-white"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            boxShadow: shadowColor,
          }}
        />
      ))}
    </>
  );
}
