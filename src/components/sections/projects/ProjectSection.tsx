import { projects } from "@/content/projects";
import { ProjectPicker } from "./ProjectPicker";
import { Section } from "../Section";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import styles from "./ProjectSection.module.css";

export function ProjectSection({ locale, dictionary }: LocalizedContentProps) {
  return (
    <Section
      id="projects"
      heading={dictionary.projects.heading}
      sticker="sparkles"
      className={styles.projects}
      isIdleStage
    >
      <ProjectPicker projects={projects} locale={locale} copy={dictionary.projects} />
    </Section>
  );
}
