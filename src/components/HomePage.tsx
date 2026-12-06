import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { ProjectSection } from "@/components/sections/projects/ProjectSection";
import { SkillSection } from "@/components/sections/skills/SkillSection";
import { navigationEntries } from "@/content/navigation";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

export function HomePage({ locale }: { locale: Locale }) {
  const dictionary = dictionaries[locale];
  const navigationLinks = navigationEntries.map((entry) => ({
    ...entry,
    label: dictionary.navigation[entry.id],
  }));
  return (
    <>
      <SiteNav label={dictionary.navigation.label} links={navigationLinks} />
      <main>
        <HeroSection locale={locale} dictionary={dictionary} />
        <AboutSection locale={locale} dictionary={dictionary} />
        <SkillSection locale={locale} dictionary={dictionary} />
        <ProjectSection locale={locale} dictionary={dictionary} />
        <ContactSection locale={locale} dictionary={dictionary} />
      </main>
      <SiteFooter locale={locale} dictionary={dictionary} year={new Date().getFullYear()} />
    </>
  );
}
