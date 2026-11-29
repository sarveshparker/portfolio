"use client";

import { Moon, Sun } from "lucide-react";

/** Theme lives on <html data-theme>; icons swap via CSS so no hydration mismatch. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className="grid size-10 place-items-center rounded-[2px] text-ink transition-colors hover:bg-paper-2"
    >
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.5} aria-hidden />
      <Sun className="hidden size-[18px] dark:block" strokeWidth={1.5} aria-hidden />
    </button>
  );
}
