"use client";

import { useRef } from "react";
import type { LocalizedContentProps } from "@/i18n/dictionaries";
import { HopText } from "@/components/ui/HopText";
import { profile } from "@/content/profile";
import { useRevealOnView } from "@/hooks/useRevealOnView";
import type { Locale } from "@/i18n/locales";
import { cssVariables } from "@/lib/css";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";
import styles from "./SiteFooter.module.css";

const signOffWidthEm: Readonly<Record<Locale, number>> = { id: 4.751, en: 3.994 };

const signOffTones = [undefined, styles.warmLine] as const;

interface SiteFooterProps extends LocalizedContentProps {
  year: number;
}

export function SiteFooter({ locale, dictionary, year }: SiteFooterProps) {
  const signOffRef = useRef<HTMLParagraphElement>(null);
  const revealState = useRevealOnView(signOffRef);
  const copy = dictionary.footer;
  const signOffWords = copy.signOff.map((text, index) => ({
    text,
    className: signOffTones[index],
  }));
  const copyright = copy.copyright
    .replace("{year}", String(year))
    .replace("{name}", profile.fullName);
  return (
    <footer
      data-reveal={revealState}
      data-sheet=""
      className={styles.footer}
      style={cssVariables({ "sign-off-em": signOffWidthEm[locale] })}
    >
      <div className={styles.closing}>
        <p ref={signOffRef} className={styles.signOff}>
          <HopText words={signOffWords} wordClassName={styles.signOffLine} />
        </p>
      </div>
      <div className={styles.controls}>
        <a href="#home" className={styles.link} data-toy="press">
          {copy.backToTop}
        </a>
        <LanguageSwitch locale={locale} className={styles.link} />
        <ThemeSwitch label={dictionary.settings.darkMode} />
      </div>
      <p className={styles.copyright}>{copyright}</p>
    </footer>
  );
}
