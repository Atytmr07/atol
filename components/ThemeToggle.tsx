"use client";

import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { useSound } from "@/lib/sound";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const { play } = useSound();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const isDark = theme === "dark";

  const onClick = () => {
    play("toggle");
    const el = btnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    } else {
      toggle();
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      data-cursor="link"
      aria-label={isDark ? "Aydınlık temaya geç" : "Karanlık temaya geç"}
      aria-pressed={isDark}
      className={`group relative grid place-items-center rounded-full border border-teal/15 bg-card/60 backdrop-blur-sm overflow-hidden hover:border-turq/50 transition-colors duration-300 ${
        compact ? "w-8 h-8" : "w-9 h-9"
      }`}
    >
      {/* Background ring that scales on hover (transform-only) */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scale: isDark ? 1 : 0, opacity: isDark ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className="absolute inset-0 rounded-full bg-turq/12"
      />

      {/* Sun ↔ Moon icon — fades + rotates */}
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="moon"
            initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-turq"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-teal"
          >
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  );
}
