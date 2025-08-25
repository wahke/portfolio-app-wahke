import React, { PropsWithChildren } from "react";
import {
  View,
  Pressable,
  StyleSheet,
  useColorScheme,
  StyleProp,
  ViewStyle,
} from "react-native";

type CardProps = PropsWithChildren<{
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;     // kein Innenabstand
  elevated?: boolean;      // Schatten ja/nein (default: true)
  disabled?: boolean;
  radius?: number;         // Eckenradius überschreiben
  backgroundColor?: string; // Hintergrund überschreiben
}>;

export default function Card({
  children,
  onPress,
  style,
  noPadding,
  elevated = true,
  disabled,
  radius = 12,
  backgroundColor,
}: CardProps) {
  const isDark = useColorScheme() === "dark";

  const bg = backgroundColor ?? (isDark ? "#151517" : "#ffffff");

  // Basis-Style + dynamische Anpassungen
  const base: StyleProp<ViewStyle> = [
    styles.card,
    { backgroundColor: bg, borderRadius: radius },
    isDark ? styles.cardDark : styles.cardLight,
    noPadding && { padding: 0 },
    // "flat" Variante (kein Schatten, feine Border)
    !elevated && {
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: isDark ? "#23262b" : "#e5e7eb",
    },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        android_ripple={{
          color: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
          borderless: false,
        }}
        style={({ pressed }) => [
          base,
          pressed && { opacity: 0.96, transform: [{ scale: 0.997 }] },
        ]}
        onPress={onPress}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={base}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginBottom: 12,
    // iOS Schatten
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    // Android Schatten
    elevation: 2,
  },
  cardLight: {
    // Light-Theme: Standard-Schatten beibehalten
  },
  cardDark: {
    // Dark-Theme: dezenter – kaum Schatten, feine Border wirkt natürlicher
    shadowOpacity: 0.04,
    elevation: 0,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#23262b",
  },
});