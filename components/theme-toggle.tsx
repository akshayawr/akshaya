"use client";

import * as m from "framer-motion/m";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { THEME_COLOR, THEME_KEY, type Theme } from "@/lib/theme";

const root = () => document.documentElement;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const readTheme = (): Theme =>
  root().dataset.theme === "morning" ? "morning" : "night";

function setTheme(theme: Theme) {
  root().dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private browsing: the theme still changes, it just isn't remembered.
  }
}

/** The new theme spreads out from the toggle. Older browsers just switch. */
function switchTheme(theme: Theme, button: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !document.startViewTransition) return setTheme(theme);

  const { left, top, width, height } = button.getBoundingClientRect();
  root().style.setProperty("--toggle-x", `${left + width / 2}px`);
  root().style.setProperty("--toggle-y", `${top + height / 2}px`);
  document.startViewTransition(() => setTheme(theme));
}

const rays = [
  "M16 3.5v2.5",
  "M6.8 7.3 8.6 9.1",
  "M25.2 7.3 23.4 9.1",
  "M3 16.5h2.5",
  "M29 16.5h-2.5",
];

/** A sun that sits below the horizon at night and rises in the morning. */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    readTheme,
    () => "morning",
  );
  const isMorning = theme === "morning";
  const pathname = usePathname();

  // Keeps the mobile browser bar in step with the page. Next.js resets it on
  // every page change, so it runs again then too.
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLOR[theme]);
  }, [theme, pathname]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isMorning}
      aria-label="Light mode"
      title={isMorning ? "Switch to dark" : "Switch to light"}
      onClick={(event) =>
        switchTheme(isMorning ? "night" : "morning", event.currentTarget)
      }
      className="grid size-10 shrink-0 place-items-center rounded-lg text-accent hover:bg-surface"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <clipPath id="above-horizon">
          <rect width="32" height="22" />
        </clipPath>
        <g clipPath="url(#above-horizon)">
          <m.circle
            cx="16"
            cy="16.5"
            r="6.5"
            fill="currentColor"
            initial={false}
            animate={{ y: isMorning ? 0 : 8.5 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          />
        </g>
        <m.g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isMorning ? 1 : 0 }}
          transition={{ duration: 0.25, delay: isMorning ? 0.2 : 0 }}
        >
          {rays.map((d) => (
            <path key={d} d={d} />
          ))}
        </m.g>
        <path
          d="M3 24h26"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
