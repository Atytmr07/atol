"use client";

import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";
import { useI18n } from "@/lib/i18n";

export default function Process() {
  const { t } = useI18n();
  return (
    <section className="relative bg-canvas py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-8 mb-12 md:mb-20">
          <Reveal className="md:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              {t.process.eyebrow}
            </span>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <h2
              className="relative font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.6rem)" }}
            >
              {t.process.titleA}
              <span className="relative inline-block text-turq">
                {t.process.titleAccent}
                <AnimatedUnderline
                  variant="geometric"
                  delay={0.35}
                  duration={1.1}
                  strokeWidth={4}
                  className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
                />
              </span>
            </h2>
          </Reveal>
        </div>

        <ol className="divide-y divide-teal/10 border-y border-teal/10">
          {t.process.steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="group grid md:grid-cols-12 gap-6 py-8 md:py-10 items-baseline transition-colors duration-500 hover:bg-mist/60 px-2 md:px-4 rounded-2xl">
                <span className="md:col-span-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
                  {t.process.stepLabel} {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="md:col-span-5 font-display font-bold tracking-tight text-teal leading-tight group-hover:text-turq transition-colors duration-500"
                  style={{ fontSize: "clamp(1.4rem, 2.4vw, 2.2rem)" }}
                >
                  {s.title}
                </h3>
                <p className="md:col-span-5 text-teal/72 leading-relaxed text-base md:text-lg">
                  {s.desc}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
