
import { commonTranslations } from './common';
import { heroTranslations } from './hero';
import { experienceTranslations } from './experience';
import { projectsTranslations } from './projects';
import { skillsTranslations } from './skills';
import { contactTranslations } from './contact';

// Merge all translation files
export const translations = {
  en: {
    ...commonTranslations.en,
    ...heroTranslations.en,
    ...experienceTranslations.en,
    ...projectsTranslations.en,
    ...skillsTranslations.en,
    ...contactTranslations.en,
  },
  fr: {
    ...commonTranslations.fr,
    ...heroTranslations.fr,
    ...experienceTranslations.fr,
    ...projectsTranslations.fr,
    ...skillsTranslations.fr,
    ...contactTranslations.fr,
  }
};

export type Language = "en" | "fr";
export type TranslationKey = keyof typeof translations.en;
