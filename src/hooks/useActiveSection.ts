"use client";

import { useEffect, useState } from "react";

function sectionAtViewportMiddle<SectionId extends string>(
  sectionIds: readonly SectionId[],
): SectionId {
  const root = document.documentElement;
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 1) {
    return sectionIds[sectionIds.length - 1];
  }
  const middle = window.innerHeight / 2;
  return sectionIds.reduce((current, id) => {
    const section = document.getElementById(id);
    return section && section.getBoundingClientRect().top <= middle ? id : current;
  }, sectionIds[0]);
}

export function useActiveSection<SectionId extends string>(
  sectionIds: readonly SectionId[],
): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(sectionAtViewportMiddle(sectionIds));
    };
    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sectionIds]);

  return activeId;
}
