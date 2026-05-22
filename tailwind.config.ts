import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        mist: "rgb(var(--c-mist) / <alpha-value>)",
        card: "rgb(var(--c-card) / <alpha-value>)",
        teal: {
          DEFAULT: "rgb(var(--c-teal) / <alpha-value>)",
          deep: "rgb(var(--c-teal-deep) / <alpha-value>)",
          ink: "rgb(var(--c-teal-ink) / <alpha-value>)"
        },
        turq: {
          DEFAULT: "rgb(var(--c-turq) / <alpha-value>)",
          bright: "rgb(var(--c-turq-bright) / <alpha-value>)",
          soft: "rgb(var(--c-turq-soft) / <alpha-value>)"
        }
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "Space Grotesk", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        tightest: "-0.06em",
        crush: "-0.08em"
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
        snap: "cubic-bezier(0.65, 0, 0.35, 1)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" }
        },
        floatY: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-10px,0)" }
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" }
        },
        shimmer: {
          "0%": { transform: "translate3d(-100%,0,0)" },
          "100%": { transform: "translate3d(100%,0,0)" }
        }
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        floatY: "floatY 6s ease-in-out infinite",
        scrollLine: "scrollLine 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        shimmer: "shimmer 2.4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
