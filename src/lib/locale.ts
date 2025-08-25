import i18n from "../i18n";

// Ein Feld kann entweder ein einfacher Wert ODER ein Objekt {de: T, en: T, …} sein
export type Localized<T> = T | Record<string, T>;

/** Wählt die passende Übersetzung anhand der aktuellen i18n-Sprache */
export function L<T>(value: Localized<T>, fallbackLang = "de"): T {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const lang = i18n.language || fallbackLang;           // z.B. "de-LU"
    const base = lang.split("-")[0];                      // "de"
    return (
      (value as Record<string, T>)[lang] ??
      (value as Record<string, T>)[base] ??
      (value as Record<string, T>)[fallbackLang] ??
      Object.values(value as Record<string, T>)[0]
    );
  }
  return value as T;
}
