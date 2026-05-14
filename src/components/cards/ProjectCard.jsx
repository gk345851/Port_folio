/**
 * ProjectCard.jsx
 *
 * A single floating project card with screenshot thumbnail,
 * title, subtitle, and tech tag pills.
 * Tagged with [data-card] for GSAP float animation targeting.
 */

/**
 * @param {{
 *   title: string,
 *   subtitle: string,
 *   image: string,
 *   tags: string[],
 *   index: number
 * }} props
 */
export function ProjectCard({ title, subtitle, image, tags, index, link }) {
  const position =
    index === 0
      ? "left-0 top-0 lg:left-4"
      : "bottom-0 right-0 lg:right-4";

  return (
    <article
      data-card
      className={`absolute w-[min(72vw,310px)] overflow-hidden rounded-[30px] border border-white/7 bg-black/16 shadow-[0_16px_48px_rgba(8,12,24,0.28)] backdrop-blur-xl ${position}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.84]"
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="text-[15px] text-white/84">{title}</p>
          <p className="mt-2 text-sm leading-6 text-white/48">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/[0.035] px-3 py-1 text-[9px] uppercase tracking-[0.16em] text-white/32"
            >
              {tag}
            </span>
          ))}
        </div>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-cinematic text-white/36 transition hover:text-white/80"
          >
            View Project
            <svg
              className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 9L9 1M9 1H3M9 1V7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
}
