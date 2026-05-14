/**
 * ChapterNavigation.jsx
 *
 * In-chapter navigation: used for "Next chapter" forward links
 * or future interactive chapter transition triggers.
 *
 * PLACEHOLDER — Currently a stub. Wire up when chapter-to-chapter
 * cinematic transitions are implemented.
 */

/**
 * @param {{ targetId: string, label: string, travelTo: (id: string) => void }} props
 */
export function ChapterNavigation({ targetId, label, travelTo }) {
  if (!targetId || !label) return null;

  return (
    <button
      type="button"
      onClick={() => travelTo(targetId)}
      className="group mt-8 flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-white/28 transition hover:text-white/52"
    >
      <span className="block h-px w-6 bg-white/18 transition-all group-hover:w-10 group-hover:bg-white/36" />
      {label}
    </button>
  );
}
