"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { useI18n } from "@/lib/i18n";

const letters = ["A", "T", "O", "L"];

export default function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;
    let rafQueued = 0;
    let pendingX = 50;
    let pendingY = 50;
    const apply = () => {
      rafQueued = 0;
      el.style.setProperty("--mx", `${pendingX}%`);
      el.style.setProperty("--my", `${pendingY}%`);
    };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      pendingX = ((e.clientX - r.left) / r.width) * 100;
      pendingY = ((e.clientY - r.top) / r.height) * 100;
      if (!rafQueued) rafQueued = requestAnimationFrame(apply);
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      el.removeEventListener("mousemove", onMove);
      if (rafQueued) cancelAnimationFrame(rafQueued);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-canvas"
    >
      <div ref={spotlightRef} className="absolute inset-0 bg-grid spotlight noise" />

      {/* Decorative orbiting rings (transform-only animation) */}
      <DecorRings />

      {/* Vertical labels — left/right */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[10px] tracking-[0.42em] font-medium text-teal/55 uppercase select-none"
      >
        {t.hero.ribbonLeft}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[10px] tracking-[0.42em] font-medium text-teal/55 uppercase select-none"
      >
        {t.hero.ribbonRight}
      </motion.div>

      {/* Center stage */}
      <motion.div
        style={{ y, opacity, scale, willChange: "transform, opacity" }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/15 bg-card/60 backdrop-blur-sm px-3 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-teal/80"
        >
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inset-0 rounded-full bg-turq animate-ping opacity-70" />
            <span className="relative w-1.5 h-1.5 rounded-full bg-turq" />
          </span>
          {t.hero.eyebrow}
        </motion.span>

        <h1
          aria-label="ATOL"
          className="font-display font-extrabold text-turq leading-[0.82] tracking-crush select-none flex items-baseline gap-[0.04em]"
          style={{ fontSize: "clamp(7rem, 22vw, 22rem)" }}
        >
          {letters.map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                initial={{ y: "120%", rotate: 8, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                transition={{
                  delay: 2.15 + i * 0.09,
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                  mass: 0.9
                }}
                style={{ willChange: "transform, opacity" }}
                className="inline-block"
                aria-hidden
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.85, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 md:mt-8 max-w-2xl text-base md:text-xl text-teal/85 leading-relaxed"
        >
          <span className="font-semibold text-teal">{t.hero.subhead}</span>{" "}
          {t.hero.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          <MagneticButton as="a" href="#solutions" cursor="link">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal text-canvas dark:bg-turq dark:text-teal-ink text-sm font-medium px-6 py-3.5 hover:bg-turq dark:hover:bg-turq-bright transition-colors duration-500">
              {t.hero.primaryCta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14" />
                <path d="m13 5 7 7-7 7" />
              </svg>
            </span>
          </MagneticButton>

          <MagneticButton as="a" href="#contact" cursor="link" strength={0.3}>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-card/60 backdrop-blur-sm text-teal text-sm font-medium px-6 py-3.5 hover:border-turq hover:text-turq transition-colors duration-500">
              <span className="w-1.5 h-1.5 rounded-full bg-turq" />
              {t.hero.secondaryCta}
            </span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom meta + scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.25, duration: 0.8 }}
        className="absolute bottom-6 left-0 right-0 z-10 flex items-end justify-between px-6 md:px-10 text-[11px] tracking-[0.22em] uppercase text-teal/65 font-medium"
      >
        <div className="hidden md:flex flex-col gap-1">
          <span className="text-teal/45">{t.hero.now}</span>
          <span>Istanbul · 41.0082° N</span>
        </div>

        <div className="flex flex-col items-center gap-3 mx-auto md:mx-0">
          <span>{t.hero.scroll}</span>
          <span className="relative block h-12 w-px bg-teal/15 overflow-hidden">
            <span className="absolute inset-0 bg-turq origin-top animate-scrollLine" />
          </span>
        </div>

        <div className="hidden md:flex flex-col gap-1 text-right">
          <span className="text-teal/45">{t.hero.year}</span>
          <span>©2025 — ATOL</span>
        </div>
      </motion.div>
    </section>
  );
}

function DecorRings() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: 360 }}
        transition={{
          opacity: { duration: 1.6, delay: 2.0 },
          scale: { duration: 1.6, delay: 2.0, ease: [0.16, 1, 0.3, 1] },
          rotate: { duration: 120, ease: "linear", repeat: Infinity }
        }}
        style={{ willChange: "transform" }}
        className="absolute w-[min(82vw,1080px)] aspect-square rounded-full border border-teal/8"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, rotate: -360 }}
        transition={{
          opacity: { duration: 1.6, delay: 2.1 },
          scale: { duration: 1.6, delay: 2.1, ease: [0.16, 1, 0.3, 1] },
          rotate: { duration: 180, ease: "linear", repeat: Infinity }
        }}
        style={{ willChange: "transform" }}
        className="absolute w-[min(60vw,760px)] aspect-square rounded-full border border-teal/10"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 2.2 }}
        className="absolute w-[min(40vw,520px)] aspect-square rounded-full border border-turq/30"
      />
    </div>
  );
}
