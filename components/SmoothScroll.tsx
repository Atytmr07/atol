"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Snappy, low-inertia config — keeps the buttery feel without the gloopy lag.
    const lenis = new Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.25,
      touchMultiplier: 1.6,
      smoothWheel: true,
      syncTouch: false
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Stop Lenis instantly when user starts a touch / fast input
    const stopOnEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") lenis.stop(), lenis.start();
    };
    window.addEventListener("keydown", stopOnEsc);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", stopOnEsc);
      lenis.destroy();
    };
  }, []);

  return null;
}
