import type { ThemeDefault } from "@/content/site";

export type Theme = "night" | "morning";

export const THEME_KEY = "theme";

export const THEME_COLOR: Record<Theme, string> = {
  night: "#1D241D",
  morning: "#D2D9CC",
};

/** Runs in <head> before first paint, so the page never flashes the wrong theme. */
export function themeScript(fallback: ThemeDefault) {
  const initial =
    fallback === "system"
      ? `matchMedia("(prefers-color-scheme: light)").matches?"morning":"night"`
      : `"night"`;
  return `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="night"&&t!=="morning")t=${initial};document.documentElement.setAttribute("data-theme",t)})()`;
}
