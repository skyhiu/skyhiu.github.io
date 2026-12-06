import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { dictionaries } from "./dictionaries";
import { localePaths, otherLocale, type Locale } from "./locales";

export const siteUrl = "https://skyhiu.github.io";

const shareImage = { url: "/og-image.png", width: 1200, height: 630 };

export function metadataFor(locale: Locale): Metadata {
  const { title, description, openGraphLocale, imageAlt } = dictionaries[locale].metadata;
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
      images: [{ ...shareImage, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}
