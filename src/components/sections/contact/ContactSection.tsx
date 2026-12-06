import { profile } from "@/content/profile";
import { ContactScene } from "./ContactScene";
import { Section } from "../Section";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./ContactSection.module.css";

export function ContactSection({ dictionary }: LocalizedContentProps) {
  const copy = dictionary.contact;
  return (
    <Section
      id="contact"
      heading={copy.heading}
      sticker="cornet"
      className={styles.contact}
      headingClassName={styles.heading}
    >
      <ContactScene copy={copy} email={profile.email} githubUrl={profile.githubUrl} />
    </Section>
  );
}
