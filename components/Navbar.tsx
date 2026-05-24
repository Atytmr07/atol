"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";
import LangSwitch from "./LangSwitch";
import BrandMark from "./BrandMark";
import ThemeToggle from "./ThemeToggle";
import SoundToggle from "./SoundToggle";
import { useI18n } from "@/lib/i18n";

export default function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#solutions", label: t.nav.solutions },
    { href: "#who", label: t.nav.who },
    { href: "#references", label: t.nav.references },
    { href: "#contact", label: t.nav.contact }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 px-4 md:px-8 transition-[padding] duration-500 ease-spring ${
        scrolled ? "pt-2" : "pt-4"
      }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between rounded-full border transition-all duration-500 ease-spring ${
          scrolled
            ? "border-teal/12 bg-card/75 backdrop-blur-md shadow-[var(--shadow-soft)] max-w-3xl px-3 md:px-4 py-1.5"
            : "border-transparent bg-card/0 max-w-6xl px-4 md:px-6 py-3"
        }`}
      >
        <a
          href="#top"
          data-cursor="link"
          className="group flex items-center gap-2"
          aria-label="ATOL"
        >
          <motion.div
            animate={{ scale: scrolled ? 0.78 : 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            style={{ willChange: "transform", transformOrigin: "left center" }}
          >
            <BrandMark size={36} animated priority />
          </motion.div>
          <motion.span
            animate={{
              opacity: scrolled ? 0 : 1,
              x: scrolled ? -8 : 0,
              width: scrolled ? 0 : "auto"
            }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity", overflow: "hidden", whiteSpace: "nowrap" }}
            className="font-display font-extrabold text-teal text-lg tracking-tightest"
          >
            ATOL
          </motion.span>
        </a>

        <ul
          className={`hidden md:flex items-center transition-[gap] duration-500 ease-spring ${
            scrolled ? "gap-4" : "gap-7"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <motion.a
                href={l.href}
                data-cursor="link"
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className={`link-underline font-medium tracking-wide text-teal/85 hover:text-teal transition-[font-size] duration-500 ${
                  scrolled ? "text-[12px]" : "text-[13px]"
                }`}
              >
                {l.label}
              </motion.a>
            </li>
          ))}
        </ul>

        <div className={`hidden md:flex items-center transition-[gap] duration-500 ease-spring ${scrolled ? "gap-2" : "gap-3"}`}>
          <SoundToggle compact={scrolled} />
          <ThemeToggle compact={scrolled} />
          <LangSwitch compact={scrolled} />
          <MagneticButton as="a" href="#contact" cursor="link">
            <span
              className={`inline-flex items-center gap-2 rounded-full bg-teal text-canvas font-medium tracking-wide hover:bg-turq dark:bg-turq dark:text-teal-ink dark:hover:bg-turq-bright transition-colors duration-500 ${
                scrolled ? "px-3.5 py-1.5 text-[12px]" : "px-5 py-2.5 text-[13px]"
              }`}
            >
              <span>{t.nav.cta}</span>
              <Arrow />
            </span>
          </MagneticButton>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle compact />
          <button
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
            className="grid place-items-center w-10 h-10 rounded-full border border-teal/15"
          >
            <span className="relative w-4 h-3 block">
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }}
                className="absolute left-0 right-0 top-0 h-[1.5px] bg-teal origin-center"
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-teal"
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }}
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-teal origin-center"
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-3 mx-auto max-w-6xl rounded-3xl border border-teal/10 bg-card/90 backdrop-blur-md p-6"
          >
            <ul className="flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-2xl font-semibold text-teal tracking-tight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex items-center justify-between">
                <LangSwitch compact />
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-teal text-canvas dark:bg-turq dark:text-teal-ink text-sm font-medium px-5 py-3"
                >
                  {t.nav.cta} <Arrow />
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

function Arrow() {
  return (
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
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
