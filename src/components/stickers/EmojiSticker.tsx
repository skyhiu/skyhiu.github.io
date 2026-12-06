import type { CSSProperties } from "react";
import { classNames } from "@/lib/css";
import styles from "./EmojiSticker.module.css";

export type EmojiName =
  "cornet" | "sparkles" | "star" | "heart" | "twinkle" | "controller" | "pencil" | "book";

interface EmojiStickerProps {
  name: EmojiName;
  className?: string;
  style?: CSSProperties;
  isPinned?: boolean;
  isToy?: boolean;
}

export function EmojiSticker({
  name,
  className,
  style,
  isPinned = false,
  isToy = true,
}: EmojiStickerProps) {
  const symbol = `#emoji-${name}`;
  return (
    <span className={classNames(styles.spot, className)} style={style} aria-hidden="true">
      <svg
        className={styles.sticker}
        viewBox="-3 -3 38 38"
        focusable="false"
        data-toy={isToy ? "sticker" : undefined}
        data-pinned={isPinned ? "" : undefined}
      >
        <use href={symbol} width="32" height="32" className={styles.die} />
        <use href={symbol} width="32" height="32" />
      </svg>
    </span>
  );
}
