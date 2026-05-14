/**
 * CinematicHeading.jsx
 *
 * The primary chapter title. Uses a reduced clamp so the environment
 * artwork remains the dominant visual element.
 *
 * Typography target: clamp(3.5rem, 5vw, 5.8rem)
 */

/**
 * @param {{ children: React.ReactNode, className?: string }} props
 */
export function CinematicHeading({ children, className = "" }) {
  return (
    <h1
      className={`mt-8 max-w-[11ch] whitespace-pre-line font-display leading-[0.98] text-white/90 ${className}`}
      style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)" }}
    >
      {children}
    </h1>
  );
}
