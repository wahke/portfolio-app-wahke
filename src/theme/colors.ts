// src/theme/colors.ts
import { useColorScheme } from "react-native";

export type ThemeColors = {
  /** Seiten-Hintergrund */
  page: string;
  /** Karten/Chips */
  card: string;
  /** zarte Umrandung von Karten/Chips/Buttons */
  cardBorder: string;
  /** Primärer Text */
  text: string;
  /** Sekundärer / gedimmter Text */
  textMuted: string;
  /** Abschnitts-Titel */
  sectionTitle: string;
};

const LIGHT: ThemeColors = {
  page: "#ffffff",
  card: "#ffffff",
  cardBorder: "rgba(0,0,0,0.08)",
  text: "#0f172a",        // slate-900
  textMuted: "#475569",   // slate-600
  sectionTitle: "#0f172a",
};

const DARK: ThemeColors = {
  page: "#0b0f14",        // sehr dunkles Blau/Schwarz
  card: "#121821",        // leicht heller für Karten
  cardBorder: "rgba(255,255,255,0.10)",
  text: "#e6e6e6",
  textMuted: "#a3a3a3",
  sectionTitle: "#ffffff",
};

/**
 * Liefert je nach Systemmodus (hell/dunkel) ein Farbschema.
 * Optional kannst du per `overrides` einzelne Werte überschreiben.
 */
export function useThemeColors(overrides?: Partial<ThemeColors>): ThemeColors {
  const scheme = useColorScheme();
  const base = scheme === "dark" ? DARK : LIGHT;
  return { ...base, ...(overrides ?? {}) };
}
