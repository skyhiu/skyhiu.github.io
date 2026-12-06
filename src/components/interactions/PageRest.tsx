"use client";

import { useEffect } from "react";
import { isPageResting, pageWakeEvent } from "@/lib/page-rest";

const wakeDistance = 8;
const wakeEvents = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

export function PageRest() {
  useEffect(() => {
    if (!isPageResting()) {
      return;
    }
    let travelled = 0;

    const wake = () => {
      stopListening();
      delete document.documentElement.dataset.resting;
      window.dispatchEvent(new Event(pageWakeEvent));
    };

    const measureMove = (event: PointerEvent) => {
      travelled += Math.abs(event.movementX) + Math.abs(event.movementY);
      if (travelled > wakeDistance) {
        wake();
      }
    };

    const stopListening = () => {
      window.removeEventListener("pointermove", measureMove);
      wakeEvents.forEach((name) => window.removeEventListener(name, wake));
    };

    window.addEventListener("pointermove", measureMove);
    wakeEvents.forEach((name) => window.addEventListener(name, wake, { passive: true }));
    return stopListening;
  }, []);

  return null;
}
