import { EmojiSticker, type EmojiName } from "@/components/stickers/EmojiSticker";
import { HopText } from "@/components/ui/HopText";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { profile } from "@/content/profile";
import { classNames, cssVariables } from "@/lib/css";
import { DizzyFigure } from "./DizzyFigure";
import { Section } from "../Section";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./AboutSection.module.css";

const hobbyStickers: ReadonlyArray<{ emoji: EmojiName; tilt: number }> = [
  { emoji: "pencil", tilt: -12 },
  { emoji: "book", tilt: 0 },
  { emoji: "controller", tilt: 10 },
];

const journeyMarkers: ReadonlyArray<{ emoji: EmojiName; tilt: number }> = [
  { emoji: "twinkle", tilt: -12 },
  { emoji: "star", tilt: 10 },
];

export function AboutSection({ locale, dictionary }: LocalizedContentProps) {
  const copy = dictionary.about;
  const nameWords = profile.nameWords.map((word) => ({
    text: word,
    className: word === profile.nickname ? styles.nickname : undefined,
  }));
  return (
    <Section
      id="about"
      heading={copy.heading}
      sticker="heart"
      className={styles.about}
      headingClassName={styles.heading}
    >
      <div className={styles.stage}>
        <div className={styles.intro}>
          <DizzyFigure className={styles.figure}>
            <div className={styles.rise}>
              <div className={styles.peek}>
                <ResponsiveImage
                  name="konata-meja"
                  widths={[640, 1249]}
                  width={1249}
                  height={1260}
                  sizes="(min-width: 64rem) 50vw, 100vw"
                  alt=""
                  className={styles.figureImage}
                />
              </div>
            </div>
            <EmojiSticker name="sparkles" className={classNames(styles.orbit, styles.orbitLeft)} />
            <EmojiSticker name="twinkle" className={classNames(styles.orbit, styles.orbitBack)} />
            <EmojiSticker name="star" className={classNames(styles.orbit, styles.orbitRight)} />
          </DizzyFigure>
          <RevealBlock className={styles.nameReveal}>
            <p className={classNames(styles.tape, styles.nameTape)}>
              <span className={styles.tapeText}>
                <HopText words={nameWords} wordClassName={styles.nameWord} />
              </span>
            </p>
          </RevealBlock>
        </div>
        <dl className={styles.interview}>
          <RevealBlock className={styles.exchange}>
            <dt className={classNames(styles.tape, styles.question)}>
              <span className={styles.tapeText}>{copy.roleHeading}</span>
            </dt>
            <dd className={styles.answer}>
              {profile.role[locale]}
              <span className={styles.hobbies}>
                {hobbyStickers.map((sticker, index) => (
                  <EmojiSticker
                    key={sticker.emoji}
                    name={sticker.emoji}
                    className={styles.popSticker}
                    style={cssVariables({ tilt: sticker.tilt, "stagger-index": index })}
                  />
                ))}
              </span>
            </dd>
          </RevealBlock>
          <RevealBlock className={styles.exchange}>
            <dt className={classNames(styles.tape, styles.question)}>
              <span className={styles.tapeText}>{copy.educationHeading}</span>
            </dt>
            <dd className={styles.answer}>
              <ol className={styles.journey}>
                {profile.education.map((school, index) => {
                  const marker = journeyMarkers[index % journeyMarkers.length];
                  return (
                    <li key={school.institution.id} className={styles.journeyStop}>
                      <EmojiSticker
                        name={marker.emoji}
                        className={classNames(styles.popSticker, styles.journeyMarker)}
                        isPinned
                        style={cssVariables({
                          tilt: marker.tilt,
                          "stagger-index": index,
                        })}
                      />
                      <span className={styles.journeyYears}>{school.years[locale]}</span>{" "}
                      <span>{school.institution[locale]}</span>{" "}
                      <span>{school.program[locale]}</span>
                    </li>
                  );
                })}
              </ol>
            </dd>
          </RevealBlock>
        </dl>
      </div>
    </Section>
  );
}
