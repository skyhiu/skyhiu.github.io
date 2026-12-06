"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readTheme, subscribeToTheme, type ThemeName } from "@/lib/theme";

function serverTheme(): ThemeName | null {
  return null;
}

function ignoreSkippedTransition(): void {}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme);

  const toggleTheme = () => {
    const nextTheme: ThemeName = readTheme() === "dark" ? "light" : "dark";
    if (typeof document.startViewTransition === "function") {
      const transition = document.startViewTransition(() => applyTheme(nextTheme));
      transition.ready.catch(ignoreSkippedTransition);
      return;
    }
    applyTheme(nextTheme);
  };

  return { theme, toggleTheme };
}
