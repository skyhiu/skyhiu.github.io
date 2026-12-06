"use client";

import { useEffect, useRef, useState } from "react";
import { jiggleSticker, stopJiggle } from "@/components/stickers/sticker-jiggle";
import { StickerIcon } from "@/components/stickers/StickerIcon";
import { WaveLetters } from "@/components/ui/WaveLetters";
import { sectionIds, type NavigationEntry, type SectionId } from "@/content/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { classNames, cssVariables, prefersReducedMotion, readDuration } from "@/lib/css";
import { movePlate, placePlate, plateEdges, slotBox } from "./nav-plate";
import styles from "./SiteNav.module.css";

interface NavigationLink extends NavigationEntry {
  label: string;
}

interface SiteNavProps {
  label: string;
  links: readonly NavigationLink[];
}

function iconIn(slot: HTMLElement) {
  return slot.querySelector("svg");
}

function documentTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function sectionHeading(id: SectionId) {
  return document.getElementById(`${id}-heading`);
}

function landingTop(id: SectionId) {
  const heading = sectionHeading(id);
  if (id === "home" || !heading) {
    return 0;
  }
  return documentTop(heading) - parseFloat(getComputedStyle(heading).scrollMarginTop);
}

export function SiteNav({ label, links }: SiteNavProps) {
  const scrolledId = useActiveSection(sectionIds);
  const [pressedId, setPressedId] = useState<SectionId | null>(null);
  const activeId = pressedId ?? scrolledId;
  const [firstActiveId] = useState(activeId);
  const [hasMoved, setHasMoved] = useState(false);
  const [hoveredId, setHoveredId] = useState<SectionId | null>(null);
  const [focusedId, setFocusedId] = useState<SectionId | null>(null);
  const stripRef = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLSpanElement>(null);
  const plateSectionId = useRef<SectionId | null>(null);
  const plateMotions = useRef<Animation[]>([]);
  const activeIndex = links.findIndex((link) => link.id === activeId);

  if (!hasMoved && activeId !== firstActiveId) {
    setHasMoved(true);
  }

  useEffect(() => {
    const strip = stripRef.current;
    const plate = plateRef.current;
    const slot = strip?.querySelector<HTMLElement>(`[data-section="${activeId}"]`);
    if (!strip || !plate || !slot) {
      return;
    }
    const shouldSlide =
      plateSectionId.current !== null &&
      plateSectionId.current !== activeId &&
      !prefersReducedMotion();
    const from = plateEdges(plate);
    const to = slotBox(strip, slot);
    plateSectionId.current = activeId;
    placePlate(strip, to);
    plateMotions.current.forEach((motion) => motion.cancel());
    plateMotions.current = shouldSlide ? movePlate(strip, plate, from, to) : [];
    const icon = iconIn(slot);
    if (icon) {
      stopJiggle(icon);
    }
    const observer = new ResizeObserver(() => placePlate(strip, slotBox(strip, slot)));
    strip.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [activeId]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) {
      return;
    }
    const updateFloat = () => {
      const share = Math.min(1, Math.max(0, window.scrollY / strip.offsetHeight));
      strip.style.setProperty("--float", String(share));
    };
    updateFloat();
    window.addEventListener("scroll", updateFloat, { passive: true });
    window.addEventListener("resize", updateFloat);
    return () => {
      window.removeEventListener("scroll", updateFloat);
      window.removeEventListener("resize", updateFloat);
    };
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!pressedId || !strip) {
      return;
    }
    const settleTime = readDuration(strip, "--scroll-settle");
    let timer = window.setTimeout(() => setPressedId(null), settleTime);
    const waitForStillness = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setPressedId(null), settleTime);
    };
    window.addEventListener("scroll", waitForStillness, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", waitForStillness);
    };
  }, [pressedId]);

  function travelTo(id: SectionId) {
    setPressedId(id);
    window.scrollTo({
      top: landingTop(id),
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
    history.replaceState(null, "", `#${id}`);
    sectionHeading(id)?.focus({ preventScroll: true });
  }

  function jiggleIcon(slot: HTMLElement, isCurrent: boolean) {
    const icon = iconIn(slot);
    if (icon && !isCurrent && !prefersReducedMotion()) {
      jiggleSticker(icon);
    }
  }

  return (
    <nav ref={stripRef} aria-label={label} className={styles.strip} data-active={activeId}>
      <span ref={plateRef} className={styles.plate} aria-hidden="true" />
      {links.map((link, index) => {
        const isCurrent = link.id === activeId;
        return (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={styles.slot}
            data-section={link.id}
            data-toy="press"
            data-wave=""
            style={cssVariables({ "stagger-index": index, look: Math.sign(activeIndex - index) })}
            aria-current={isCurrent ? "location" : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setHoveredId(link.id);
                jiggleIcon(event.currentTarget, isCurrent);
              }
            }}
            onClick={(event) => {
              event.preventDefault();
              travelTo(link.id);
            }}
            onPointerLeave={() => setHoveredId(null)}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) {
                setFocusedId(link.id);
                jiggleIcon(event.currentTarget, isCurrent);
              }
            }}
            onBlur={() => setFocusedId(null)}
          >
            <StickerIcon
              icon={link.icon}
              isActive={isCurrent}
              isSettled={isCurrent && !hasMoved}
              isPeeking={!isCurrent && (link.id === hoveredId || link.id === focusedId)}
              className={styles.icon}
            />
            <span className={classNames(styles.label, "display")}>
              <WaveLetters parts={[{ text: link.label }]} />
            </span>
          </a>
        );
      })}
    </nav>
  );
}
