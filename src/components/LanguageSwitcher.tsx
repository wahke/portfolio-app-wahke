import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const set = (l: string) => i18n.changeLanguage(l);

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{t("common.changeLanguage")}:</Text>
      {(["de", "en", "fr"] as const).map((l) => (
        <Pressable key={l} onPress={() => set(l)} style={[styles.button, i18n.language === l && styles.active]}>
          <Text>{l.toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, paddingVertical: 8 },
  label: { fontWeight: "600", marginRight: 8 },
  button: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: "#eee" },
  active: { backgroundColor: "#ddd" },
});