import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import english from "./locales/en.json";
import brazilianPortuguese from "./locales/pt-BR.json";

const resources = {
  en: { translation: english },
  "pt-BR": { translation: brazilianPortuguese },
};

export const supportedLanguages = Object.keys(resources);
const fallbackLanguage = "en";

export { i18next as i18n };

export function setPageMetadata(title: string, description: string) {
  document.title = title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description);
}

i18next.on("languageChanged", () => {
  document.documentElement.lang = i18next.resolvedLanguage ?? fallbackLanguage;
  setPageMetadata(i18next.t("siteTitle"), i18next.t("pageDescription"));
});

export const i18nReady = i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: supportedLanguages,
    fallbackLng: fallbackLanguage,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "frontend-engine-language",
    },
    interpolation: { escapeValue: false },
  });
