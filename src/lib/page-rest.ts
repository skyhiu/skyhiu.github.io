export const pageWakeEvent = "pagewake";

const wakeDistance = 8;

function restUntilVisitorActs(eventName: string, distance: number) {
  const root = document.documentElement;
  const wakeEvents = ["pointerdown", "keydown", "wheel", "touchstart"];
  let travelled = 0;

  function stopListening() {
    removeEventListener("pointermove", measureMove);
    wakeEvents.forEach((name) => removeEventListener(name, wake));
  }

  function wake() {
    stopListening();
    delete root.dataset.resting;
    dispatchEvent(new Event(eventName));
  }

  function measureMove(event: PointerEvent) {
    travelled += Math.abs(event.movementX) + Math.abs(event.movementY);
    if (travelled > distance) {
      wake();
    }
  }

  root.dataset.resting = "";
  addEventListener("pointermove", measureMove);
  wakeEvents.forEach((name) => addEventListener(name, wake, { passive: true }));
}

export const restBootScript = `(${restUntilVisitorActs})(${JSON.stringify(pageWakeEvent)}, ${wakeDistance})`;

function isPageResting(): boolean {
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
