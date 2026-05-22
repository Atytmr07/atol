import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#ffffff",
        mist: "#F0F8FA",
        teal: {
          DEFAULT: "#1B5265",
          deep: "#0F3744",
          ink: "#0A2630"
        },
        turq: {
          DEFAULT: "#5AC3C8",
          bright: "#6FD9DE",
          soft: "#A8E1E4"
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
