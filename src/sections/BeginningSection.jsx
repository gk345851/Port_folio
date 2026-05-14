/**
 * BeginningSection.jsx
 *
 * Chapter I — "The Beginning"
 * Hero chapter with CTA button.
 */

import { useRef } from "react";
import { ChapterLayout } from "../components/cinematic/ChapterLayout";
import { CinematicHeading } from "../components/cinematic/CinematicHeading";
import { Button } from "../components/ui/Button";
import { Pill } from "../components/ui/Pill";
import { useAmbientMotion } from "../hooks/useAmbientMotion";
import { chapters } from "../data/chapters";

const chapter = chapters.find((c) => c.id === "beginning");

/**
 * @param {{ onActivate: (id: string) => void, travelTo: (id: string) => void, sectionRef: React.RefObject }} props
 */
export function BeginningSection({ onActivate, travelTo, sectionRef }) {
  useAmbientMotion(sectionRef, onActivate);

  return (
    <ChapterLayout chapter={chapter} chapterIndex={0} ref={sectionRef}>
      {/* Text column */}
      <div className="max-w-[36rem] self-center">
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

        <Button onClick={() => travelTo(chapter.cta.target)}>
          {chapter.cta.label}
        </Button>
      </div>
    </ChapterLayout>
  );
}
