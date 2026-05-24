"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  size?: number;
  className?: string;
  animated?: boolean;
  priority?: boolean;
};

/**
 * ATOL brand mark — uses logo.png (white bg) in light mode, logo-dark.png
 * (transparent) in dark mode. The dark variant is hidden in light via Tailwind
 * dark: variants so we ship one image per theme without JS-driven swaps.
 */
export default function BrandMark({
  size = 32,
  className = "",
  animated = false,
  priority = false
}: Props) {
  const reduce = useReducedMotion();

  const imgs = (
    <span
      style={{ width: size, height: size }}
      className="relative inline-block"
    >
      <img
        src="/logo.png"
        alt="ATOL"
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        style={{ width: size, height: size }}
        className="absolute inset-0 block object-contain select-none dark:hidden"
      />
      <img
        src="/logo-dark.png"
        alt=""
        aria-hidden
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        style={{ width: size, height: size }}
        className="absolute inset-0 hidden object-contain select-none dark:block"
      />
    </span>
  );

  if (!animated || reduce) {
    return <span className={`inline-block ${className}`}>{imgs}</span>;
  }

  return (
    <motion.span
      className={`inline-block ${className}`}
      style={{ willChange: "transform" }}
      initial={{ rotate: -6, scale: 0.85, opacity: 0 }}
      animate={{ rotate: 0, scale: 1, opacity: 1 }}
      whileHover={{ rotate: 4, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
    >
      {imgs}
    </motion.span>
  );
}
