"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Variant = "wave" | "geometric" | "dip" | "double" | "scribble";

type Props = {
  className?: string;
  variant?: Variant;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  /** Pin one (or both) end of the path. Useful for under-text variants. */
  align?: "full" | "start" | "end";
};

/**
 * Geometric/handwritten-feel SVG underline that draws in when in view.
 * Pure pathLength animation — composited and 60fps friendly.
 */
const PATHS: Record<Variant, string> = {
  // smooth wavy line
  wave: "M 4 12 Q 60 4 120 10 T 240 8 T 360 11 T 480 7 T 596 10",
  // angular zig-zag geometric
  geometric: "M 4 14 L 80 6 L 160 12 L 240 4 L 320 10 L 400 5 L 480 12 L 596 7",
  // single arc dip
  dip: "M 4 6 Q 300 22 596 6",
  // double line (rough scratch underline)
  double:
    "M 4 7 Q 200 12 596 6 M 8 13 Q 240 6 590 12",
  // hand-drawn scribble feel
  scribble:
    "M 6 10 Q 40 4 80 11 T 160 7 Q 220 14 280 6 T 400 11 Q 480 4 596 10"
};

export default function AnimatedUnderline({
  className = "",
  variant = "wave",
  delay = 0.15,
  duration = 1.1,
  strokeWidth = 3,
  align = "full"
}: Props) {
  const ref = useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px -60px 0px" });

  // align modulates path origin. We do this by mirroring path or starting from end
  // via stroke-dashoffset. Simpler: just animate pathLength which always sweeps
  // from path start. For "end" variant we flip via CSS scaleX(-1).
  const flipForEnd = align === "end" ? "scaleX(-1)" : undefined;

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 18"
      preserveAspectRatio="none"
      className={`pointer-events-none block ${className}`}
      style={{ overflow: "visible", transform: flipForEnd }}
      aria-hidden
    >
      <motion.path
        d={PATHS[variant]}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={
          inView
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: 0, opacity: 0 }
        }
        transition={{
          pathLength: { duration, delay, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.25, delay }
        }}
        style={{ willChange: "stroke-dashoffset" }}
      />
    </svg>
  );
}
