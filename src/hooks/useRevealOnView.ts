"use client";

import { useEffect, useState, type RefObject } from "react";

type RevealState = "hidden" | "shown";

const visibleShare = 0.2;

export function useRevealOnView(target: RefObject<Element | null>): RevealState | undefined {
  const [state, setState] = useState<RevealState>();

  useEffect(() => {
    const element = target.current;
    if (!element) {
      return;
    }
    let isFirstReport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isAlreadyOnScreen = entry.boundingClientRect.top < window.innerHeight;
        if (isFirstReport && isAlreadyOnScreen) {
          observer.disconnect();
          return;
        }
        if (isFirstReport) {
          setState("hidden");
        } else if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
        isFirstReport = false;
      },
      {
        threshold: visibleShare,
        rootMargin: `${document.documentElement.scrollHeight}px 0px 0px 0px`,
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);

  return state;
}
