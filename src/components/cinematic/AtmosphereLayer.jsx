/**
 * AtmosphereLayer.jsx
 *
 * Orchestrates all ambient overlay elements for a scene.
 * Each atmosphere flag in the chapter data maps to a set of
 * blurred spans that GSAP subsequently animates.
 *
 * This keeps ALL atmosphere rendering isolated from the layout grid.
 */

import { DustParticles, StarField } from "./AmbientParticles";

/**
 * Per-chapter accent hue for secondary blur layers.
 * Determined by scene ID to avoid conditional rendering in JSX.
 */
const HUES = {
  builder:      "bg-emerald-100/6",
  systems:      "bg-sky-200/7",
  intelligence: "bg-indigo-100/7",
  default:      "bg-white/7",
};

function getHue(sceneId) {
  return HUES[sceneId] ?? HUES.default;
}

/**
 * @param {{
 *   scene: import('../../data/chapters').Chapter,
 *   chapterIndex: number
 * }} props
 */
export function AtmosphereLayer({ scene, chapterIndex }) {
  const { id, atmosphere } = scene;
  const hue = getHue(id);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* ── Bloom ────────────────────────────────────────────────────── */}
      {atmosphere.bloom && (
        <>
          <span
            data-bloom
            className="absolute left-[10%] top-[12%] h-[32rem] w-[32rem] rounded-full bg-white/10 blur-[120px]"
          />
          <span
            data-bloom
            className={`absolute bottom-[4%] right-[6%] h-[24rem] w-[24rem] rounded-full ${hue} blur-[130px]`}
          />
        </>
      )}

      {/* ── Mist ─────────────────────────────────────────────────────── */}
      {atmosphere.mist && (
        <>
          <span
            data-mist
            className="absolute bottom-[8%] left-[-10%] h-56 w-[60%] rounded-full bg-white/7 blur-[90px]"
          />
          <span
            data-mist
            className={`absolute bottom-[20%] right-[-12%] h-48 w-[52%] rounded-full ${hue} blur-[100px]`}
          />
        </>
      )}

      {/* ── Clouds ───────────────────────────────────────────────────── */}
      {atmosphere.clouds && (
        <>
          <span
            data-cloud
            className="absolute left-[-12%] top-[10%] h-40 w-[44%] rounded-full bg-white/6 blur-[70px]"
          />
          <span
            data-cloud
            className="absolute right-[-8%] top-[18%] h-36 w-[36%] rounded-full bg-white/5 blur-[62px]"
          />
        </>
      )}

      {/* ── Shimmer ──────────────────────────────────────────────────── */}
      {atmosphere.shimmer && (
        <>
          <span
            data-shimmer
            className="absolute bottom-[18%] left-[18%] h-24 w-[42%] rounded-full bg-white/[0.05] blur-[26px]"
          />
          <span
            data-shimmer
            className="absolute bottom-[15%] right-[10%] h-20 w-[28%] rounded-full bg-sky-100/[0.04] blur-[22px]"
          />
        </>
      )}

      {/* ── Dust particles ───────────────────────────────────────────── */}
      {atmosphere.dust && <DustParticles sceneId={id} />}

      {/* ── Stars ────────────────────────────────────────────────────── */}
      {atmosphere.stars && (
        <StarField sceneId={id} chapterIndex={chapterIndex} />
      )}
    </div>
  );
}
