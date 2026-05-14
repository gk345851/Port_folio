/**
 * useParallax.js
 *
 * A reusable hook for attaching GSAP ScrollTrigger parallax effects
 * to arbitrary DOM elements.
 *
 * PLACEHOLDER — Wire up to specific motion layers in future.
 *
 * Usage (future):
 *   const { ref } = useParallax({ yPercent: 20, scrub: true });
 *   <div ref={ref} />
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * @param {object} options
 * @param {number} [options.yPercent=20]    - max y translation in percent
 * @param {number} [options.xPercent=0]     - max x translation in percent
 * @param {boolean|number} [options.scrub=true] - ScrollTrigger scrub value
 * @param {string} [options.start="top bottom"] - ScrollTrigger start
 * @param {string} [options.end="bottom top"]   - ScrollTrigger end
 * @returns {{ ref: React.RefObject<HTMLElement> }}
 */
export function useParallax({
  yPercent = 20,
  xPercent = 0,
  scrub = true,
  start = "top bottom",
  end = "bottom top",
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -yPercent, xPercent: -xPercent },
        {
          yPercent,
          xPercent,
          ease: "none",
          scrollTrigger: { trigger: el, start, end, scrub },
        },
      );
    });

    return () => ctx.revert();
  }, [yPercent, xPercent, scrub, start, end]);

  return { ref };
}
