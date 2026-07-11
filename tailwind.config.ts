import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        companion: {
          bg: "#0a0e1a",
          surface: "#111827",
          elevated: "#1a2236",
          primary: "#3b82f6",
          muted: "#94a3b8",
        },
        ai: {
          bg: "rgba(255,255,255,0.72)",
          "bg-dark": "rgba(28,28,30,0.82)",
          border: "rgba(0,0,0,0.08)",
          "border-dark": "rgba(255,255,255,0.1)",
          accent: "#c45d3e",
          muted: "#6b6560",
        },
      },
      boxShadow: {
        ai: "0 24px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.04)",
        "ai-dark": "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
      },
      animation: {
        "pulse-soft": "pulse-soft 1.4s ease-in-out infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
