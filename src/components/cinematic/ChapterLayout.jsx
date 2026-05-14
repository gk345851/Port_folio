/**
 * ChapterLayout.jsx
 *
 * The structural wrapper that every section component uses.
 * Provides:
 *   - The full-screen section shell with scene-panel class
 *   - Background image with [data-bg] attribute for GSAP parallax
 *   - AtmosphereLayer
 *   - SceneOverlay
 *   - FloatingArtifacts (placeholder)
 *   - The content grid slot
 *
 * Each individual section renders its content as children,
 * inside the data-content grid.
 */

import { forwardRef } from "react";
import { AtmosphereLayer } from "./AtmosphereLayer";
import { SceneOverlay } from "./SceneOverlay";
import { FloatingArtifacts } from "./FloatingArtifacts";

/**
 * @typedef {object} ChapterLayoutProps
 * @property {import('../../data/chapters').Chapter} chapter - chapter data object
 * @property {number} chapterIndex - 0-based index of this chapter
 * @property {React.ReactNode} children - section-specific content
 */

export const ChapterLayout = forwardRef(
  /**
   * @param {ChapterLayoutProps} props
   * @param {React.Ref<HTMLElement>} ref
   */
  ({ chapter, chapterIndex, children }, ref) => {
    const isRight  = chapter.align === "right";
    const isCenter = chapter.align === "center";

    const gridCols = isCenter
      ? ""
      : isRight
        ? "lg:grid-cols-[0.88fr_1.12fr]"
        : "lg:grid-cols-[0.92fr_1.08fr]";

    return (
      <section
        id={chapter.id}
        ref={ref}
        className="scene-panel relative flex min-h-screen items-center overflow-hidden"
      >
        {/* Background image — GSAP parallax target */}
        <img
          src={chapter.image}
          alt={chapter.eyebrow}
          data-bg
          loading={chapterIndex === 0 ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Ambient atmosphere layers */}
        <AtmosphereLayer scene={chapter} chapterIndex={chapterIndex} />

        {/* Gradient overlays */}
        <SceneOverlay accent={chapter.accent} />

        {/* Future holographic artifacts (disabled by default) */}
        <FloatingArtifacts chapterId={chapter.id} enabled={false} />

        {/* Content grid */}
        <div
          data-content
          className={`relative z-20 mx-auto grid w-full max-w-[1600px] gap-10 px-6 pb-12 pt-20 md:px-10 lg:gap-12 lg:pb-16 lg:pt-24 lg:px-14 xl:px-24 2xl:px-32 ${gridCols}`}
        >
          {children}
        </div>
      </section>
    );
  },
);

ChapterLayout.displayName = "ChapterLayout";
