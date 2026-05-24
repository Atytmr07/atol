"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";
import { useI18n } from "@/lib/i18n";

type SolutionMeta = { index: string; span: string; accent?: boolean };

const meta: SolutionMeta[] = [
  { index: "01", span: "md:col-span-3 md:row-span-2", accent: true },
  { index: "02", span: "md:col-span-3 md:row-span-1" },
  { index: "03", span: "md:col-span-3 md:row-span-1" },
  { index: "04", span: "md:col-span-3 md:row-span-1" },
  { index: "05", span: "md:col-span-3 md:row-span-1" },
  { index: "06", span: "md:col-span-3 md:row-span-1" }
];

export default function Solutions() {
  const { t } = useI18n();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <section id="solutions" className="relative bg-canvas py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <Reveal className="md:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              {t.solutions.eyebrow}
            </span>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <h2
              className="relative font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
            >
              {t.solutions.titleA}
              <span className="relative inline-block text-turq">
                {t.solutions.titleAccent}
                <AnimatedUnderline
                  variant="wave"
                  delay={0.4}
                  duration={1.2}
                  strokeWidth={4}
                  className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
                />
              </span>
              <br />
              {t.solutions.titleB}
            </h2>
            <p className="mt-6 max-w-xl text-teal/75 text-base md:text-lg leading-relaxed">
              {t.solutions.desc}
            </p>
          </Reveal>
        </div>

        <div
          onMouseLeave={() => setHoverIdx(null)}
          className="grid md:grid-cols-6 md:auto-rows-[minmax(220px,auto)] gap-4 md:gap-5"
        >
          {t.solutions.items.map((item, i) => {
            const m = meta[i] ?? { index: String(i + 1).padStart(2, "0"), span: "md:col-span-3" };
            return (
              <Reveal key={i} delay={0.05 * i} className={m.span}>
                <Card
                  data={{ ...item, ...m }}
                  isHovered={hoverIdx === i}
                  anyHovered={hoverIdx !== null}
                  onEnter={() => setHoverIdx(i)}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Card({
  data,
  isHovered,
  anyHovered,
  onEnter
}: {
  data: {
    title: string;
    blurb: string;
    tags: readonly string[];
    index: string;
    accent?: boolean;
  };
  isHovered: boolean;
  anyHovered: boolean;
  onEnter: () => void;
}) {
  const dim = anyHovered && !isHovered;

  return (
    <motion.article
      onMouseEnter={onEnter}
      data-cursor="view"
      data-cursor-label="VIEW"
      animate={{
        opacity: dim ? 0.3 : 1,
        scale: isHovered ? 1.015 : 1
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform, opacity" }}
      className={`group relative h-full overflow-hidden rounded-[28px] border p-7 md:p-9 flex flex-col justify-between ${
        data.accent
          ? "border-turq/30 bg-mist"
          : "border-teal/10 bg-card hover:border-turq/40"
      } transition-colors duration-500`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute -inset-[1px] rounded-[28px] bg-[radial-gradient(600px_circle_at_var(--mx,50%)_var(--my,50%),rgba(90,195,200,0.15),transparent_60%)]" />
      </div>

      <header className="flex items-start justify-between gap-4">
        <span className="text-[11px] tracking-[0.28em] uppercase text-teal/55 font-medium">
          {data.index}
        </span>
        <motion.span
          animate={{
            rotate: isHovered ? 0 : -45,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className={`grid place-items-center w-9 h-9 rounded-full ${
            data.accent ? "bg-turq text-white" : "bg-teal/5 text-teal group-hover:bg-turq group-hover:text-white"
          } transition-colors duration-500`}
          style={{ willChange: "transform" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </motion.span>
      </header>

      <div className="mt-12 md:mt-16">
        <h3
          className="font-display font-bold tracking-tight text-teal leading-[0.95]"
          style={{ fontSize: data.accent ? "clamp(2rem, 3.4vw, 3.4rem)" : "clamp(1.4rem, 2.1vw, 2rem)" }}
        >
          {data.title}
        </h3>
        <p
          className={`mt-4 text-teal/72 leading-relaxed ${
            data.accent ? "text-base md:text-lg max-w-md" : "text-sm md:text-base"
          }`}
        >
          {data.blurb}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {data.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center text-[11px] tracking-wide uppercase font-medium text-teal/70 border border-teal/10 rounded-full px-2.5 py-1 bg-card"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
