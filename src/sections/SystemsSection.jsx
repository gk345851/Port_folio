/**
 * SystemsSection.jsx
 *
 * Chapter III — "Real-Time Systems"
 * Right-aligned content with a floating project card stack on the left.
 */

import { useRef } from "react";
import { ChapterLayout } from "../components/cinematic/ChapterLayout";
import { CinematicHeading } from "../components/cinematic/CinematicHeading";
import { FloatingProjectStack } from "../components/cards/FloatingProjectStack";
import { Pill } from "../components/ui/Pill";
import { useAmbientMotion } from "../hooks/useAmbientMotion";
import { chapters } from "../data/chapters";
import { getProjectsByChapter } from "../data/projects";

const chapter = chapters.find((c) => c.id === "systems");
const cards   = getProjectsByChapter("systems");

/**
 * @param {{ onActivate: (id: string) => void, sectionRef: React.RefObject }} props
 */
export function SystemsSection({ onActivate, sectionRef }) {
  useAmbientMotion(sectionRef, onActivate);

  return (
    <ChapterLayout chapter={chapter} chapterIndex={2} ref={sectionRef}>
      {/* Text column */}
      <div className="max-w-[36rem] self-center lg:order-2 lg:justify-self-end">
        <p className="text-[10px] uppercase tracking-cinematic text-white/36">
          {chapter.label}
        </p>
        <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/24">
          {chapter.eyebrow}
        </p>

        <CinematicHeading>{chapter.title}</CinematicHeading>

        <p className="mt-6 max-w-[28rem] text-[14px] leading-7 text-mist/68 md:text-[15px]">
          {chapter.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {chapter.meta.map((item) => (
            <Pill key={item}>{item}</Pill>
          ))}
        </div>
      </div>

      {/* Floating project cards */}
      <FloatingProjectStack cards={cards} align={chapter.align} />
    </ChapterLayout>
  );
}
