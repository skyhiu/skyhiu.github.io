export const pageWakeEvent = "pagewake";

export const restBootScript = `document.documentElement.dataset.resting=""`;

export function isPageResting(): boolean {
  return document.documentElement.hasAttribute("data-resting");
}

export function onPageWake(callback: () => void): () => void {
  if (!isPageResting()) {
    callback();
    return () => undefined;
  }
  window.addEventListener(pageWakeEvent, callback, { once: true });
  return () => window.removeEventListener(pageWakeEvent, callback);
}
