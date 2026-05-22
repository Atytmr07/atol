"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type CursorState = "default" | "view" | "link" | "drag";

export default function CustomCursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const ringSpringX = useSpring(ringX, { stiffness: 220, damping: 26, mass: 0.55 });
  const ringSpringY = useSpring(ringY, { stiffness: 220, damping: 26, mass: 0.55 });
  const dotSpringX = useSpring(dotX, { stiffness: 600, damping: 35, mass: 0.4 });
  const dotSpringY = useSpring(dotY, { stiffness: 600, damping: 35, mass: 0.4 });

  const [state, setState] = useState<CursorState>("default");
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("VIEW");
  const lastTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const fine =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("cursor-active");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const findCursorTarget = (el: HTMLElement | null): HTMLElement | null => {
      while (el && el !== document.body) {
        if (el.dataset?.cursor) return el;
        el = el.parentElement;
      }
      return null;
    };

    const onOver = (e: MouseEvent) => {
      const target = findCursorTarget(e.target as HTMLElement | null);
      if (target) {
        lastTarget.current = target;
        const type = (target.dataset.cursor || "view") as CursorState;
        setState(type);
        setLabel(target.dataset.cursorLabel || (type === "view" ? "VIEW" : ""));
      } else if (lastTarget.current) {
        lastTarget.current = null;
        setState("default");
      }
    };

    const onDown = () => setState((s) => (s === "default" ? "drag" : s));
    const onUp = () => {
      if (lastTarget.current) {
        const type = (lastTarget.current.dataset.cursor || "view") as CursorState;
        setState(type);
      } else {
        setState("default");
      }
    };

    const onLeave = () => {
      dotX.set(-100);
      dotY.set(-100);
      ringX.set(-100);
      ringY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      document.documentElement.classList.remove("cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [dotX, dotY, ringX, ringY]);

  if (!enabled) return null;

  const expanded = state === "view" || state === "link";
  const ringSize = expanded ? 76 : state === "drag" ? 18 : 28;
  const ringColor = expanded ? "rgb(var(--c-turq))" : "rgb(var(--c-teal) / 0.45)";
  const ringBg = state === "view" ? "rgb(var(--c-turq) / 0.95)" : "transparent";
  const dotOpacity = state === "view" ? 0 : 1;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[100] top-0 left-0 rounded-full mix-blend-normal"
        style={{
          x: ringSpringX,
          y: ringSpringY,
          translateX: "-50%",
          translateY: "-50%",
          width: ringSize,
          height: ringSize,
          background: ringBg,
          border: `1.5px solid ${ringColor}`,
          willChange: "transform"
        }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
      >
        <AnimatePresence>
          {state === "view" && label ? (
            <motion.span
              key="lbl"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 grid place-items-center text-[10px] font-semibold tracking-[0.18em] text-white"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[101] top-0 left-0 rounded-full"
        style={{
          x: dotSpringX,
          y: dotSpringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 6,
          height: 6,
          background: "rgb(var(--c-teal))",
          opacity: dotOpacity,
          willChange: "transform, opacity"
        }}
      />
    </>
  );
}
