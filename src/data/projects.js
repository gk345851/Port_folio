/**
 * projects.js
 *
 * Standalone project card data.
 * Linked to chapters via chapterId, so each section can query its own cards.
 */

export const projects = [
  {
    chapterId: "builder",
    title: "SmartSpend",
    subtitle: "Expense clarity with practical UX",
    image: new URL(
      "../../project_ss/ExpenseTracker/et_dashboard_1778742090726.png",
      import.meta.url,
    ).href,
    tags: ["React", "Tracking", "Dashboard"],
    link: "https://expense-tracker-beta-brown-64.vercel.app/",
  },
  {
    chapterId: "builder",
    title: "HackersEra Internship",
    subtitle: "Modular frontend & OWASP vulnerability platforms",
    image: new URL(
      "../../project_ss/ExpenseTracker/et_feature1_1778742109080.png",
      import.meta.url,
    ).href,
    tags: ["React", "Optimization", "Documentation"],
  },
  {
    chapterId: "systems",
    title: "SYNCED",
    subtitle: "Desktop real-time collaboration",
    image: new URL(
      "../../project_ss/Synced/Screenshot 2026-05-14 162721.png",
      import.meta.url,
    ).href,
    tags: ["WebRTC", "Electron", "Socket.IO"],
    link: "https://github.com/gk345851/SYN_CED",
  },
  {
    chapterId: "systems",
    title: "Presence Layer",
    subtitle: "Calls, rooms, signaling, continuity",
    image: new URL(
      "../../project_ss/Synced/Screenshot 2026-05-14 162356.png",
      import.meta.url,
    ).href,
    tags: ["State Sync", "Media", "Realtime UX"],
  },
  {
    chapterId: "intelligence",
    title: "CueScreen",
    subtitle: "Streaming AI guidance with structure",
    image: new URL(
      "../../project_ss/CueMath/Screenshot_14-5-2026_142349_localhost.jpeg",
      import.meta.url,
    ).href,
    tags: ["Gemini", "Multimodal", "Reports"],
    link: "https://cue-screen.vercel.app/",
  },
  {
    chapterId: "intelligence",
    title: "Orchestration",
    subtitle: "Prompts, context, and generated outputs",
    image: new URL(
      "../../project_ss/CueMath/cs_welcome_1778742265528.png",
      import.meta.url,
    ).href,
    tags: ["Streaming", "Workflows", "Assistive UX"],
  },
];

/**
 * Helper: returns all project cards belonging to a specific chapter.
 * @param {string} chapterId
 * @returns {import('./projects').Project[]}
 */
export function getProjectsByChapter(chapterId) {
  return projects.filter((p) => p.chapterId === chapterId);
}
