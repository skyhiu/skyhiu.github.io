import type { Localized } from "@/i18n/locales";

interface Education {
  institution: Localized;
  program: Localized;
  years: Localized;
}

type SkillGroupId = "languages" | "frontend" | "mobile" | "backend" | "database" | "tools";

interface SkillGroup {
  id: SkillGroupId;
  name: Localized;
  skills: readonly string[];
}

export const profile = {
  fullName: "Muhammad Riva Alghifari",
  nameWords: ["Muhammad", "Riva", "Alghifari"],
  nickname: "Riva",
  email: "mrivaalghifari004@gmail.com",
  githubUrl: "https://github.com/skyhiu/",
  role: {
    id: "Saya software engineer yang fokus di fullstack development. Saya membangun aplikasi web dan mobile secara end-to-end, dari frontend sampai backend, dengan React, Next.js, Node.js, dan Spring Boot. Bagi saya, kode harus clean, aplikasi harus cepat, dan semuanya harus gampang dipakai. AI membantu saya bekerja lebih cepat, tapi setiap keputusan teknis dan baris kode tetap saya pahami dan pertanggungjawabkan. Di luar kerjaan, saya suka menggambar, membaca, dan main game.",
    en: "I'm a software engineer who mostly works fullstack. I build web and mobile apps end to end, front to back, usually with React, Next.js, Node.js, and Spring Boot. I care about clean code, snappy apps, and stuff that just feels easy to use. AI helps me move faster, but I always know what my code does and why it's there. When I'm not coding, I'm probably drawing, reading, or gaming.",
  },
  education: [
    {
      institution: { id: "Universitas Pamulang", en: "Pamulang University" },
      program: { id: "Sistem Informasi", en: "Information Systems" },
      years: { id: "2024–sekarang", en: "2024–now" },
    },
    {
      institution: { id: "SMK Insan Tazakka", en: "SMK Insan Tazakka" },
      program: { id: "Teknik Jaringan Komputer", en: "Computer and Network Engineering" },
      years: { id: "2020–2022", en: "2020–2022" },
    },
  ],
  skillGroups: [
    {
      id: "languages",
      name: { id: "Bahasa", en: "Languages" },
      skills: ["JavaScript", "TypeScript", "Java", "C++"],
    },
    {
      id: "frontend",
      name: { id: "Frontend", en: "Frontend" },
      skills: ["HTML", "CSS", "React", "Next.js", "Phaser"],
    },
    {
      id: "mobile",
      name: { id: "Mobile", en: "Mobile" },
      skills: ["React Native", "Flutter", "Expo"],
    },
    {
      id: "backend",
      name: { id: "Backend", en: "Backend" },
      skills: ["Node.js", "Express", "Spring Boot"],
    },
    {
      id: "database",
      name: { id: "Database", en: "Database" },
      skills: ["MySQL", "PostgreSQL", "SQLite"],
    },
    { id: "tools", name: { id: "Tools", en: "Tools" }, skills: ["Git", "GitHub", "VS Code"] },
  ],
} as const satisfies {
  fullName: string;
  nameWords: readonly [string, string, string];
  nickname: string;
  email: string;
  githubUrl: string;
  role: Localized;
  education: readonly Education[];
  skillGroups: readonly SkillGroup[];
};
