/**
 * Pill.jsx
 *
 * A small, uppercase meta tag used to label chapter themes and topics.
 */

export function Pill({ children }) {
  return (
    <span className="rounded-full border border-white/6 bg-black/8 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] text-white/34 backdrop-blur-sm">
      {children}
    </span>
  );
}
