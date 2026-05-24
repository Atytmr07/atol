"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useMotionValue,
  useTransform
} from "framer-motion";
import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";

type Category = "all" | "brand" | "web" | "ai" | "product";

type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<Category, "all">;
  tags: string[];
  metric: { label: string; value: string };
  gradient: string;
};

const projects: Project[] = [
  {
    id: "northwave",
    title: "Northwave Brand System",
    client: "Northwave Capital",
    year: "2025",
    category: "brand",
    tags: ["Identity", "Guidelines", "Motion"],
    metric: { label: "Brand recall", value: "+38%" },
    gradient: "from-[#1B5265] via-[#0F3744] to-[#0A2630]"
  },
  {
    id: "voltaic",
    title: "Voltaic Operator Suite",
    client: "Voltaic Energy",
    year: "2025",
    category: "product",
    tags: ["UX", "Design System", "React"],
    metric: { label: "Task completion", value: "2.3×" },
    gradient: "from-[#0F3744] via-[#1B5265] to-[#5AC3C8]"
  },
  {
    id: "arcadia",
    title: "Arcadia · Experiential Web",
    client: "Arcadia Studio",
    year: "2024",
    category: "web",
    tags: ["Next.js", "GLSL", "Motion"],
    metric: { label: "Awwwards", value: "SOTD" },
    gradient: "from-[#5AC3C8] via-[#1B5265] to-[#0F3744]"
  },
  {
    id: "helios",
    title: "Helios Concierge AI",
    client: "Helios Hospitality",
    year: "2026",
    category: "ai",
    tags: ["LLM", "Tools", "Edge"],
    metric: { label: "Response time", value: "320ms" },
    gradient: "from-[#0A2630] via-[#1B5265] to-[#5AC3C8]"
  },
  {
    id: "lumen",
    title: "Lumen Light Studio",
    client: "Lumen Atelier",
    year: "2024",
    category: "brand",
    tags: ["Identity", "Print", "Web"],
    metric: { label: "Press coverage", value: "12 outlets" },
    gradient: "from-[#0F3744] via-[#0A2630] to-[#1B5265]"
  },
  {
    id: "meridian",
    title: "Meridian Trading Console",
    client: "Meridian Capital",
    year: "2025",
    category: "product",
    tags: ["UX", "Realtime", "Charts"],
    metric: { label: "Throughput", value: "60FPS" },
    gradient: "from-[#1B5265] via-[#5AC3C8] to-[#A8E1E4]"
  }
];

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "Tümü" },
  { id: "brand", label: "Marka" },
  { id: "product", label: "Ürün" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" }
];

function computeDims(filteredCount: number) {
  if (typeof window === "undefined") return { maxX: 0, sectionH: 800, viewportH: 800 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cardW = Math.min(420, vw * 0.8);
  const gap = vw >= 768 ? 32 : 24;
  const sidePad = vw * 0.16; // pl-[8vw] + pr-[8vw]
  const totalCards = filteredCount + 1; // include tail CTA
  const railW = totalCards * cardW + (totalCards - 1) * gap + sidePad;
  const maxX = Math.max(0, railW - vw);
  return { maxX, sectionH: maxX + vh, viewportH: vh };
}

export default function CaseStudies() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const [category, setCategory] = useState<Category>("all");
  const filtered = projects.filter(
    (p) => category === "all" || p.category === category
  );

  // Dims start at zero on server; useLayoutEffect computes synchronously
  // on client before paint, so the section gets its real height immediately.
  const [dims, setDims] = useState(() => computeDims(projects.length));

  useLayoutEffect(() => {
    setDims(computeDims(filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    const update = () => setDims(computeDims(filtered.length));
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, [filtered.length]);

  // Single continuous rAF loop drives BOTH the pin phase and the horizontal
  // translate.  We intentionally don't subscribe to window 'scroll' events
  // because Lenis can throttle/skip them; rAF gives us every frame guaranteed.
  const x = useMotionValue(0);
  const progress = useMotionValue(0);
  const [phase, setPhase] = useState<"before" | "pinned" | "after">("before");

  useEffect(() => {
    let rafId = 0;
    let lastPhase: "before" | "pinned" | "after" = "before";

    const tick = () => {
      const el = sectionRef.current;
      if (!el) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Skip work when section is well outside the viewport
      if (rect.bottom < -vh || rect.top > vh * 2) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const scrollable = el.offsetHeight - vh;
      let newPhase: "before" | "pinned" | "after" = "before";
      let p = 0;

      if (rect.top > 0) {
        newPhase = "before";
        p = 0;
      } else if (rect.bottom < vh) {
        newPhase = "after";
        p = 1;
      } else {
        newPhase = "pinned";
        p = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      }

      if (newPhase !== lastPhase) {
        setPhase(newPhase);
        lastPhase = newPhase;
      }
      progress.set(p);
      x.set(-p * dims.maxX);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dims.maxX, dims.sectionH, progress, x]);

  const pinStyle: React.CSSProperties = {
    position: phase === "pinned" ? "fixed" : "absolute",
    top:
      phase === "before"
        ? 0
        : phase === "after"
        ? dims.sectionH - dims.viewportH
        : 0,
    left: 0,
    width: "100vw",
    height: "100vh"
  };

  const railScaleX = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section className="relative bg-canvas py-28 md:py-40">
      <div className="px-6 md:px-10">
        <div className="mx-auto max-w-7xl grid md:grid-cols-12 gap-8 mb-12 md:mb-16">
          <Reveal className="md:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              Vaka Çalışmaları
            </span>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <h2
              className="relative font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.6rem)" }}
            >
              Sahnede yaşayan{" "}
              <span className="relative inline-block text-turq">
                projeler
                <AnimatedUnderline
                  variant="wave"
                  delay={0.35}
                  duration={1.1}
                  strokeWidth={4}
                  className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
                />
              </span>
              .
            </h2>
            <p className="mt-5 max-w-xl text-teal/75 text-base md:text-lg leading-relaxed">
              Stratejiden lansmana — ATOL'un imzasını taşıyan yakın dönem işler.
              Filtrele, beğen, başla.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl mb-10">
          <LayoutGroup>
            <ul className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = c.id === category;
                return (
                  <li key={c.id}>
                    <button
                      data-cursor="link"
                      onClick={() => setCategory(c.id)}
                      aria-pressed={active}
                      className={`relative px-4 py-2 rounded-full text-[12px] font-semibold tracking-wide transition-colors duration-300 ${
                        active
                          ? "text-canvas dark:text-teal-ink"
                          : "text-teal/70 hover:text-teal"
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="cat-pill"
                          className="absolute inset-0 rounded-full bg-teal dark:bg-turq"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          style={{ willChange: "transform" }}
                        />
                      ) : null}
                      <span className="relative z-10">{c.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </div>
      </div>

      {/* Scroll driver — tall outer; child is fixed/absolute pinned manually */}
      <div
        ref={sectionRef}
        style={{ height: `${dims.sectionH}px`, position: "relative" }}
      >
        <div ref={pinRef} style={pinStyle} className="overflow-hidden flex items-center">
          <motion.div
            style={{ x, willChange: "transform" }}
            className="flex items-stretch gap-6 md:gap-8 pl-[8vw] pr-[8vw]"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </AnimatePresence>

            <motion.a
              href="#contact"
              data-cursor="link"
              layout
              whileHover={{ scale: 1.02 }}
              transition={{ layout: { type: "spring", stiffness: 220, damping: 26 } }}
              className="shrink-0 w-[min(420px,80vw)] aspect-[3/4] rounded-[28px] border border-turq/30 bg-mist grid place-items-center text-center px-6 py-10"
            >
              <div>
                <span
                  className="block font-display font-extrabold text-turq tracking-tightest leading-none"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 3.4rem)" }}
                >
                  Sıradaki sensin.
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.28em] uppercase text-teal/75 font-medium">
                  Projeni Konuşalım
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m13 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.a>
          </motion.div>

          {/* Scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-teal/55 font-medium select-none">
            <span>Aşağıya kaydır</span>
            <span aria-hidden>→</span>
          </div>

          {/* Horizontal progress hairline */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-teal/10">
            <motion.div
              style={{
                scaleX: railScaleX,
                transformOrigin: "left center",
                willChange: "transform"
              }}
              className="h-full bg-turq"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [px, setPx] = useState(0);
  const [py, setPy] = useState(0);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    setPx(((e.clientX - r.left) / r.width - 0.5) * 2);
    setPy(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.96 }}
      transition={{
        layout: { type: "spring", stiffness: 220, damping: 26 },
        opacity: { duration: 0.45, delay: index * 0.04 },
        y: { duration: 0.6, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.6, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPx(0);
        setPy(0);
      }}
      onMouseMove={onMove}
      data-cursor="view"
      data-cursor-label="VAKA"
      style={{ willChange: "transform" }}
      className="group relative shrink-0 w-[min(420px,80vw)] aspect-[3/4] rounded-[28px] overflow-hidden bg-mist border border-teal/10"
    >
      <motion.div
        animate={{ x: px * 12, y: py * 12, scale: hovered ? 1.06 : 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 22 }}
        style={{ willChange: "transform" }}
        className={`absolute -inset-6 bg-gradient-to-br ${project.gradient}`}
      />

      <div aria-hidden className="absolute inset-0 noise" />
      <motion.div
        aria-hidden
        animate={{ rotate: hovered ? 90 : 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform" }}
        className="absolute -right-12 -top-12 w-[200px] h-[200px] rounded-full border border-white/20"
      />

      <div className="relative h-full flex flex-col justify-between p-7 md:p-9 text-white">
        <header className="flex items-start justify-between gap-4">
          <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-white/70">
            0{index + 1} · {project.year}
          </span>
          <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-white/70 px-2 py-1 rounded-full bg-white/15 backdrop-blur-sm">
            {project.category}
          </span>
        </header>

        <div>
          <h3
            className="font-display font-extrabold tracking-tightest leading-[0.95]"
            style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.4rem)" }}
          >
            {project.title}
          </h3>
          <p className="mt-3 text-sm text-white/75">{project.client}</p>

          <div className="mt-5 flex items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center text-[10px] tracking-wide uppercase font-semibold text-white/85 border border-white/25 rounded-full px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ y: hovered ? 0 : 14, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[11px] font-semibold tracking-wide text-teal"
          >
            <span>{project.metric.label}</span>
            <span className="text-turq tabular-nums">{project.metric.value}</span>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
