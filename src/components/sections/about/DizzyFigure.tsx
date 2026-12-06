"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { readDuration } from "@/lib/css";

const spinningRate = 1;
const stoppedRate = 0;

interface DizzyFigureProps {
  className: string;
  children: ReactNode;
}

function rampPlayback(motions: Animation[], targetRate: number, duration: number) {
  const startRates = motions.map((motion) => motion.playbackRate);
  const startTime = performance.now();
  let frame = 0;
  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    motions.forEach((motion, index) => {
      motion.playbackRate = startRates[index] + (targetRate - startRates[index]) * eased;
    });
    if (progress < 1) {
      frame = requestAnimationFrame(step);
    }
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}

export function DizzyFigure({ className, children }: DizzyFigureProps) {
  const figureRef = useRef<HTMLDivElement>(null);
  const cancelRampRef = useRef<(() => void) | null>(null);

  const rampSpin = (event: PointerEvent<HTMLDivElement>, targetRate: number) => {
    const figure = figureRef.current;
    if (event.pointerType !== "mouse" || !figure) {
      return;
    }
    cancelRampRef.current?.();
    const spins = figure
      .getAnimations({ subtree: true })
      .filter((motion) => motion instanceof CSSAnimation);
    cancelRampRef.current = rampPlayback(
      spins,
      targetRate,
      readDuration(figure, "--peek-fade-duration"),
    );
  };

  return (
    <div
      ref={figureRef}
      className={className}
      onPointerEnter={(event) => rampSpin(event, stoppedRate)}
      onPointerLeave={(event) => rampSpin(event, spinningRate)}
    >
      {children}
    </div>
  );
}
