"use client";
import { Moon, Sun } from "lucide-react";
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Переключить тему"
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border transition hover:bg-muted">
      <Sun className="hidden h-4 w-4 dark:block" /><Moon className="h-4 w-4 dark:hidden" />
    </button>
  );
}
