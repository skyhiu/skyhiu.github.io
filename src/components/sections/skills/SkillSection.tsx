import { EmojiSticker, type EmojiName } from "@/components/stickers/EmojiSticker";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { profile } from "@/content/profile";
import { classNames, cssVariables } from "@/lib/css";
import { Section } from "../Section";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./SkillSection.module.css";

const decorStickers: ReadonlyArray<{ name: EmojiName; place: string }> = [
  { name: "twinkle", place: "cornerTwinkle" },
  { name: "heart", place: "gaspHeart" },
  { name: "sparkles", place: "gasp" },
  { name: "pencil", place: "pencil" },
  { name: "twinkle", place: "endTwinkle" },
];

export function SkillSection({ locale, dictionary }: LocalizedContentProps) {
  return (
    <Section
      id="skills"
      heading={dictionary.skills.heading}
      sticker="star"
      className={styles.skills}
      headingClassName={styles.heading}
      isIdleStage
    >
      <div className={styles.board} aria-hidden="true">
        <ResponsiveImage
          name="konata-skill-kaget"
          widths={[160, 384]}
          width={384}
          height={565}
          sizes="(min-width: 64rem) 1px, 6rem"
          alt=""
          className={styles.surprised}
          toy="squish"
        />
        <ResponsiveImage
          name="konata-skill-pinggang"
          widths={[120, 288]}
          width={288}
          height={512}
          sizes="(min-width: 64rem) 1px, 6rem"
          alt=""
          className={styles.proud}
          toy="squish"
        />
        <span className={styles.thinkerFrame}>
          <ResponsiveImage
            name="konata-skill-mikir"
            widths={[480, 914]}
            width={914}
            height={1362}
            sizes="(min-width: 64rem) 32rem, 1px"
            alt=""
            className={styles.thinker}
            toy="squish"
            canHold={false}
          />
        </span>
        {decorStickers.map((sticker, index) => (
          <EmojiSticker
            key={sticker.place}
            name={sticker.name}
            className={classNames(styles.decor, styles[sticker.place])}
            style={cssVariables({ "stagger-index": index })}
          />
        ))}
      </div>
      <div className={styles.lessons}>
        {profile.skillGroups.map((group, index) => (
          <section
            key={group.id}
            className={styles.lesson}
            style={cssVariables({ "stagger-index": index })}
            aria-labelledby={`skill-${group.id}`}
          >
            <h3 id={`skill-${group.id}`} className={styles.groupName}>
              {group.name[locale]}
            </h3>
            <ul className={styles.skillNames}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
