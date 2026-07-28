import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1628",
          light: "#111D32",
          dark: "#060E1A",
          elevated: "#152238",
        },
        accent: {
          DEFAULT: "#5C6AC4",
          muted: "#4A58A8",
          light: "#7B8AD4",
          glow: "rgba(92, 106, 196, 0.14)",
          subtle: "rgba(92, 106, 196, 0.08)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-cormorant)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0, 0, 0, 0.18), 0 8px 28px rgba(0, 0, 0, 0.22)",
        "card-hover":
          "0 2px 4px rgba(0, 0, 0, 0.12), 0 16px 40px rgba(0, 0, 0, 0.28)",
        glow: "0 0 32px rgba(92, 106, 196, 0.18)",
      },
      transitionDuration: {
        DEFAULT: "250ms",
        250: "250ms",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(92,106,196,0.1), transparent)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
