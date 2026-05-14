/**
 * useLenisScroll.js
 *
 * Initializes Lenis smooth scrolling, wires it into the GSAP ticker
 * for ScrollTrigger compatibility, and exposes a travelTo() function
 * for smooth, non-jumping programmatic navigation.
 */

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { LENIS_CONFIG, TRAVEL_CONFIG } from "../animations/motionConfig";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/**
 * @returns {{ lenisRef: React.MutableRefObject<Lenis|null>, travelTo: (id: string) => void }}
 */
export function useLenisScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis(LENIS_CONFIG);
    lenisRef.current = lenis;

    // Keep ScrollTrigger in sync with Lenis scroll position
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis via GSAP's ticker so they share the same frame loop
    const onRaf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /**
   * Smoothly scrolls to a section by its ID using a GSAP tween
   * proxied through Lenis so easing feels cinematic.
   * @param {string} targetId - the DOM ID of the section to navigate to
   */
  const travelTo = (targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    // Use native Lenis scrollTo.
    // The ease function is equivalent to GSAP's power3.inOut
    lenisRef.current?.scrollTo(target, {
      duration: TRAVEL_CONFIG.duration,
      easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    });
  };

  return { lenisRef, travelTo };
}
