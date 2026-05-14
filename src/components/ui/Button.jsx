/**
 * Button.jsx
 *
 * Cinematic CTA button — used primarily for the "Begin the journey" action.
 */

export function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/8 bg-white/6 px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-white/68 backdrop-blur transition hover:bg-white/10 hover:text-white/84"
    >
      {children}
      <span aria-hidden="true" className="text-white/48">
        ↓
      </span>
    </button>
  );
}
