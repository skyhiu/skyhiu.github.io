"use client";

import { useEffect, useState, type RefObject } from "react";

type RevealState = "hidden" | "shown";

const visibleShare = 0.2;

export function useRevealOnView(target: RefObject<Element | null>): RevealState {
  const [state, setState] = useState<RevealState>("hidden");

  useEffect(() => {
    const element = target.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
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
