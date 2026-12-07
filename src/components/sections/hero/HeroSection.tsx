import { EmojiSticker, type EmojiName } from "@/components/stickers/EmojiSticker";
import { WindowSticker } from "@/components/stickers/WindowSticker";
import { ActionLink } from "@/components/ui/ActionLink";
import { WaveLetters } from "@/components/ui/WaveLetters";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/locales";
import { classNames, cssVariables } from "@/lib/css";
import { inkOffsetOf } from "@/lib/ink-offsets";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./HeroSection.module.css";

type Breakpoint = "compact" | "wide" | "tall" | "tablet";

interface SpotPlacement {
  x: number;
  y: number;
  size: number;
}

interface PhotoSpot extends SpotPlacement {
  id: string;
}

interface TabletPlacement {
  x: number;
  y: number;
}

interface TiltedSpot extends PhotoSpot {
  tilt: number;
  tablet?: TabletPlacement;
}

interface BreakpointSpot extends TiltedSpot {
  shownOn?: readonly Breakpoint[];
}

interface PhotoStickerSpot extends BreakpointSpot {
  emoji: EmojiName;
}

interface IntroductionMetrics {
  nameLineEm: number;
  nameWideEm: number;
  roleEm: number;
}

const introductionMetrics: Readonly<Record<Locale, IntroductionMetrics>> = {
  id: { nameLineEm: 5.181, nameWideEm: 3.359, roleEm: 9.087 },
  en: { nameLineEm: 5.853, nameWideEm: 2.873, roleEm: 6.885 },
};

const widestNameEm = Math.max(
  ...Object.values(introductionMetrics).map((metrics) => metrics.nameWideEm),
);

const photoStickerSpots: readonly PhotoStickerSpot[] = [
  {
    id: "compact-cornet",
    emoji: "cornet",
    x: 0.24,
    y: 0.06,
    tablet: { x: 0.16, y: 0.05 },
    size: 0.17,
    tilt: 14,
    shownOn: ["compact"],
  },
  {
    id: "wide-cornet",
    emoji: "cornet",
    x: 0.14,
    y: 0.065,
    size: 0.19,
    tilt: 14,
    shownOn: ["wide"],
  },
  {
    id: "compact-sparkles",
    emoji: "sparkles",
    x: 0.11,
    y: 0.24,
    tablet: { x: -0.055, y: 0.2 },
    size: 0.13,
    tilt: 12,
    shownOn: ["compact"],
  },
  {
    id: "crown-heart",
    emoji: "heart",
    x: 0.68,
    y: -0.03,
    size: 0.12,
    tilt: 12,
    shownOn: ["wide", "tall"],
  },
  {
    id: "large-star",
    emoji: "star",
    x: 0.86,
    y: 0.08,
    tablet: { x: 0.95, y: 0.06 },
    size: 0.18,
    tilt: -10,
  },
  { id: "small-star", emoji: "star", x: 0.92, y: 0.695, size: 0.11, tilt: 14 },
  {
    id: "wide-sparkles",
    emoji: "sparkles",
    x: 0.03,
    y: 0.92,
    tablet: { x: 1.07, y: 0.55 },
    size: 0.15,
    tilt: -12,
    shownOn: ["wide", "tablet"],
  },
];

const cornerWashiSpots: readonly BreakpointSpot[] = [
  { id: "compact-washi", x: 0.83, y: 0.965, size: 0.2, tilt: -50, shownOn: ["compact"] },
  { id: "wide-washi", x: 0.9, y: 0.965, size: 0.26, tilt: -38, shownOn: ["wide"] },
];

const fingertipEmphasis = {
  x: 0.047,
  y: 0.385,
  size: 0.16,
  wideSize: 0.22,
};

const emphasisStrokes = [
  "M-11.3 -4Q-17.6 -5.4-23.6 -8.3",
  "M-7 -9.8Q-10.4 -15.4-14.6 -20.3",
  "M-0.1 -12Q0.7 -18.6-0.3 -25",
] as const;

const twinkleSpots: readonly PhotoSpot[] = [
  { id: "left-of-ahoge", x: 0.4, y: 0.09, size: 0.06 },
  { id: "right-of-ahoge", x: 0.66, y: 0.035, size: 0.09 },
  { id: "above-forehead", x: 0.3, y: 0.04, size: 0.09 },
  { id: "beside-crown", x: 0.72, y: 0.1, size: 0.06 },
  { id: "above-hair", x: 0.25, y: 0.15, size: 0.09 },
];

function spotVariables({ x, y, size }: SpotPlacement, index: number) {
  return { "spot-x": x, "spot-y": y, "spot-size": size, "stagger-index": index };
}

function tiltedSpotVariables(spot: TiltedSpot, index: number): Record<string, number> {
  const variables: Record<string, number> = {
    ...spotVariables(spot, index),
    "spot-tilt": spot.tilt,
  };
  if (spot.tablet) {
    variables["spot-x-tablet"] = spot.tablet.x;
    variables["spot-y-tablet"] = spot.tablet.y;
  }
  return variables;
}

function inkOffsetVariables(text: string) {
  return cssVariables({ "ink-offset": inkOffsetOf(text) });
}

const breakpointClass: Record<Breakpoint, string | undefined> = {
  compact: styles.compactOnly,
  wide: styles.wideOnly,
  tall: styles.tallOnly,
  tablet: styles.tabletOnly,
};

function breakpointClasses(spot: BreakpointSpot) {
  return (spot.shownOn ?? []).map((breakpoint) => breakpointClass[breakpoint]);
}

export function HeroSection({ locale, dictionary }: LocalizedContentProps) {
  const copy = dictionary.hero;
  const metrics = introductionMetrics[locale];
  return (
    <section
      id="home"
      aria-label={dictionary.navigation.home}
      className={styles.hero}
      data-idle-stage=""
      style={cssVariables({
        "name-line-em": metrics.nameLineEm,
        "widest-name-em": widestNameEm,
        "role-em": metrics.roleEm,
      })}
    >
      <div className={styles.copy}>
        <h1 id="home-heading" tabIndex={-1} className={styles.introduction}>
          <span className={classNames(styles.line, styles.nameLine)} data-wave="press">
            <span className={styles.phrase} style={inkOffsetVariables(copy.greeting)}>
              <WaveLetters parts={[{ text: copy.greeting }]} firstLetterIndex={0} />
            </span>{" "}
            <span className={styles.phrase} style={inkOffsetVariables(copy.introLead)}>
              <WaveLetters
                firstLetterIndex={[...copy.greeting].length + 1}
                parts={[
                  { text: `${copy.introLead} ` },
                  { text: profile.nickname, className: styles.warm },
                  { text: "." },
                ]}
              />
            </span>
          </span>{" "}
          <span
            className={classNames(styles.line, styles.roleLine)}
            style={inkOffsetVariables(copy.titleLead)}
            data-wave="press"
          >
            <WaveLetters
              parts={[
                { text: `${copy.titleLead} ` },
                { text: copy.titleKey, className: styles.cool },
                { text: "." },
              ]}
            />
          </span>
        </h1>
        <div className={styles.ctaSlot}>
          <ActionLink href="#projects">{copy.cta}</ActionLink>
        </div>
      </div>
      <div className={styles.stage}>
        <div className={styles.photo}>
          <WindowSticker
            alt={copy.photoAlt}
            accent={
              <svg
                className={styles.emphasis}
                style={cssVariables({
                  ...spotVariables(fingertipEmphasis, 0),
                  "spot-size-wide": fingertipEmphasis.wideSize,
                })}
                viewBox="-40 -40 80 80"
                aria-hidden="true"
                focusable="false"
              >
                {emphasisStrokes.map((stroke) => (
                  <path key={stroke} d={stroke} />
                ))}
              </svg>
            }
          />
          {twinkleSpots.map((spot, index) => (
            <EmojiSticker
              key={spot.id}
              name="twinkle"
              className={styles.twinkle}
              style={cssVariables(spotVariables(spot, index))}
            />
          ))}
          {photoStickerSpots.map((spot, index) => (
            <EmojiSticker
              key={spot.id}
              name={spot.emoji}
              className={classNames(styles.spot, ...breakpointClasses(spot))}
              style={cssVariables(tiltedSpotVariables(spot, index))}
            />
          ))}
          {cornerWashiSpots.map((spot) => (
            <span
              key={spot.id}
              className={classNames(styles.washi, ...breakpointClasses(spot))}
              style={cssVariables(tiltedSpotVariables(spot, photoStickerSpots.length))}
              aria-hidden="true"
            >
              <span className={styles.tape} data-toy="squish" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
