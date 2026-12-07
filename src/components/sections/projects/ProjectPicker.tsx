"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { EmojiSticker } from "@/components/stickers/EmojiSticker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { profile } from "@/content/profile";
import { useHasHydrated } from "@/hooks/useHasHydrated";
import { projectCategoryNames, type Project } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { cssVariables, prefersReducedMotion, readDuration, readToken } from "@/lib/css";
import { ProjectScreen } from "./ProjectScreen";
import styles from "./ProjectPicker.module.css";

interface ProjectPickerProps {
  projects: readonly Project[];
  locale: Locale;
  copy: Dictionary["projects"];
}

const tabKeySteps: Readonly<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

function hopCard(card: HTMLElement) {
  if (prefersReducedMotion()) {
    return;
  }
  card.getAnimations().forEach((motion) => motion.cancel());
  const tilt = getComputedStyle(card).rotate;
  card.animate(
    [
      { translate: "0 0", rotate: tilt, easing: readToken(card, "--ease-settle") },
      {
        translate: `0 ${readToken(card, "--project-card-hop")}`,
        rotate: `calc(${tilt} * -1)`,
        offset: 0.45,
        easing: readToken(card, "--ease-drop"),
      },
      { translate: "0 0", rotate: tilt },
    ],
    { duration: readDuration(card, "--project-card-hop-duration") },
  );
}

export function ProjectPicker({ projects, locale, copy }: ProjectPickerProps) {
  const hasHydrated = useHasHydrated();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const cardRef = useRef<HTMLSpanElement>(null);
  const pendingScrollIndexRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);
  const projectCount = projects.length;

  const selectProject = (index: number) => {
    if (activeIndexRef.current === index) {
      return;
    }
    activeIndexRef.current = index;
    setActiveIndex(index);
    setHasSwitched(true);
    if (cardRef.current) {
      hopCard(cardRef.current);
    }
  };

  const scrollToProject = (index: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    selectProject(index);
    if (!track || !slide || track.scrollWidth <= track.clientWidth) {
      return;
    }
    const targetLeft =
      slide.offsetLeft - parseFloat(getComputedStyle(track).scrollPaddingInlineStart);
    if (Math.abs(track.scrollLeft - targetLeft) <= 1) {
      return;
    }
    pendingScrollIndexRef.current = index;
    track.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) {
          return;
        }
        const index = slideRefs.current.indexOf(visible.target as HTMLElement);
        const target = pendingScrollIndexRef.current;
        if (target !== null && index !== target) {
          return;
        }
        pendingScrollIndexRef.current = null;
        selectProject(index);
      },
      { root: track, threshold: 0.6 },
    );
    const releaseScrollTarget = () => {
      pendingScrollIndexRef.current = null;
    };
    slideRefs.current.forEach((slide) => slide && observer.observe(slide));
    track.addEventListener("scrollend", releaseScrollTarget);
    track.addEventListener("pointerdown", releaseScrollTarget);
    return () => {
      observer.disconnect();
      track.removeEventListener("scrollend", releaseScrollTarget);
      track.removeEventListener("pointerdown", releaseScrollTarget);
    };
  }, []);

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = tabKeySteps[event.key];
    const target =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? projectCount - 1
          : step
            ? (activeIndex + step + projectCount) % projectCount
            : null;
    if (target === null) {
      return;
    }
    event.preventDefault();
    scrollToProject(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div className={styles.picker} data-switched={hasSwitched || undefined}>
      <span ref={cardRef} className={styles.card} aria-hidden="true">
        <ResponsiveImage
          name="konata-tunjuk-chibi"
          widths={[320, 640]}
          width={640}
          height={788}
          sizes="(min-width: 60rem) 24vw, 34vw"
          alt=""
          className={styles.chibi}
        />
      </span>
      <span className={styles.band} aria-hidden="true" />
      <div ref={trackRef} className={styles.track}>
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={project.id}
              ref={(slide) => {
                slideRefs.current[index] = slide;
              }}
              id={`project-panel-${project.id}`}
              role="tabpanel"
              aria-labelledby={`project-tab-${project.id}`}
              className={styles.slide}
              data-tone={project.category}
              data-active={isActive || undefined}
              inert={hasHydrated && !isActive}
            >
              <div className={styles.stage}>
                <span className={styles.shot}>
                  <ProjectScreen
                    projectId={project.id}
                    copy={copy.screens}
                    className={styles.screen}
                  />
                </span>
                <EmojiSticker name={project.sticker} className={styles.sticker} isToy={false} />
              </div>
              <div className={styles.detail}>
                <div className={styles.title}>
                  <h3 className={styles.name}>
                    <span className="visually-hidden">{project.name}</span>
                    <span aria-hidden="true">
                      {[...project.name].map((letter, letterIndex) => (
                        <span
                          key={letterIndex}
                          className={styles.letter}
                          style={cssVariables({ "letter-index": letterIndex })}
                        >
                          {letter}
                        </span>
                      ))}
                    </span>
                  </h3>
                  <p className={styles.category}>{projectCategoryNames[project.category]}</p>
                </div>
                <p className={styles.pitch}>{project.pitch[locale]}</p>
                <ul className={styles.stack} aria-label={copy.stackLabel}>
                  {project.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <div className={styles.links}>
                  <a
                    href={profile.githubUrl}
                    className={styles.ticket}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.demoLabel}
                    <span className="visually-hidden">, {copy.newTabNote}</span>
                  </a>
                  <a
                    href={profile.githubUrl}
                    className={styles.ticket}
                    data-plain=""
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.repoLabel}
                    <span className="visually-hidden">, {copy.newTabNote}</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {hasHydrated && (
        <div role="tablist" aria-label={copy.indexLabel} className={styles.dots}>
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                ref={(tab) => {
                  tabRefs.current[index] = tab;
                }}
                type="button"
                role="tab"
                id={`project-tab-${project.id}`}
                aria-selected={isActive}
                aria-controls={`project-panel-${project.id}`}
                tabIndex={isActive ? 0 : -1}
                className={styles.dot}
                data-tone={project.category}
                onClick={() => scrollToProject(index)}
                onKeyDown={onTabKey}
              >
                <ProjectScreen projectId={project.id} copy={copy.screens} className={styles.mini} />
                <span className={styles.dotName}>{project.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
