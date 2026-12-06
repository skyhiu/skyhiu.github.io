import { localeNames, localePaths, otherLocale, type Locale } from "@/i18n/locales";

interface LanguageSwitchProps {
  locale: Locale;
  className?: string;
}

export function LanguageSwitch({ locale, className }: LanguageSwitchProps) {
  const target = otherLocale[locale];
  return (
    <a
      href={localePaths[target]}
      hrefLang={target}
      lang={target}
      className={className}
      data-toy="press"
    >
      {localeNames[target]}
    </a>
  );
}
