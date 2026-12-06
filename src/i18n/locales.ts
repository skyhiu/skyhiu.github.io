const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

export type Localized = Readonly<Record<Locale, string>>;

export const localePaths: Record<Locale, string> = {
  id: "/",
  en: "/en/",
};

export const otherLocale: Record<Locale, Locale> = {
  id: "en",
  en: "id",
};

export const localeNames: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
};
