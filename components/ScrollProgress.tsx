"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useI18n } from "@/lib/i18n";

type Section = { id: string; label: string };

export default function ScrollProgress() {
  const { t } = useI18n();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.4 });

  const sections: Section[] = [
    { id: "top", label: "Hero" },
    { id: "solutions", label: t.nav.solutions },
    { id: "who", label: t.nav.who },
    { id: "references", label: t.nav.references },
    { id: "contact", label: t.nav.contact }
  ];

  const [activeId, setActiveId] = useState<string>("top");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const ids = sections.map((s) => s.id);

    const update = () => {
      // Reference line ~35% from the top of the viewport.
      const ref = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= ref) current = id;
      }
      // Snap to last section once near the bottom of the page.
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (nearBottom) current = ids[ids.length - 1];
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.nav.solutions]);

  return (
    <aside
      aria-label="Sayfa ilerleme göstergesi"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 group"
      style={{ pointerEvents: "auto" }}
    >
      {/* Vertical rail with scaled fill */}
      <div className="relative h-[280px] w-px bg-teal/15 overflow-hidden">
        <motion.div
          aria-hidden
          style={{ scaleY: progress, transformOrigin: "top", willChange: "transform" }}
          className="absolute inset-0 bg-turq"
        />
      </div>

      {/* Section dots + expandable labels */}
      <ul className="absolute right-1 top-0 h-[280px] flex flex-col justify-between -translate-y-[1px]">
        {sections.map((s) => {
          const isActive = activeId === s.id;
          return (
            <li key={s.id} className="relative">
              <a
                href={`#${s.id}`}
                data-cursor="link"
                aria-label={s.label}
                className="group/dot flex items-center gap-3 -mr-[5px]"
              >
                <motion.span
                  initial={false}
                  animate={{
                    opacity: hovered ? 1 : 0,
                    x: hovered ? 0 : 12
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ willChange: "transform, opacity" }}
                  className={`text-[10px] tracking-[0.22em] uppercase font-semibold whitespace-nowrap ${
                    isActive ? "text-turq" : "text-teal/70"
                  }`}
                >
                  {s.label}
                </motion.span>
                <motion.span
                  aria-hidden
                  animate={{ scale: isActive ? 1.4 : 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  style={{ willChange: "transform" }}
                  className={`block w-2 h-2 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-turq" : "bg-teal/30 group-hover/dot:bg-teal/70"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
