import type { Locale } from "./locales";
import id from "./dictionaries/id.json";
import en from "./dictionaries/en.json";

export type Dictionary = typeof id;

export interface LocalizedContentProps {
  locale: Locale;
  dictionary: Dictionary;
}

const englishDictionary: Dictionary = en;

export const dictionaries: Record<Locale, Dictionary> = {
  id,
  en: englishDictionary,
};
