import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import { getSavedLanguage, saveLanguage } from "../lib/storage";
import de from "./de";
import en from "./en";
import fr from "./fr";

const resources = { de: { translation: de }, en: { translation: en }, fr: { translation: fr } } as const;

export async function initI18n() {
  const device = Localization.getLocales?.()[0]?.languageCode ?? "en";
  const saved = await getSavedLanguage();
  const lng = saved ?? (resources[device as keyof typeof resources] ? device : "en");

  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng,
      fallbackLng: "en",
      interpolation: { escapeValue: false },
      compatibilityJSON: "v3",
    });

  // Speicherung der Auswahl, wenn Sie geändert wird
  i18n.on("languageChanged", (l) => saveLanguage(l));
}

export default i18n;