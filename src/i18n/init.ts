import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import de from "./de";
import en from "./en";
import fr from "./fr";

const resources = { de: { translation: de }, en: { translation: en }, fr: { translation: fr } } as const;
const device = Localization.getLocales?.()[0]?.languageCode ?? "en";
const initial = (resources as any)[device] ? device : "en";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: initial,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    compatibilityJSON: "v3",
  });
}

export default i18n;