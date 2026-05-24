"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/MagneticButton";

type Shard = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  collected: boolean;
  variant: "teal" | "turq";
};

const SHARD_COUNT = 8;
const PLAY_W = 720;
const PLAY_H = 480;

function rnd(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function spawnShards(): Shard[] {
  return Array.from({ length: SHARD_COUNT }, (_, i) => ({
    id: i,
    x: rnd(60, PLAY_W - 60),
    y: rnd(60, PLAY_H - 60),
    vx: rnd(-0.6, 0.6),
    vy: rnd(-0.6, 0.6),
    rot: rnd(0, 360),
    vrot: rnd(-1.4, 1.4),
    size: rnd(32, 56),
    collected: false,
    variant: i % 2 === 0 ? "teal" : "turq"
  }));
}

export default function NotFoundClient() {
  const [shards, setShards] = useState<Shard[]>(() => spawnShards());
  const [collected, setCollected] = useState(0);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const playRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: PLAY_W / 2, y: PLAY_H / 2, active: false });

  const completed = collected === SHARD_COUNT;

  // Game loop — drift shards, attract toward mouse when near
  useEffect(() => {
    if (!started || completed) return;
    let rafId = 0;
    let last = performance.now();
    const startTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      setTime((now - startTime) / 1000);

      setShards((prev) => {
        const m = mouseRef.current;
        return prev.map((s) => {
          if (s.collected) return s;

          // Subtle attraction toward cursor when within 120px
          let ax = 0;
          let ay = 0;
          if (m.active) {
            const dx = m.x - s.x;
            const dy = m.y - s.y;
            const d = Math.hypot(dx, dy);
            if (d < 140 && d > 0) {
              const pull = (140 - d) / 140;
              ax = (dx / d) * pull * 0.06;
              ay = (dy / d) * pull * 0.06;
            }
          }

          let nx = s.x + s.vx * dt * 0.06 + ax * dt;
          let ny = s.y + s.vy * dt * 0.06 + ay * dt;
          let nvx = s.vx;
          let nvy = s.vy;

          if (nx < 28) { nx = 28; nvx = Math.abs(nvx); }
          if (nx > PLAY_W - 28) { nx = PLAY_W - 28; nvx = -Math.abs(nvx); }
          if (ny < 28) { ny = 28; nvy = Math.abs(nvy); }
          if (ny > PLAY_H - 28) { ny = PLAY_H - 28; nvy = -Math.abs(nvy); }

          return {
            ...s,
            x: nx,
            y: ny,
            vx: nvx,
            vy: nvy,
            rot: (s.rot + s.vrot * dt * 0.08) % 360
          };
        });
      });

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, completed]);

  const onPlayMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = playRef.current?.getBoundingClientRect();
    if (!r) return;
    const sx = PLAY_W / r.width;
    const sy = PLAY_H / r.height;
    mouseRef.current = {
      x: (e.clientX - r.left) * sx,
      y: (e.clientY - r.top) * sy,
      active: true
    };
  }, []);

  const onPlayLeave = useCallback(() => {
    mouseRef.current.active = false;
  }, []);

  const collect = useCallback((id: number) => {
    if (!started) setStarted(true);
    setShards((prev) => {
      const next = prev.map((s) => (s.id === id ? { ...s, collected: true } : s));
      const c = next.filter((s) => s.collected).length;
      setCollected(c);
      return next;
    });
  }, [started]);

  const reset = () => {
    setShards(spawnShards());
    setCollected(0);
    setStarted(false);
    setTime(0);
  };

  return (
    <main className="relative min-h-[100svh] bg-canvas text-teal overflow-hidden">
      {/* Decorative bg */}
      <div aria-hidden className="absolute inset-0 bg-grid noise" />
      <DriftRings />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium"
          >
            <span className="w-6 h-px bg-turq" /> Hata 404
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Kaybolmuş gibi mi
            <br />
            hissediyorsun?{" "}
            <span className="text-turq">Biz de.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-teal/75 leading-relaxed max-w-md text-base md:text-lg"
          >
            Bu sayfayı parçalara ayırdık. {SHARD_COUNT} parçayı topla, ATOL logosunu
            geri yapalım. Mouse yakına geldiğinde parçalar mıknatıs gibi çekilir —
            tıkla, topla.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="text-[11px] tracking-[0.28em] uppercase text-teal/55 font-medium">
              Toplandı
            </span>
            <div className="flex items-center gap-2">
              {Array.from({ length: SHARD_COUNT }).map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    i < collected ? "bg-turq" : "bg-teal/15"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] tracking-[0.28em] uppercase text-teal/55 font-medium tabular-nums">
              {collected.toString().padStart(2, "0")}/{SHARD_COUNT}
            </span>
            {started ? (
              <span className="text-[11px] tracking-[0.28em] uppercase text-teal/45 font-medium tabular-nums">
                {time.toFixed(1)}s
              </span>
            ) : null}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton as="a" href="/" cursor="link">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-teal text-canvas dark:bg-turq dark:text-teal-ink text-sm font-medium px-6 py-3.5 hover:bg-turq dark:hover:bg-turq-bright transition-colors duration-500"
              >
                Anasayfa
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14" />
                  <path d="m13 5 7 7-7 7" />
                </svg>
              </Link>
            </MagneticButton>

            <button
              onClick={reset}
              data-cursor="link"
              className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-card/60 text-teal text-sm font-medium px-6 py-3.5 hover:border-turq hover:text-turq transition-colors duration-500"
            >
              Parçaları Yeniden Karıştır
            </button>
          </motion.div>
        </div>

        {/* Right: play field */}
        <div
          ref={playRef}
          onMouseMove={onPlayMove}
          onMouseLeave={onPlayLeave}
          data-cursor="default"
          className="relative aspect-[3/2] w-full rounded-[28px] border border-teal/12 bg-mist overflow-hidden select-none"
        >
          {/* Faint logo outline behind shards as a target */}
          <div
            aria-hidden
            className="absolute inset-0 grid place-items-center opacity-[0.08]"
          >
            <svg width="72%" viewBox="0 0 240 240" fill="none">
              <path
                d="M120 24 L36 210 L78 210 L92 178 L120 178 L120 122 L104 122 L120 86 Z"
                fill="#1B5265"
              />
              <path
                d="M104 88 L208 88 L208 124 L168 124 L168 218 L132 218 L132 124 L104 124 Z"
                fill="#5AC3C8"
              />
            </svg>
          </div>

          {/* Shards (positioned in PLAY_W/PLAY_H coordinate space) */}
          <div className="absolute inset-0">
            {shards.map((s) => {
              if (s.collected) return null;
              return (
                <motion.button
                  key={s.id}
                  data-cursor="link"
                  data-cursor-label="TOPLA"
                  onClick={() => collect(s.id)}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  style={{
                    left: `${(s.x / PLAY_W) * 100}%`,
                    top: `${(s.y / PLAY_H) * 100}%`,
                    transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
                    width: s.size,
                    height: s.size,
                    willChange: "transform",
                    backgroundColor: s.variant === "turq" ? "#5AC3C8" : "#1B5265"
                  }}
                  className="absolute rounded-md shadow-[0_6px_18px_rgba(27,82,101,0.18)]"
                >
                  <span className="sr-only">Topla</span>
                </motion.button>
              );
            })}
          </div>

          {/* Idle overlay */}
          <AnimatePresence>
            {!started && !completed ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 grid place-items-center pointer-events-none"
              >
                <span className="px-3 py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-[11px] tracking-[0.28em] uppercase font-semibold text-teal/70">
                  Parçaya tıkla — başla
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Win overlay */}
          <AnimatePresence>
            {completed ? (
              <motion.div
                key="win"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 grid place-items-center bg-card/80 backdrop-blur-sm"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  >
                    <svg width="120" viewBox="0 0 240 240" fill="none">
                      <path
                        d="M120 24 L36 210 L78 210 L92 178 L120 178 L120 122 L104 122 L120 86 Z"
                        fill="#1B5265"
                      />
                      <path
                        d="M104 88 L208 88 L208 124 L168 124 L168 218 L132 218 L132 124 L104 124 Z"
                        fill="#5AC3C8"
                      />
                    </svg>
                  </motion.div>
                  <motion.p
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="mt-4 font-display font-bold text-teal text-2xl"
                  >
                    Bulundu — {time.toFixed(1)}s
                  </motion.p>
                  <motion.p
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.32, duration: 0.4 }}
                    className="mt-1 text-xs text-teal/65 tracking-wide"
                  >
                    Belki seni ekibe alırız.
                  </motion.p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

function DriftRings() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, ease: "linear", repeat: Infinity }}
        style={{ willChange: "transform" }}
        className="absolute w-[min(72vw,900px)] aspect-square rounded-full border border-teal/8"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 120, ease: "linear", repeat: Infinity }}
        style={{ willChange: "transform" }}
        className="absolute w-[min(50vw,640px)] aspect-square rounded-full border border-turq/15"
      />
    </div>
  );
}
