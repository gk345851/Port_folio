/**
 * gsapTimelines.js
 *
 * Reusable GSAP animation factory functions.
 * These are NOT tied to React or JSX — they operate purely on DOM nodes.
 * Import these into hooks or components that have refs to those nodes.
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BG_PARALLAX,
  BLOOM_PULSE,
  CARD_FLOAT,
  CLOUD_DRIFT,
  CONTENT_REVEAL,
  MIST_DRIFT,
  PARTICLE_DRIFT,
  SECTION_ACTIVE,
  SHIMMER_DRIFT,
  STAR_TWINKLE,
} from "./motionConfig";

// ─── Background Parallax ──────────────────────────────────────────────────────

/**
 * Applies a subtle parallax scale+shift to the scene background image.
 * @param {HTMLElement} bgEl   - the [data-bg] img element
 * @param {HTMLElement} trigger - the parent section element
 */
export function animateBackground(bgEl, trigger) {
  gsap.fromTo(
    bgEl,
    { scale: BG_PARALLAX.fromScale, yPercent: BG_PARALLAX.fromYPercent },
    {
      scale: 1,
      yPercent: BG_PARALLAX.toYPercent,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: BG_PARALLAX.scrub,
      },
    },
  );
}

// ─── Content Stagger Reveal ───────────────────────────────────────────────────

/**
 * Fades and lifts direct children of a content wrapper on scroll enter.
 * @param {HTMLElement} contentEl - the [data-content] wrapper
 * @param {HTMLElement} trigger   - the parent section element
 */
export function animateContentReveal(contentEl, trigger) {
  gsap.fromTo(
    contentEl.children,
    { opacity: 0, y: CONTENT_REVEAL.fromY },
    {
      opacity: 1,
      y: 0,
      duration: CONTENT_REVEAL.duration,
      stagger: CONTENT_REVEAL.stagger,
      ease: CONTENT_REVEAL.ease,
      scrollTrigger: {
        trigger,
        start: CONTENT_REVEAL.scrollTriggerStart,
      },
    },
  );
}

// ─── Floating Card Drift ──────────────────────────────────────────────────────

/**
 * Applies infinite gentle floating to each project card.
 * @param {NodeList | HTMLElement[]} cards
 */
export function animateFloatingCards(cards) {
  cards.forEach((card, index) => {
    gsap.to(card, {
      y: index % 2 === 0 ? CARD_FLOAT.yEven : CARD_FLOAT.yOdd,
      x: index % 2 === 0 ? CARD_FLOAT.xEven : CARD_FLOAT.xOdd,
      duration: CARD_FLOAT.baseDuration + index,
      repeat: -1,
      yoyo: true,
      ease: CARD_FLOAT.ease,
    });
  });
}

// ─── Dust Particle Drift ──────────────────────────────────────────────────────

/**
 * Animates ambient dust particles with subtle positional drift.
 * @param {NodeList | HTMLElement[]} particles
 */
export function animateParticles(particles) {
  particles.forEach((particle, index) => {
    gsap.to(particle, {
      y: index % 2 === 0 ? PARTICLE_DRIFT.yEven : PARTICLE_DRIFT.yOdd,
      x: index % 3 === 0 ? PARTICLE_DRIFT.xMod3 : PARTICLE_DRIFT.xDefault,
      opacity: `+=${PARTICLE_DRIFT.opacityDelta}`,
      duration: PARTICLE_DRIFT.baseDuration + index * PARTICLE_DRIFT.durationStep,
      repeat: -1,
      yoyo: true,
      ease: PARTICLE_DRIFT.ease,
    });
  });
}

// ─── Mist Layers ─────────────────────────────────────────────────────────────

/**
 * Gently pans mist blur layers back and forth.
 * @param {NodeList | HTMLElement[]} layers
 */
export function animateMist(layers) {
  layers.forEach((layer, index) => {
    gsap.to(layer, {
      xPercent: index === 0 ? MIST_DRIFT.xPercentEven : MIST_DRIFT.xPercentOdd,
      opacity: index === 0 ? MIST_DRIFT.opacityEven : MIST_DRIFT.opacityOdd,
      duration: MIST_DRIFT.baseDuration + index * MIST_DRIFT.durationStep,
      repeat: -1,
      yoyo: true,
      ease: MIST_DRIFT.ease,
    });
  });
}

// ─── Bloom Pulse ─────────────────────────────────────────────────────────────

/**
 * Breathes bloom glow layers in and out.
 * @param {NodeList | HTMLElement[]} layers
 */
export function animateBloom(layers) {
  layers.forEach((layer, index) => {
    gsap.to(layer, {
      opacity: index === 0 ? BLOOM_PULSE.opacityEven : BLOOM_PULSE.opacityOdd,
      scale: index === 0 ? BLOOM_PULSE.scaleEven : BLOOM_PULSE.scaleOdd,
      duration: BLOOM_PULSE.baseDuration + index * BLOOM_PULSE.durationStep,
      repeat: -1,
      yoyo: true,
      ease: BLOOM_PULSE.ease,
    });
  });
}

// ─── Star Twinkle ─────────────────────────────────────────────────────────────

/**
 * Makes stars twinkle at staggered intervals.
 * @param {NodeList | HTMLElement[]} stars
 */
export function animateStars(stars) {
  stars.forEach((star, index) => {
    gsap.to(star, {
      opacity: STAR_TWINKLE.baseOpacity + (index % 5) * STAR_TWINKLE.opacityStep,
      duration: STAR_TWINKLE.baseDuration + (index % 4),
      repeat: -1,
      yoyo: true,
      ease: STAR_TWINKLE.ease,
    });
  });
}

// ─── Shimmer Layers ───────────────────────────────────────────────────────────

/**
 * Subtly shifts shimmer highlight layers.
 * @param {NodeList | HTMLElement[]} layers
 */
export function animateShimmer(layers) {
  layers.forEach((layer, index) => {
    gsap.to(layer, {
      xPercent: index === 0 ? SHIMMER_DRIFT.xPercentEven : SHIMMER_DRIFT.xPercentOdd,
      opacity: index === 0 ? SHIMMER_DRIFT.opacityEven : SHIMMER_DRIFT.opacityOdd,
      duration: SHIMMER_DRIFT.baseDuration + index * SHIMMER_DRIFT.durationStep,
      repeat: -1,
      yoyo: true,
      ease: SHIMMER_DRIFT.ease,
    });
  });
}

// ─── Cloud Layers ─────────────────────────────────────────────────────────────

/**
 * Drifts cloud blur elements slowly across the scene.
 * @param {NodeList | HTMLElement[]} layers
 */
export function animateClouds(layers) {
  layers.forEach((layer, index) => {
    gsap.to(layer, {
      xPercent: index === 0 ? CLOUD_DRIFT.xPercentEven : CLOUD_DRIFT.xPercentOdd,
      yPercent: index === 0 ? CLOUD_DRIFT.yPercentEven : CLOUD_DRIFT.yPercentOdd,
      duration: CLOUD_DRIFT.baseDuration + index * CLOUD_DRIFT.durationStep,
      repeat: -1,
      yoyo: true,
      ease: CLOUD_DRIFT.ease,
    });
  });
}

// ─── Section Active Tracking ──────────────────────────────────────────────────

/**
 * Creates a ScrollTrigger that calls onActivate(id) when a section enters
 * the center region of the viewport.
 * @param {HTMLElement} sectionEl
 * @param {string} id
 * @param {(id: string) => void} onActivate
 */
export function trackSectionActive(sectionEl, id, onActivate) {
  ScrollTrigger.create({
    trigger: sectionEl,
    start: SECTION_ACTIVE.start,
    end: SECTION_ACTIVE.end,
    onToggle: ({ isActive }) => {
      if (isActive) onActivate(id);
    },
  });
}

// ─── Full Scene Animation Bundle ──────────────────────────────────────────────

/**
 * Runs all standard animations for a single scene.
 * This is the primary entry point called by useSceneAnimations.
 *
 * @param {HTMLElement} sectionEl
 * @param {(id: string) => void} onActivate
 */
export function animateScene(sectionEl, onActivate) {
  const bg      = sectionEl.querySelector("[data-bg]");
  const content = sectionEl.querySelector("[data-content]");
  const cards   = sectionEl.querySelectorAll("[data-card]");
  const dust    = sectionEl.querySelectorAll("[data-particle]");
  const mist    = sectionEl.querySelectorAll("[data-mist]");
  const bloom   = sectionEl.querySelectorAll("[data-bloom]");
  const stars   = sectionEl.querySelectorAll("[data-star]");
  const shimmer = sectionEl.querySelectorAll("[data-shimmer]");
  const clouds  = sectionEl.querySelectorAll("[data-cloud]");

  if (bg)            animateBackground(bg, sectionEl);
  if (content)       animateContentReveal(content, sectionEl);
  if (cards.length)  animateFloatingCards(cards);
  if (dust.length)   animateParticles(dust);
  if (mist.length)   animateMist(mist);
  if (bloom.length)  animateBloom(bloom);
  if (stars.length)  animateStars(stars);
  if (shimmer.length) animateShimmer(shimmer);
  if (clouds.length) animateClouds(clouds);

  trackSectionActive(sectionEl, sectionEl.id, onActivate);
}
