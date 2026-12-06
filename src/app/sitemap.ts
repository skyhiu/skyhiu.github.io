import type { MetadataRoute } from "next";
import { localePaths } from "@/i18n/locales";
import { siteUrl } from "@/i18n/metadata";

export const dynamic = "force-static";

const pageUrls = {
  id: new URL(localePaths.id, siteUrl).href,
  en: new URL(localePaths.en, siteUrl).href,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pageUrls).map((url) => ({
    url,
    alternates: { languages: pageUrls },
  }));
}
