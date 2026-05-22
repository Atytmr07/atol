"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  text: string;
  className?: string;
  letterClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  ariaLabel?: string;
};

const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({
    transition: { staggerChildren: stagger, delayChildren: 0 }
  })
};

const letter: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 6 },
  show: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 22, mass: 0.7 }
  }
};

export default function SplitText({
  text,
  className = "",
  letterClassName = "",
  delay = 0,
  stagger = 0.06,
  as = "span",
  ariaLabel
}: Props) {
  const Tag = motion[as] as any;
  const words = text.split(" ");

  return (
    <Tag
      aria-label={ariaLabel ?? text}
      className={className}
      variants={container}
      custom={stagger}
      initial="hidden"
      animate="show"
      transition={{ delay }}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split("").map((ch, ci) => (
            <span key={ci} className="inline-block overflow-hidden align-bottom">
              <motion.span
                variants={letter}
                className={`inline-block ${letterClassName}`}
                style={{ willChange: "transform, opacity" }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
          {wi < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
