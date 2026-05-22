"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  size?: number;
  className?: string;
  animated?: boolean;
  priority?: boolean;
};

/**
 * ATOL brand mark — official logo PNG (public/logo.png).
 * Pass `animated` to enable entrance + hover micro-animations.
 */
export default function BrandMark({
  size = 32,
  className = "",
  animated = false,
  priority = false
}: Props) {
  const reduce = useReducedMotion();

  const img = (
    <img
      src="/logo.png"
      alt="ATOL"
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      style={{ width: size, height: size, display: "block" }}
      className="object-contain select-none"
    />
  );

  if (!animated || reduce) {
    return <span className={`inline-block ${className}`}>{img}</span>;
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
      {img}
    </motion.span>
  );
}
