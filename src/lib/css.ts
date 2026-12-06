import type { CSSProperties } from "react";

export function classNames(...names: ReadonlyArray<string | false | undefined>): string {
  return names.filter(Boolean).join(" ");
}

export function cssVariables(values: Readonly<Record<string, string | number>>): CSSProperties {
  return Object.fromEntries(Object.entries(values).map(([name, value]) => [`--${name}`, value]));
}

export function readToken(element: Element, name: string): string {
  return getComputedStyle(element).getPropertyValue(name).trim();
}

export function readNumber(element: Element, name: string): number {
  return parseFloat(readToken(element, name));
}

export function readDuration(element: Element, name: string): number {
  const value = readToken(element, name);
  return value.endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
}

export function prefersReducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
