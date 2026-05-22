"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback
} from "react";

export type Theme = "light" | "dark";
const STORAGE_KEY = "atol.theme";

type Ctx = {
  theme: Theme;
  setTheme: (t: Theme, origin?: { x: number; y: number }) => void;
  toggle: (origin?: { x: number; y: number }) => void;
};

const ThemeContext = createContext<Ctx | null>(null);

function applyTheme(t: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", t);
}

function getInitial(): Theme {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme") as Theme | null;
  if (attr === "light" || attr === "dark") return attr;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (stored === "light" || stored === "dark") return stored;
  } catch {}
  if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  // Hydrate from DOM (set by no-flash script in layout)
  useEffect(() => {
    setThemeState(getInitial());
  }, []);

  const setTheme = useCallback((t: Theme, origin?: { x: number; y: number }) => {
    if (typeof document === "undefined") return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const commit = () => {
      applyTheme(t);
      setThemeState(t);
      try {
        window.localStorage.setItem(STORAGE_KEY, t);
      } catch {}
    };

    // Set origin CSS vars for the reveal animation
    if (origin) {
      const xPct = (origin.x / window.innerWidth) * 100;
      const yPct = (origin.y / window.innerHeight) * 100;
      root.style.setProperty("--vt-x", `${xPct}%`);
      root.style.setProperty("--vt-y", `${yPct}%`);
    }

    // Progressive enhancement: View Transitions API where supported
    const supportsVT =
      // @ts-expect-error: vendor experimental API
      typeof document.startViewTransition === "function" && !reduce;

    if (supportsVT) {
      root.classList.add("theme-transitioning");
      // @ts-expect-error
      const vt = document.startViewTransition(() => commit());
      vt.finished
        .catch(() => {})
        .finally(() => root.classList.remove("theme-transitioning"));
    } else {
      commit();
    }
  }, []);

  const toggle = useCallback(
    (origin?: { x: number; y: number }) => {
      setTheme(theme === "dark" ? "light" : "dark", origin);
    },
    [theme, setTheme]
  );

  // Reflect external changes (e.g. system change with no manual override)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEY)) {
          const next: Theme = mq.matches ? "dark" : "light";
          applyTheme(next);
          setThemeState(next);
        }
      } catch {}
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

/** Inline string to run BEFORE hydration — prevents light/dark flash. */
export const noFlashScript = `
(function(){try{
  var t=localStorage.getItem('atol.theme');
  var d = t==='dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', d?'dark':'light');
}catch(e){document.documentElement.setAttribute('data-theme','light');}})();
`;
