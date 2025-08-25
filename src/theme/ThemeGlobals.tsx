import * as React from "react";
import { Text } from "react-native";
import { useThemeColors } from "./colors";

/**
 * Setzt global die Standard-Textfarbe auf die Theme-Farbe.
 * Wir hängen die Farbe an defaultProps.style, ohne existierende Styles zu überschreiben.
 */
export default function ThemeGlobals() {
  const C = useThemeColors();

  React.useEffect(() => {
    const anyText = Text as any;
    anyText.defaultProps = anyText.defaultProps || {};
    const prev = anyText.defaultProps.style || {};
    // wichtig: zuerst prev, dann unsere Farbe -> App-spezifische Styles können weiterhin überschreiben
    anyText.defaultProps.style = [prev, { color: C.text }];
  }, [C.text]);

  return null;
}
