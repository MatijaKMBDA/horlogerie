import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080808",
        surface: "#111111",
        elevated: "#1C1C1C",
        gold: "#C9A96E",
        "gold-light": "#E8D5A3",
        "gold-dark": "#9B7A45",
        ink: "#F0EBE1",
        muted: "#7A7060",
        border: "#2A2520",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.25em",
        wide: "0.12em",
      },
    },
  },
  plugins: [],
} satisfies Config;
