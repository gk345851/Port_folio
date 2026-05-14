/**
 * ChapterRail.jsx
 *
 * Left-side vertical progress rail that shows which chapter is active.
 * Animates the line width for the active item.
 * Uses travelTo() for smooth navigation.
 */

import { railItems } from "../../data/chapters";

export function ChapterRail({ activeChapterId, travelTo }) {
  const onNavigate = (event, targetId) => {
    event.preventDefault();
    travelTo(targetId);
  };

  return (
    <aside className="fixed left-1 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="flex items-center gap-2.5">
        <div className="h-52 w-px bg-white/6" />
        <div className="flex flex-col gap-4">
          {railItems.map((item) => {
            const isActive = item.id === activeChapterId;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => onNavigate(e, item.id)}
                className="group flex items-center gap-2 text-[8px] uppercase tracking-[0.26em] text-white/18 transition hover:text-white/42"
              >
                <span
                  className={`block h-px transition-all ${
                    isActive
                      ? "w-7 bg-white/40"
                      : "w-4 bg-white/10 group-hover:w-5 group-hover:bg-white/24"
                  }`}
                />
                <span className={isActive ? "text-white/42" : ""}>
                  {item.index}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
