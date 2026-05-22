"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import Founders from "./Founders";
import { useI18n, withAccent } from "@/lib/i18n";

export default function WhoWeAre() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  return (
    <section id="who" className="relative bg-mist py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      <div ref={ref} className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16">
          <Reveal className="md:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              {t.who.eyebrow}
            </span>

            <div className="mt-8 md:mt-12 md:sticky md:top-32">
              <Stats progress={scrollYProgress} stats={t.who.stats} />
            </div>
          </Reveal>

          <div className="md:col-span-8">
            {t.who.paragraphs.map((p, i) => (
              <Paragraph key={i} index={i} progress={scrollYProgress}>
                {withAccent(p.text, p.accent)}
              </Paragraph>
            ))}

            <Reveal delay={0.1}>
              <div className="mt-12 md:mt-16 flex flex-wrap gap-6 text-sm md:text-base">
                {t.who.pills.map((label) => (
                  <Pill key={label} label={label} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Founders />
      </div>
    </section>
  );
}

function Paragraph({
  children,
  index,
  progress
}: {
  children: React.ReactNode;
  index: number;
  progress: any;
}) {
  const start = 0.1 + index * 0.08;
  const end = start + 0.18;
  const opacity = useTransform(progress, [start - 0.05, start, end], [0.2, 0.55, 1]);
  const y = useTransform(progress, [start - 0.05, end], [24, 0]);

  return (
    <motion.p
      style={{ opacity, y, willChange: "transform, opacity" }}
      className="font-display text-teal leading-[1.22] tracking-tight mb-8 md:mb-12 last:mb-0"
    >
      <span style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)" }} className="font-medium">
        {children}
      </span>
    </motion.p>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-card px-4 py-2 font-medium text-teal">
      <span className="w-1.5 h-1.5 rounded-full bg-turq" />
      {label}
    </span>
  );
}

function Stats({
  progress,
  stats
}: {
  progress: any;
  stats: ReadonlyArray<{ number: string; label: string }>;
}) {
  const scale = useTransform(progress, [0, 1], [0.96, 1]);
  return (
    <motion.div
      style={{ scale, willChange: "transform" }}
      className="grid grid-cols-2 gap-x-6 gap-y-8"
    >
      {stats.map((s) => (
        <Stat key={s.label} number={s.number} label={s.label} />
      ))}
    </motion.div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div
        className="font-display font-extrabold text-teal tracking-tightest"
        style={{ fontSize: "clamp(2rem, 3.4vw, 3.2rem)" }}
      >
        {number}
      </div>
      <div className="mt-1 text-[11px] tracking-[0.22em] uppercase text-teal/60">{label}</div>
    </div>
  );
}
