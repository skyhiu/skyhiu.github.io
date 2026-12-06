import type { EmojiName } from "@/components/stickers/EmojiSticker";
import type { Localized } from "@/i18n/locales";

const projectCategories = ["fullStack", "mobile", "webApp", "backend", "game"] as const;

type ProjectCategory = (typeof projectCategories)[number];

export const projectCategoryNames: Readonly<Record<ProjectCategory, string>> = {
  fullStack: "Fullstack",
  mobile: "Mobile",
  webApp: "Web app",
  backend: "Backend",
  game: "Game",
};

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  sticker: EmojiName;
  pitch: Localized;
  stack: readonly string[];
}

export const projects: readonly Project[] = [
  {
    id: "hop301",
    name: "Hop301",
    category: "fullStack",
    sticker: "star",
    pitch: {
      id: "Pemendek link dengan QR code dan statistik klik harian",
      en: "Short links with QR codes and daily click stats",
    },
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
  },
  {
    id: "uptime",
    name: "Uptime",
    category: "mobile",
    sticker: "heart",
    pitch: {
      id: "Pelacak kebiasaan dengan streak dan notifikasi pengingat",
      en: "Habit tracker with streaks and gentle reminders",
    },
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
  },
  {
    id: "pipeline",
    name: "Pipeline",
    category: "webApp",
    sticker: "pencil",
    pitch: {
      id: "Tracker lamaran kerja di papan kanban, datanya tetap di browser",
      en: "Job hunt kanban that keeps your data in the browser",
    },
    stack: ["React", "TypeScript", "dnd-kit", "IndexedDB"],
  },
  {
    id: "dewey",
    name: "Dewey",
    category: "backend",
    sticker: "book",
    pitch: {
      id: "REST API peminjaman buku perpustakaan sekolah, lengkap dengan test",
      en: "A tested REST API for running a school library",
    },
    stack: ["Java", "Spring Boot", "PostgreSQL", "JUnit", "OpenAPI"],
  },
  {
    id: "keyfall",
    name: "Keyfall",
    category: "game",
    sticker: "controller",
    pitch: {
      id: "Game mengetik, ketik kata yang jatuh sebelum menyentuh tanah",
      en: "Type the falling words before they hit the ground",
    },
    stack: ["TypeScript", "Phaser"],
  },
];
