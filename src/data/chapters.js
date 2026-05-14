/**
 * chapters.js
 *
 * Single source of truth for all cinematic chapters in the portfolio.
 * Each chapter maps to one full-screen section component.
 *
 * Fields:
 *   id          - unique identifier, also used as the DOM section ID
 *   label       - short chapter number label (e.g. "Chapter I")
 *   eyebrow     - small uppercase label shown above the title
 *   title       - main multi-line heading (use \n for line breaks)
 *   description - body paragraph text
 *   image       - background image imported via Vite's new URL() pattern
 *   accent      - Tailwind gradient classes for the accent overlay
 *   align       - content alignment: "left" | "right" | "center"
 *   meta        - array of pill/tag strings
 *   atmosphere  - flags for which ambient layers to render
 *   cta         - optional CTA button { label, target }
 *   contact     - optional contact links for the final chapter
 */

export const chapters = [
  {
    id: "beginning",
    label: "Chapter I",
    eyebrow: "The Beginning",
    title: "Every journey\nbegins\nwith a question.",
    description:
      "I'm Gaurav, a developer who turns curiosity into systems and ideas into real-world experiences.",
    image: new URL("../../screen_images/1.png", import.meta.url).href,
    accent: "from-amber-100/14 via-transparent to-sky-200/10",
    align: "left",
    cta: { label: "Begin the journey", target: "builder" },
    meta: ["Curiosity", "First Principles", "Intentional Systems"],
    atmosphere: {
      dust: true,
      mist: true,
      bloom: true,
      shimmer: true,
      clouds: true,
    },
  },
  {
    id: "builder",
    label: "Chapter II",
    eyebrow: "The Builder",
    title: "Learning\nthrough\nmaking.",
    description:
      "From building SmartSpend's full-stack architecture to shipping vulnerability platforms during my HackersEra internship, the early years were shaped by turning rough ideas into dependable interfaces and a stronger engineering instinct.",
    image: new URL("../../screen_images/2.png", import.meta.url).href,
    accent: "from-emerald-100/10 via-lime-100/5 to-transparent",
    align: "left",
    meta: ["SmartSpend", "Internship", "Foundational Growth"],
    atmosphere: {
      dust: true,
      mist: true,
      bloom: true,
      clouds: true,
    },
  },
  {
    id: "systems",
    label: "Chapter III",
    eyebrow: "Real-Time Systems",
    title: "Living systems.\nShared presence.\nSynchronized motion.",
    description:
      "SYNCED explored real-time communication through WebRTC, Electron, and Socket.IO, shaping a more architectural mindset around state, latency, and shared presence.",
    image: new URL("../../screen_images/4.png", import.meta.url).href,
    accent: "from-indigo-300/12 via-violet-300/6 to-cyan-200/6",
    align: "right",
    meta: ["SYNCED", "Signal Paths", "Realtime Thinking"],
    atmosphere: {
      dust: true,
      mist: true,
      bloom: true,
      stars: true,
      shimmer: true,
    },
  },
  {
    id: "intelligence",
    label: "Chapter IV",
    eyebrow: "AI & Intelligence",
    title: "Intelligence\ninside\nthe interface.",
    description:
      "CueScreen focused on multimodal workflows, Gemini streaming, and report generation, connecting AI orchestration with experiences that feel fluid, useful, and quietly powerful.",
    image: new URL("../../screen_images/3.png", import.meta.url).href,
    accent: "from-fuchsia-200/10 via-indigo-300/6 to-slate-950/5",
    align: "left",
    meta: ["CueScreen", "Multimodal AI", "Orchestration"],
    atmosphere: {
      dust: true,
      mist: true,
      bloom: true,
      stars: true,
    },
  },
  {
    id: "horizon",
    label: "Chapter V",
    eyebrow: "The Horizon",
    title: "The journey\ncontinues.",
    description:
      "Building systems, experiences, and intelligent products for the future.",
    image: new URL("../../screen_images/5.png", import.meta.url).href,
    accent: "from-orange-100/14 via-amber-50/5 to-rose-100/8",
    align: "center",
    meta: ["Systems", "Experiences", "What Comes Next"],
    contact: [
      {
        label: "Email",
        href: "mailto:gk345851@gmail.com",
        value: "gk345851@gmail.com",
      },
      {
        label: "GitHub",
        href: "https://github.com/gk345851",
        value: "github.com/gk345851",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/gauravk345",
        value: "linkedin.com/in/gauravk345",
      },
    ],
    atmosphere: {
      dust: true,
      mist: true,
      bloom: true,
      shimmer: true,
      clouds: true,
    },
  },
];

/**
 * Navigation items (excludes the first/hero chapter from the top nav).
 */
export const navChapters = chapters.slice(1).map((c) => ({
  id: c.id,
  eyebrow: c.eyebrow,
}));

/**
 * Progress rail items (all chapters, for the left sidebar).
 */
export const railItems = chapters.map((c, i) => ({
  id: c.id,
  label: c.eyebrow,
  index: String(i + 1).padStart(2, "0"),
}));
