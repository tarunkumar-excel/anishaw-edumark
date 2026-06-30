import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        dm: ["'DM Sans'", "sans-serif"],
        bebas: ["'Bebas Neue'", "cursive"],
      },
      colors: {
        navy: "#0a1628",
        deep: "#0d1f3c",
        brand: "#1a4fd6",
        cyan: "#00d4ff",
        gold: "#f5c842",
        card: "#0f2044",
        muted: "#8a9bb8",
        light: "#e8eef8",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
        "fade-up-delay-1": "fadeUp 0.7s 0.15s ease both",
        "fade-up-delay-2": "fadeUp 0.7s 0.30s ease both",
        "fade-up-delay-3": "fadeUp 0.7s 0.45s ease both",
        "fade-up-delay-4": "fadeUp 0.7s 0.60s ease both",
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s 2s ease-in-out infinite",
        "float-delay2": "float 6s 4s ease-in-out infinite",
        pulse2: "pulse2 3s ease-in-out infinite",
        "bounce-slow": "bounceSlow 2.5s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulse2: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        bounceSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
    },
  },
  plugins: [],
};
export default config;
