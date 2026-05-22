"use client";

import { motion } from "framer-motion";
import { useI18n, Locale } from "@/lib/i18n";

const locales: Locale[] = ["tr", "en"];
const ITEM_W = 44; // px — keep in sync with button width

export default function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const activeIdx = locales.indexOf(locale);

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      data-cursor="link"
      className={`relative inline-flex items-center rounded-full border border-teal/15 bg-card/60 backdrop-blur-sm p-1 ${
        compact ? "text-[11px]" : "text-[12px]"
      }`}
    >
      <motion.span
        aria-hidden
        animate={{ x: activeIdx * ITEM_W }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        style={{ willChange: "transform", width: ITEM_W }}
        className="absolute top-1 left-1 bottom-1 rounded-full bg-teal dark:bg-turq pointer-events-none"
      />

      {locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l)}
            aria-pressed={active}
            style={{ width: ITEM_W }}
            className={`relative z-10 py-1 font-semibold tracking-[0.18em] uppercase text-center transition-colors duration-300 ${
              active ? "text-canvas dark:text-teal-ink" : "text-teal/70 hover:text-teal"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
