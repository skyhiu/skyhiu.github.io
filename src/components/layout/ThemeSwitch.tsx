"use client";

import { useTheme } from "@/hooks/useTheme";
import styles from "./ThemeSwitch.module.css";

export function ThemeSwitch({ label }: { label: string }) {
  const { theme, toggleTheme } = useTheme();
  if (theme === null) {
    return null;
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      className={styles.switch}
      onClick={toggleTheme}
      data-toy="press"
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob}>
          <svg className={styles.face} viewBox="0 0 32 32" focusable="false">
            <circle className={styles.bite} cx="25" cy="8" r="11" />
            <circle className={styles.ring} cx="16" cy="16" r="14.5" />
          </svg>
        </span>
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
