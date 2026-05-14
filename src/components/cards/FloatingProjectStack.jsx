/**
 * FloatingProjectStack.jsx
 *
 * Renders a relative-positioned container with two overlapping ProjectCards
 * staggered for the floating stack visual.
 */

import { ProjectCard } from "./ProjectCard";

/**
 * @param {{
 *   cards: import('../../data/projects').Project[],
 *   align: "left" | "right" | "center"
 * }} props
 */
export function FloatingProjectStack({ cards, align }) {
  if (!cards || cards.length === 0) return null;

  return (
    <div
      className={`relative min-h-[440px] w-full self-center ${
        align === "right" ? "lg:order-1" : ""
      }`}
    >
      {cards.map((card, index) => (
        <ProjectCard
          key={card.title}
          title={card.title}
          subtitle={card.subtitle}
          image={card.image}
          tags={card.tags}
          index={index}
          link={card.link}
        />
      ))}
    </div>
  );
}
