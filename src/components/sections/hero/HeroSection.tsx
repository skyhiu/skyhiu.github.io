import { EmojiSticker, type EmojiName } from "@/components/stickers/EmojiSticker";
import { WindowSticker } from "@/components/stickers/WindowSticker";
import { ActionLink } from "@/components/ui/ActionLink";
import { HopText } from "@/components/ui/HopText";
import { WaveLetters } from "@/components/ui/WaveLetters";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/locales";
import { classNames, cssVariables } from "@/lib/css";
import { inkOffsetOf } from "@/lib/ink-offsets";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./HeroSection.module.css";

type Breakpoint = "compact" | "wide";

interface SpotPlacement {
  x: number;
  y: number;
  size: number;
}

interface PhotoSpot extends SpotPlacement {
  id: string;
}

interface TiltedSpot extends PhotoSpot {
  tilt: number;
}

interface BreakpointSpot extends TiltedSpot {
  onlyOn?: Breakpoint;
}

interface PhotoStickerSpot extends BreakpointSpot {
  emoji: EmojiName;
}

interface GreetingMetrics {
  lineEm: number;
  wordEm: number;
  lines: number;
  pairEm: number;
}

const greetingMetrics: Readonly<Record<Locale, GreetingMetrics>> = {
  id: { lineEm: 5.38, wordEm: 2.669, lines: 2, pairEm: 9.087 },
  en: { lineEm: 5.691, wordEm: 2.998, lines: 2, pairEm: 6.885 },
};

const greetingWordTones = [styles.warm, styles.cool] as const;

const photoStickerSpots: readonly PhotoStickerSpot[] = [
  {
    id: "compact-cornet",
    emoji: "cornet",
    x: 0.24,
    y: 0.06,
    size: 0.17,
    tilt: 14,
    onlyOn: "compact",
  },
  { id: "wide-cornet", emoji: "cornet", x: 0.14, y: 0.065, size: 0.19, tilt: 14, onlyOn: "wide" },
  { id: "sparkles", emoji: "sparkles", x: 0.125, y: 0.27, size: 0.13, tilt: 12, onlyOn: "compact" },
  { id: "crown-heart", emoji: "heart", x: 0.68, y: -0.03, size: 0.12, tilt: 12, onlyOn: "wide" },
  { id: "large-star", emoji: "star", x: 0.86, y: 0.08, size: 0.18, tilt: -10 },
  { id: "small-star", emoji: "star", x: 0.862, y: 0.695, size: 0.11, tilt: 14 },
  {
    id: "controller",
    emoji: "controller",
    x: 0.02,
    y: 0.92,
    size: 0.17,
    tilt: -16,
    onlyOn: "wide",
  },
];

const cornerWashiSpots: readonly BreakpointSpot[] = [
  { id: "compact-washi", x: 0.83, y: 0.965, size: 0.2, tilt: -50, onlyOn: "compact" },
  { id: "wide-washi", x: 0.9, y: 0.965, size: 0.26, tilt: -38, onlyOn: "wide" },
];

const fingertipEmphasis = {
  x: 0.047,
  y: 0.4,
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

function tiltedSpotVariables(spot: TiltedSpot, index: number) {
  return { ...spotVariables(spot, index), "spot-tilt": spot.tilt };
}

function inkOffsetVariables(text: string) {
  return cssVariables({ "ink-offset": inkOffsetOf(text) });
}

const breakpointClass: Record<Breakpoint, string | undefined> = {
  compact: styles.compactOnly,
  wide: styles.wideOnly,
};

export function HeroSection({ locale, dictionary }: LocalizedContentProps) {
  const copy = dictionary.hero;
  const metrics = greetingMetrics[locale];
  const greetingWords = copy.greeting.map((text, index) => ({
    text,
    className: greetingWordTones[index],
  }));
  return (
    <section
      id="home"
      aria-label={dictionary.navigation.home}
      className={styles.hero}
      data-idle-stage=""
      style={cssVariables({
        "greeting-line-em": metrics.lineEm,
        "greeting-word-em": metrics.wordEm,
        "greeting-lines": metrics.lines,
        "pair-em": metrics.pairEm,
      })}
    >
      <div className={styles.copy}>
        <p className={styles.greeting}>
          <HopText words={greetingWords} wordClassName={styles.greetingWord} playsIntro />
        </p>
        <h1 id="home-heading" tabIndex={-1} className={styles.introduction}>
          <span
            className={styles.line}
            style={inkOffsetVariables(copy.introLead)}
            data-wave="press"
          >
            <WaveLetters
              parts={[
                { text: `${copy.introLead} ` },
                { text: profile.nickname, className: styles.warm },
                { text: "." },
              ]}
            />
          </span>{" "}
          <span
            className={styles.line}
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
              className={classNames(styles.spot, spot.onlyOn && breakpointClass[spot.onlyOn])}
              style={cssVariables(tiltedSpotVariables(spot, index))}
            />
          ))}
          {cornerWashiSpots.map((spot) => (
            <span
              key={spot.id}
              className={classNames(styles.washi, spot.onlyOn && breakpointClass[spot.onlyOn])}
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
