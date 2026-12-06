"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readTheme, subscribeToTheme, type ThemeName } from "@/lib/theme";

function serverTheme(): ThemeName | null {
  return null;
}

function ignoreSkippedTransition(): void {}

let pendingTheme: ThemeName | null = null;

export function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme);

  const toggleTheme = () => {
    const nextTheme: ThemeName = (pendingTheme ?? readTheme()) === "dark" ? "light" : "dark";
    if (typeof document.startViewTransition === "function") {
      pendingTheme = nextTheme;
      const transition = document.startViewTransition(() => applyTheme(nextTheme));
      transition.ready.catch(ignoreSkippedTransition);
      transition.updateCallbackDone.finally(() => {
        if (pendingTheme === nextTheme) {
          pendingTheme = null;
        }
      });
      return;
    }
    applyTheme(nextTheme);
  };

  return { theme, toggleTheme };
}
