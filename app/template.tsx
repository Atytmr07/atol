"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * Page-transition wrapper: a turquoise sweep that exits up + a soft content
 * crossfade. App Router replays template.tsx on every navigation, so this fires
 * naturally between routes (e.g. landing ↔ 404).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <motion.div
        key={`sweep-${pathname}`}
        aria-hidden
        initial={{ y: "0%" }}
        animate={{ y: "-101%" }}
        transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1], delay: 0.05 }}
        style={{ willChange: "transform" }}
        className="fixed inset-0 z-[150] bg-turq pointer-events-none"
      />
      <motion.div
        key={`content-${pathname}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
      >
        {children}
      </motion.div>
    </>
  );
}
