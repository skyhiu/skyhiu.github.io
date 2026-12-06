import type { ReactNode } from "react";
import { classNames, cssVariables } from "@/lib/css";
import styles from "./StickerIcon.module.css";

export type StickerIconName = "house" | "person" | "code" | "folder" | "envelope";

const iconBox = { x: 0, y: 0, width: 20, height: 20 };
const pourBandCount = 6;
const pourBands = Array.from({ length: pourBandCount }, (_, band) => band);

interface IconParts {
  bodyShape?: string;
  underGlyph?: ReactNode;
  front?: ReactNode;
}

const iconParts: Readonly<Record<StickerIconName, IconParts>> = {
  house: {
    front: <rect className={styles.door} x="8.2" y="11.6" width="3.6" height="6.8" rx="1.3" />,
  },
  person: {
    bodyShape: "#nav-person-body-shape",
    underGlyph: (
      <>
        <use href="#nav-person-head-shape" {...iconBox} className={styles.die} />
        <use href="#nav-person-head-shape" {...iconBox} className={styles.glyph} />
        <ellipse className={styles.eye} cx="8.4" cy="5.6" rx=".65" ry=".9" />
        <ellipse className={styles.eye} cx="11.6" cy="5.6" rx=".65" ry=".9" />
        <path className={styles.smile} d="M7.9 7.3h4.2a2.1 2.1 0 0 1-4.2 0z" />
      </>
    ),
  },
  code: {
    front: (
      <>
        <path className={classNames(styles.bracket, styles.openBracket)} d="M7 7 4.2 10 7 13" />
        <path className={classNames(styles.bracket, styles.closeBracket)} d="m13 7 2.8 3-2.8 3" />
        <path className={classNames(styles.bracket, styles.slash)} d="M11.1 6.2 8.9 13.8" />
      </>
    ),
  },
  folder: {
    front: <path className={classNames(styles.snapLine, styles.folderLip)} d="M1.8 8.6h16.4" />,
  },
  envelope: {
    front: <path className={classNames(styles.snapLine, styles.flap)} d="M3.2 6 10 11.2 16.8 6" />,
  },
};

interface StickerIconProps {
  icon: StickerIconName;
  isActive: boolean;
  isSettled: boolean;
  isPeeking: boolean;
  className?: string;
}

export function StickerIcon({ icon, isActive, isSettled, isPeeking, className }: StickerIconProps) {
  const shape = `#nav-${icon}-shape`;
  const pourId = `nav-${icon}-pour`;
  const parts = iconParts[icon];
  const bodyShape = parts.bodyShape ?? shape;
  return (
    <svg
      className={classNames(
        styles.icon,
        styles[icon],
        isActive && styles.active,
        isSettled && styles.settled,
        isPeeking && styles.peek,
        className,
      )}
      viewBox="-4 -4 28 28"
      aria-hidden="true"
      focusable="false"
      style={cssVariables({ "pour-paint": `url(#${pourId})` })}
    >
      <defs>
        <linearGradient
          id={pourId}
          className={styles.pour}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="18.4"
          x2="0"
          y2="1.6"
        >
          {pourBands.flatMap((band) =>
            [band, band + 1].map((edge) => (
              <stop
                key={`${band}-${edge}`}
                offset={edge / pourBandCount}
                style={cssVariables({ band })}
              />
            )),
          )}
        </linearGradient>
      </defs>
      <use href={shape} {...iconBox} className={styles.kissLine} />
      <use href={shape} {...iconBox} className={styles.kissGap} />
      <g className={styles.peel}>
        <use href={bodyShape} {...iconBox} className={styles.die} />
        {parts.underGlyph}
        <use href={bodyShape} {...iconBox} className={styles.glyph} />
        {parts.front}
      </g>
    </svg>
  );
}
