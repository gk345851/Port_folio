/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#06070b",
        mist: "#d8deea",
        ember: "#ffb378",
        aurora: "#92a8ff",
        pine: "#7dd38b",
        neon: "#94a7ff",
      },
      fontFamily: {
        display: ['"DM Serif Display"', "serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(11,16,35,0.55)",
        neon: "0 0 30px rgba(146,168,255,0.18), 0 0 80px rgba(146,168,255,0.12)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 32%), radial-gradient(circle at 80% 0%, rgba(255,179,120,0.08), transparent 28%), radial-gradient(circle at 50% 80%, rgba(146,168,255,0.08), transparent 26%)",
      },
      letterSpacing: {
        cinematic: "0.3em",
      },
    },
  },
  plugins: [],
};
