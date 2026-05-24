"use client";

import { forwardRef, useRef, useEffect, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useSound } from "@/lib/sound";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "button" | "a";
  href?: string;
  onClick?: () => void;
  strength?: number;
  cursor?: string;
  cursorLabel?: string;
};

const MagneticButton = forwardRef<HTMLDivElement, Props>(function MagneticButton(
  { children, className = "", as = "button", href, onClick, strength = 0.35, cursor = "link", cursorLabel },
  _forwardedRef
) {
  const { play } = useSound();
  const ref = useRef<HTMLDivElement | null>(null);

  const handleClick = () => {
    play("click");
    onClick?.();
  };
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const innerX = useMotionValue(0);
  const innerY = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });
  const six = useSpring(innerX, { stiffness: 260, damping: 20, mass: 0.5 });
  const siy = useSpring(innerY, { stiffness: 260, damping: 20, mass: 0.5 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      x.set(relX * strength);
      y.set(relY * strength);
      innerX.set(relX * strength * 0.5);
      innerY.set(relY * strength * 0.5);
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
      innerX.set(0);
      innerY.set(0);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y, innerX, innerY, strength]);

  const content = (
    <motion.span
      style={{ x: six, y: siy, willChange: "transform" }}
      className="inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  return (
    <motion.div
      ref={ref}
      data-cursor={cursor}
      data-cursor-label={cursorLabel}
      style={{ x: sx, y: sy, willChange: "transform" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`inline-block ${className}`}
    >
      {as === "a" ? (
        <a href={href} onClick={handleClick} className="inline-flex items-center">
          {content}
        </a>
      ) : (
        <button type="button" onClick={handleClick} className="inline-flex items-center">
          {content}
        </button>
      )}
    </motion.div>
  );
});

export default MagneticButton;
