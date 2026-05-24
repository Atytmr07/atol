"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";
import { useI18n } from "@/lib/i18n";

const logos = [
  "Northwave",
  "Lumen",
  "Voltaic",
  "Arcadia",
  "Helios",
  "Meridian",
  "Quartz",
  "Nimbus",
  "Solace",
  "Patina",
  "Vesper",
  "Orbita"
];

export default function References() {
  const { t } = useI18n();
  return (
    <section id="references" className="relative bg-mist py-28 md:py-40 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-8 mb-12 md:mb-20">
          <Reveal className="md:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.32em] uppercase text-teal/55 font-medium">
              <span className="w-6 h-px bg-turq" />
              {t.references.eyebrow}
            </span>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <h2
              className="relative font-display font-extrabold tracking-tightest text-teal leading-[0.95]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.6rem)" }}
            >
              {t.references.titleA}
              <span className="relative inline-block text-turq">
                {t.references.titleAccent}
                <AnimatedUnderline
                  variant="dip"
                  delay={0.35}
                  duration={1.2}
                  strokeWidth={4}
                  className="absolute left-0 right-0 -bottom-3 h-4 text-turq-bright"
                />
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-px bg-teal/10 rounded-3xl overflow-hidden border border-teal/10">
          {logos.map((name, i) => (
            <Reveal key={name} delay={i * 0.03}>
              <motion.div
                data-cursor="view"
                data-cursor-label={t.references.brandCursor}
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                style={{ willChange: "transform" }}
                className="group relative bg-card aspect-[5/2] grid place-items-center"
              >
                <span className="font-display text-teal/40 group-hover:text-turq font-bold tracking-tight transition-colors duration-500" style={{ fontSize: "clamp(1rem, 1.6vw, 1.6rem)" }}>
                  {name}
                </span>
                <span aria-hidden className="absolute bottom-3 right-3 text-[10px] tracking-[0.22em] uppercase text-teal/30">
                  ✺
                </span>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 md:mt-24 grid md:grid-cols-2 gap-6 md:gap-8">
          {t.references.testimonials.map((tt, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="relative h-full rounded-[28px] border border-teal/10 bg-card p-8 md:p-10">
                <svg width="36" height="28" viewBox="0 0 36 28" className="text-turq mb-6" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M0 28V14C0 6.268 6.268 0 14 0v6c-4.418 0-8 3.582-8 8h8v14H0Zm22 0V14C22 6.268 28.268 0 36 0v6c-4.418 0-8 3.582-8 8h8v14H22Z"
                  />
                </svg>
                <blockquote
                  className="font-display text-teal leading-snug tracking-tight"
                  style={{ fontSize: "clamp(1.25rem, 1.8vw, 1.6rem)" }}
                >
                  “{tt.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-turq/15 text-turq font-bold">
                    {tt.author.charAt(0)}
                  </span>
                  <div>
                    <div className="font-semibold text-teal text-sm">{tt.author}</div>
                    <div className="text-xs text-teal/60">{tt.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
