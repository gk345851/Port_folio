/**
 * App.jsx
 *
 * The cinematic orchestrator.
 * It is now entirely decoupled from rendering logic, data fetching,
 * and animation details. It merely:
 *   1. Initializes global scrolling behavior
 *   2. Mounts the global UI layers (Nav, Rail)
 *   3. Mounts the sequential section tree
 */

import { useState, useRef, useMemo } from "react";
import { useLenisScroll } from "./hooks/useLenisScroll";

// Navigation
import { TopNavigation } from "./components/navigation/TopNavigation";
import { ChapterRail } from "./components/cinematic/ChapterRail";

// Isolated Sections
import { BeginningSection } from "./sections/BeginningSection";
import { BuilderSection } from "./sections/BuilderSection";
import { SystemsSection } from "./sections/SystemsSection";
import { AISection } from "./sections/AISection";
import { HorizonSection } from "./sections/HorizonSection";

export default function App() {
  const rootRef = useRef(null);
  const { travelTo } = useLenisScroll();

  // Track which section is currently centered in the viewport
  const [activeScene, setActiveScene] = useState("beginning");

  // We keep refs to the DOM nodes here in case global orchestration
  // (like a master GSAP timeline) is needed in the future.
  const sectionRefs = {
    beginning: useRef(null),
    builder: useRef(null),
    systems: useRef(null),
    intelligence: useRef(null),
    horizon: useRef(null),
  };

  return (
    <div ref={rootRef} className="relative overflow-x-hidden bg-obsidian text-white">
      {/* Global Cinematic Ambient Background */}
      <div className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_38%),linear-gradient(180deg,rgba(3,4,9,0.1),rgba(3,4,9,0.38))]" />
      
      {/* Global Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 z-10 bg-grain opacity-35 mix-blend-screen" />

      {/* Global Navigation Layers */}
      <TopNavigation travelTo={travelTo} />
      <ChapterRail activeChapterId={activeScene} travelTo={travelTo} />

      {/* Sequential Cinematic Tree */}
      <main>
        <BeginningSection
          sectionRef={sectionRefs.beginning}
          onActivate={setActiveScene}
          travelTo={travelTo}
        />
        <BuilderSection
          sectionRef={sectionRefs.builder}
          onActivate={setActiveScene}
        />
        <SystemsSection
          sectionRef={sectionRefs.systems}
          onActivate={setActiveScene}
        />
        <AISection
          sectionRef={sectionRefs.intelligence}
          onActivate={setActiveScene}
        />
        <HorizonSection
          sectionRef={sectionRefs.horizon}
          onActivate={setActiveScene}
        />
      </main>
    </div>
  );
}
