/**
 * HorizonSection.jsx
 *
 * Chapter V — "The Horizon"
 * Centered content with contact links at the bottom.
 */

import { useRef } from "react";
import { ChapterLayout } from "../components/cinematic/ChapterLayout";
import { CinematicHeading } from "../components/cinematic/CinematicHeading";
import { Pill } from "../components/ui/Pill";
import { useAmbientMotion } from "../hooks/useAmbientMotion";
import { chapters } from "../data/chapters";

const chapter = chapters.find((c) => c.id === "horizon");

/**
 * @param {{ onActivate: (id: string) => void, sectionRef: React.RefObject }} props
 */
export function HorizonSection({ onActivate, sectionRef }) {
  useAmbientMotion(sectionRef, onActivate);

  return (
    <ChapterLayout chapter={chapter} chapterIndex={4} ref={sectionRef}>
      {/* Text column (Centered) */}
      <div className="max-w-[36rem] self-center lg:col-span-2 lg:max-w-[42rem]">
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

        {/* Contact Links */}
        <div className="mt-12 grid gap-4 md:max-w-3xl md:grid-cols-3">
          {chapter.contact.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="group rounded-[26px] border border-white/7 bg-white/6 p-5 backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/9"
            >
              <p className="text-[10px] uppercase tracking-cinematic text-white/32">
                {item.label}
              </p>
              <p className="mt-3 text-sm text-white/72 transition group-hover:text-white/88">
                {item.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </ChapterLayout>
  );
}
