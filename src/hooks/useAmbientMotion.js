/**
 * useAmbientMotion.js
 *
 * A hook for driving scene-level ambient animations:
 * dust particles, mist, bloom, stars, shimmer, clouds.
 *
 * This hook accepts a ref to the section element and runs
 * the full animateScene() bundle inside a GSAP context for
 * safe cleanup on unmount.
 */

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animateScene } from "../animations/gsapTimelines";

gsap.registerPlugin(ScrollTrigger);

/**
 * Runs all ambient animations for a section element.
 *
 * @param {React.RefObject<HTMLElement>} sectionRef  - ref to the <section> element
 * @param {(id: string) => void}         onActivate  - callback when section enters viewport center
 * @param {any[]}                        deps        - optional extra deps (default empty)
 */
export function useAmbientMotion(sectionRef, onActivate, deps = []) {
  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      animateScene(el, onActivate);
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
