"use client";

import { useEffect } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Drives a CSS variable (--tint-progress: 0..1) tied to overall page scroll.
 * body::before consumes it to layer a subtle turquoise wash that intensifies
 * as the visitor scrolls toward the bottom.
 *
 * Purely composited: only `opacity` of a fixed pseudo-element changes,
 * no layout / no scripted color recompute per frame on real DOM.
 */
export default function ScrollTint() {
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    document.documentElement.style.setProperty("--tint-progress", v.toFixed(3));
  });

  useEffect(() => {
    document.documentElement.style.setProperty("--tint-progress", "0");
    return () => {
      document.documentElement.style.removeProperty("--tint-progress");
    };
  }, []);

  return null;
}
