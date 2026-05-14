/**
 * motionConfig.js
 *
 * Centralized configuration values for all cinematic animations.
 * All GSAP timelines and hooks should pull from this file.
 * Never hardcode durations, eases, or offsets inside JSX.
 */

// ─── Lenis Configuration ────────────────────────────────────────────────────

export const LENIS_CONFIG = {
  duration: 1.65,
  lerp: 0.055,
  smoothWheel: true,
  wheelMultiplier: 0.82,
  touchMultiplier: 0.9,
};

// ─── Scroll Navigation ───────────────────────────────────────────────────────

export const TRAVEL_CONFIG = {
  duration: 2.4,
  ease: "power3.inOut",
};

// ─── Background Parallax ─────────────────────────────────────────────────────

export const BG_PARALLAX = {
  fromScale: 1.06,
  fromYPercent: -2.5,
  toYPercent: 3,
  scrub: true,
};

// ─── Content Reveal (stagger on enter viewport) ───────────────────────────────

export const CONTENT_REVEAL = {
  fromOpacity: 0,
  fromY: 36,
  duration: 1.4,
  stagger: 0.18,
  ease: "power3.out",
  scrollTriggerStart: "top 72%",
};

// ─── Floating Card Drift ──────────────────────────────────────────────────────

export const CARD_FLOAT = {
  /** y translation for even-indexed cards */
  yEven: -14,
  /** y translation for odd-indexed cards */
  yOdd: 14,
  xEven: 5,
  xOdd: -5,
  baseDuration: 7,
  ease: "sine.inOut",
};

// ─── Ambient Particle Drift ───────────────────────────────────────────────────

export const PARTICLE_DRIFT = {
  yEven: -24,
  yOdd: 20,
  xMod3: 10,
  xDefault: -8,
  opacityDelta: 0.04,
  baseDuration: 8,
  durationStep: 0.4,
  ease: "sine.inOut",
};

// ─── Mist Layers ─────────────────────────────────────────────────────────────

export const MIST_DRIFT = {
  xPercentEven: 4,
  xPercentOdd: -5,
  opacityEven: 0.26,
  opacityOdd: 0.18,
  baseDuration: 16,
  durationStep: 3,
  ease: "sine.inOut",
};

// ─── Bloom Layers ─────────────────────────────────────────────────────────────

export const BLOOM_PULSE = {
  opacityEven: 0.18,
  opacityOdd: 0.14,
  scaleEven: 1.05,
  scaleOdd: 0.96,
  baseDuration: 12,
  durationStep: 2,
  ease: "sine.inOut",
};

// ─── Star Twinkle ─────────────────────────────────────────────────────────────

export const STAR_TWINKLE = {
  baseOpacity: 0.06,
  opacityStep: 0.04,
  baseDuration: 4.5,
  ease: "sine.inOut",
};

// ─── Shimmer Layers ───────────────────────────────────────────────────────────

export const SHIMMER_DRIFT = {
  xPercentEven: 2,
  xPercentOdd: -2,
  opacityEven: 0.1,
  opacityOdd: 0.08,
  baseDuration: 9,
  durationStep: 2,
  ease: "sine.inOut",
};

// ─── Cloud Layers ─────────────────────────────────────────────────────────────

export const CLOUD_DRIFT = {
  xPercentEven: 6,
  xPercentOdd: -4,
  yPercentEven: -2,
  yPercentOdd: 2,
  baseDuration: 18,
  durationStep: 3,
  ease: "sine.inOut",
};

// ─── Section Active Detection ─────────────────────────────────────────────────

export const SECTION_ACTIVE = {
  start: "top center",
  end: "bottom center",
};

// ─── Future: Particle System Config (placeholder) ─────────────────────────────

export const AMBIENT_PARTICLES = {
  count: 12,
  baseLeft: 6,
  leftStep: 7.5,
  baseTop: 8,
  topMod: 74,
  baseSize: 3,
  sizeStep: 3,
  sizeMod: 4,
  baseOpacity: 0.08,
  opacityStep: 0.04,
};

export const AMBIENT_STARS = {
  count: 20,
  baseLeft: 3,
  leftMultiplier: 4.9,
  leftMod: 92,
  baseTop: 4,
  topMultiplier: 9.3,
  topMod: 54,
  baseSize: 1,
  baseOpacity: 0.12,
  opacityStep: 0.05,
};

// ─── Future: Fog / Ember / Holographic (reserved) ────────────────────────────

export const FOG_CONFIG = {
  // placeholder — implement when fog layer is ready
  enabled: false,
  layers: 3,
  speed: 0.3,
};

export const EMBER_CONFIG = {
  // placeholder — implement when ember system is ready
  enabled: false,
  count: 24,
  riseSpeed: 2.2,
};

export const CONSTELLATION_CONFIG = {
  // placeholder — implement when constellation system is ready
  enabled: false,
  nodeCount: 40,
  connectionDistance: 120,
};
