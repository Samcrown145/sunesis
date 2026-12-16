"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  overHero?: boolean;
  showLabel?: boolean;
}

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
  return true;
}

function setTheme(nextIsDark: boolean) {
  const root = document.documentElement;
  if (nextIsDark) {
    root.classList.add("dark");
    localStorage.setItem("sunesis-theme", "dark");
  } else {
    root.classList.remove("dark");
    localStorage.setItem("sunesis-theme", "light");
  }
  listeners.forEach((listener) => listener());
}

export function ThemeToggle({
  overHero = false,
  showLabel = false,
}: ThemeToggleProps) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  const colorClasses = overHero
    ? "border-white/20 bg-black/45 text-[#F5F5F5] hover:border-[#E5A93C] hover:text-[#E5A93C]"
    : "border-black/12 bg-black/[0.04] text-[#121212] hover:border-[#B47814] hover:text-[#B47814] dark:border-white/15 dark:bg-[#141414]/85 dark:text-[#F5F5F5] dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C]";

  return (
    <button
      type="button"
      onClick={() => setTheme(!isDark)}
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-full border backdrop-blur-md transition-all duration-200 cursor-pointer ${
        showLabel ? "px-3.5 py-2" : "h-10 w-10"
      } ${colorClasses}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#E5A93C]" />
      ) : (
        <Moon className="h-4 w-4 text-[#B47814]" />
      )}
      {showLabel && (
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      )}
    </button>
  );
}
