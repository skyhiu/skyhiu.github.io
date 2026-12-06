"use client";

import { useEffect } from "react";
import { prefersReducedMotion, readDuration, readNumber } from "@/lib/css";
import { onPageWake } from "@/lib/page-rest";

const longestFrameGap = 100;

function smoothStep(value: number) {
  return value * value * (3 - 2 * value);
}

function moveToward(value: number, target: number, step: number) {
  return target > value ? Math.min(target, value + step) : Math.max(target, value - step);
}

function runIdleStage(stage: HTMLElement) {
  const cycle = readDuration(stage, "--idle-cycle");
  const fade = readDuration(stage, "--idle-fade");
  const wakeDelay = readDuration(stage, "--idle-start");
  const playLength = cycle * readNumber(stage, "--idle-rounds") - fade;
  let firstSeenAt: number | null = null;
  let wokeAt: number | null = null;
  let pokedAt: number | null = null;
  let strength = 0;
  let clock = 0;
  let lastFrameAt = 0;
  let frame = 0;
  let isHovered = false;
  let isVisible = true;

  const sinceWake = (pageTime: number) =>
    firstSeenAt === null || wokeAt === null
      ? -1
      : pageTime - Math.max(firstSeenAt, wokeAt) - wakeDelay;

  const isWithinPlay = (elapsed: number) => elapsed >= 0 && elapsed < playLength;

  const isCountingDown = (pageTime: number) =>
    firstSeenAt !== null && wokeAt !== null && sinceWake(pageTime) < 0;

  const wantsMotion = (pageTime: number) =>
    isHovered ||
    isWithinPlay(sinceWake(pageTime)) ||
    (pokedAt !== null && isWithinPlay(pageTime - pokedAt));

  const paint = () => {
    const eased = smoothStep(strength);
    const angle = (clock / cycle) * Math.PI * 2;
    stage.style.setProperty("--idle-swing", (eased * Math.sin(angle)).toFixed(4));
    stage.style.setProperty("--idle-swell", ((eased * (1 - Math.cos(angle))) / 2).toFixed(4));
  };

  const tick = (pageTime: number) => {
    const elapsed = lastFrameAt ? Math.min(pageTime - lastFrameAt, longestFrameGap) : 0;
    lastFrameAt = pageTime;
    const target = wantsMotion(pageTime) ? 1 : 0;
    strength = moveToward(strength, target, elapsed / fade);
    if (strength > 0) {
      clock += elapsed;
    }
    paint();
    if (isVisible && (strength > 0 || target > 0 || isCountingDown(pageTime))) {
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
      lastFrameAt = 0;
    }
  };

  const ensureTicking = () => {
    if (!frame && isVisible) {
      frame = requestAnimationFrame(tick);
    }
  };

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      isHovered = true;
      ensureTicking();
    }
  };

  const onPointerLeave = () => {
    isHovered = false;
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.target instanceof Element && event.target.closest("[data-toy]")) {
      pokedAt = performance.now();
      ensureTicking();
    }
  };

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && firstSeenAt === null) {
      firstSeenAt = performance.now();
    }
    if (isVisible) {
      ensureTicking();
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrameAt = 0;
    }
  });

  const stopWaitingForWake = onPageWake(() => {
    wokeAt = performance.now();
    ensureTicking();
  });

  stage.addEventListener("pointerenter", onPointerEnter);
  stage.addEventListener("pointerleave", onPointerLeave);
  stage.addEventListener("pointerdown", onPointerDown);
  observer.observe(stage);
  ensureTicking();

  return () => {
    stopWaitingForWake();
    cancelAnimationFrame(frame);
    observer.disconnect();
    stage.removeEventListener("pointerenter", onPointerEnter);
    stage.removeEventListener("pointerleave", onPointerLeave);
    stage.removeEventListener("pointerdown", onPointerDown);
  };
}

export function IdleMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }
    const stops = [...document.querySelectorAll<HTMLElement>("[data-idle-stage]")].map(
      runIdleStage,
    );
    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}
