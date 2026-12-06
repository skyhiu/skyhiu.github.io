"use client";

import { useRef, type ReactNode } from "react";
import { useRevealOnView } from "@/hooks/useRevealOnView";

interface RevealBlockProps {
  className?: string;
  children?: ReactNode;
}

export function RevealBlock({ className, children }: RevealBlockProps) {
  const blockRef = useRef<HTMLDivElement>(null);
  const revealState = useRevealOnView(blockRef);
  return (
    <div ref={blockRef} className={className} data-reveal={revealState}>
      {children}
    </div>
  );
}
