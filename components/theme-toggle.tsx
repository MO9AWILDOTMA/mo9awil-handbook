"use client";

import { MoonIcon, SunIcon } from "./icons";

// The same key is read in lib/theme-script.ts.
const THEME_KEY = "mo9awil-theme";

function toggle() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="grid size-10 place-items-center rounded-md text-lg text-muted transition-colors hover:bg-sunken hover:text-ink active:bg-line"
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  );
}
