import type { StickerIconName } from "@/components/stickers/StickerIcon";
import type { Dictionary } from "@/i18n/dictionaries";

export type SectionId = keyof Omit<Dictionary["navigation"], "label">;

export interface NavigationEntry {
  id: SectionId;
  icon: StickerIconName;
}

export const navigationEntries: readonly NavigationEntry[] = [
  { id: "home", icon: "house" },
  { id: "about", icon: "person" },
  { id: "skills", icon: "code" },
  { id: "projects", icon: "folder" },
  { id: "contact", icon: "envelope" },
];

export const sectionIds: readonly SectionId[] = navigationEntries.map((entry) => entry.id);
