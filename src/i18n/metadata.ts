import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { dictionaries } from "./dictionaries";
import { localePaths, otherLocale, type Locale } from "./locales";

export const siteUrl = "https://skyhiu.github.io";

export function metadataFor(locale: Locale): Metadata {
  const { title, description, openGraphLocale } = dictionaries[locale].metadata;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: localePaths[locale],
      languages: { id: localePaths.id, en: localePaths.en, "x-default": localePaths.id },
    },
    openGraph: {
      type: "website",
      url: localePaths[locale],
      siteName: profile.fullName,
      title,
      description,
      locale: openGraphLocale,
      alternateLocale: dictionaries[otherLocale[locale]].metadata.openGraphLocale,
    },
  };
}
