import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: "#000000",
          cyan: "#00F2FF",
          /** Alias for legacy class names; same token as `cyan`. */
          blue: "#00F2FF",
          magenta: "#FF00E1",
          green: "#00FF41",
          orange: "#FF7A00",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
        display: [
          "var(--font-display)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "lab-grid":
          "linear-gradient(rgba(255, 0, 225, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 255, 0.07) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        "grid-drift": {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "48px 48px, -48px 48px" },
        },
        glitch: {
          "0%, 100%": {
            transform: "translate(0)",
            textShadow:
              "0 0 14px rgba(0, 242, 255, 0.5), -2px 0 rgba(255, 0, 225, 0.4)",
          },
          "20%": {
            transform: "translate(-1px, 1px)",
            textShadow:
              "2px 0 rgba(255, 0, 225, 0.4), -2px 0 rgba(0, 242, 255, 0.55)",
          },
          "40%": {
            transform: "translate(1px, -1px)",
            textShadow:
              "-2px 0 rgba(255, 0, 225, 0.45), 2px 0 rgba(0, 242, 255, 0.4)",
          },
          "60%": {
            transform: "translate(-1px, 0)",
            clipPath: "inset(0 0 0 0)",
          },
          "80%": {
            transform: "translate(1px, 1px)",
            clipPath: "inset(12% 0 78% 0)",
          },
        },
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.55" },
        },
        fall: {
          "0%": { transform: "translateY(-18%)" },
          "100%": { transform: "translateY(18%)" },
        },
      },
      animation: {
        "grid-drift": "grid-drift 28s linear infinite",
        glitch: "glitch 2.8s steps(2, end) infinite",
        flicker: "flicker 3.2s infinite",
        fall: "fall 18s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
