import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        surface: "#111827",
        accent: "#22d3ee",
        accentMuted: "#0891b2",
        success: "#34d399",
        warning: "#fbbf24",
        danger: "#f87171"
      },
      boxShadow: {
        glow: "0 0 25px rgba(34, 211, 238, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
