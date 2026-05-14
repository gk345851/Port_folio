/**
 * TopNavigation.jsx
 *
 * Fixed top header with logo/name link on the left,
 * and chapter navigation links on the right.
 * Uses travelTo() from useLenisScroll — no hard anchor jumps.
 */

import { navChapters } from "../../data/chapters";

export function TopNavigation({ travelTo }) {
  const onNavigate = (event, targetId) => {
    event.preventDefault();
    travelTo(targetId);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-10 lg:px-14">
      <a
        href="#beginning"
        onClick={(e) => onNavigate(e, "beginning")}
        className="group flex items-center gap-2.5 text-[10px] uppercase tracking-cinematic text-white/58 transition hover:text-white/80"
      >
        <div className="flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all group-hover:border-white/20 group-hover:bg-white/10">
          <div className="h-1.5 w-1.5 rotate-45 bg-white/40 transition-colors group-hover:bg-white/80" />
        </div>
        <span>Gaurav</span>
      </a>

      <div className="flex items-center gap-6">
        <nav className="hidden items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-white/34 md:flex">
          {navChapters.map(({ id, eyebrow }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => onNavigate(e, id)}
              className="transition hover:text-white/68"
            >
              {eyebrow}
            </a>
          ))}
        </nav>

        <div className="hidden h-3 w-px bg-white/10 md:block" />

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/gk345851"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] uppercase tracking-cinematic text-white/34 transition hover:text-white/68"
          >
            GH
          </a>
          <a
            href="https://linkedin.com/in/gauravk345"
            target="_blank"
            rel="noreferrer"
            className="text-[10px] uppercase tracking-cinematic text-white/34 transition hover:text-white/68"
          >
            LI
          </a>
        </div>
      </div>
    </header>
  );
}
