"use client";

import { useRef, type ReactNode } from "react";
import { EmojiSticker, type EmojiName } from "@/components/stickers/EmojiSticker";
import { HopText } from "@/components/ui/HopText";
import type { SectionId } from "@/content/navigation";
import { useRevealOnView } from "@/hooks/useRevealOnView";
import { classNames } from "@/lib/css";
import styles from "./Section.module.css";

interface SectionProps {
  id: SectionId;
  heading: string;
  sticker: EmojiName;
  className?: string;
  headingClassName?: string;
  isIdleStage?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  heading,
  sticker,
  className,
  headingClassName,
  isIdleStage = false,
  children,
}: SectionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const revealState = useRevealOnView(headingRef);
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-reveal={revealState}
      data-sheet=""
      data-idle-stage={isIdleStage ? "" : undefined}
      className={classNames(styles.section, className)}
    >
      <h2
        ref={headingRef}
        id={headingId}
        tabIndex={-1}
        className={classNames(styles.heading, headingClassName)}
      >
        <HopText words={[{ text: heading }]} wordClassName={styles.headingWord} />
        <EmojiSticker name={sticker} className={styles.headingSticker} />
      </h2>
      {children}
    </section>
  );
}
