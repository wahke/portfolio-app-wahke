// app/projects.tsx
import React from "react";
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { useTranslation } from "react-i18next";
import Section from "../src/components/Section";
import Card from "../src/components/Card";
import { projects } from "../src/content/projects";
import * as Linking from "expo-linking";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useThemeColors } from "../src/theme/colors";
import { L } from "../src/lib/locale";

const imgSrc = (src?: any) =>
  typeof src === "string" ? { uri: src } : src || undefined;

export default function ProjectsScreen() {
  const { t } = useTranslation();
  const C = useThemeColors();
  const isDark = useColorScheme() === "dark";

  const open = async (url: string) => {
    try {
      const ok = await Linking.canOpenURL(url);
      if (ok) await Linking.openURL(url);
    } catch {}
  };

  // Button-Style analog zur Startseite (BigAction)
  const BTN_BG = isDark ? "rgba(255,255,255,0.10)" : "#ffffffcc";
  const BTN_TXT = isDark ? "#FFFFFF" : "#111111";
  const BTN_RIPPLE = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)";

  return (
    <ScrollView
      showsVerticalScrollIndicator
      contentContainerStyle={{ paddingBottom: 24 }}
      style={{ backgroundColor: C.page }}
    >
      <Section title={t("projects.title", { defaultValue: "Projekte" })}>
        {projects.map((p, i) => (
          <Card key={p.id ?? (typeof p.title === "string" ? p.title : L(p.title)) ?? i}>
            <View style={styles.row}>
              {/* Logo (optional) */}
              {p.logo ? (
                <Image source={imgSrc(p.logo)} style={styles.logo} contentFit="cover" />
              ) : (
                <View
                  style={[
                    styles.logo,
                    {
                      backgroundColor: C.chipBg,
                      borderWidth: StyleSheet.hairlineWidth,
                      borderColor: C.cardBorder,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  ]}
                >
                  <Ionicons name="cube-outline" size={18} color={C.text} />
                </View>
              )}

              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: C.text }]}>{L(p.title)}</Text>
                {!!p.subtitle && (
                  <Text style={[styles.meta, { color: C.textMuted }]}>{L(p.subtitle)}</Text>
                )}
                {!!p.description && (
                  <Text style={{ color: C.text }}>{L(p.description)}</Text>
                )}

                {/* Link (optional) */}
                {p.link ? (
                  <Pressable
                    onPress={() => open(p.link!)}
                    android_ripple={{ color: BTN_RIPPLE }}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                    style={({ pressed }) => [
                      styles.linkBtn,
                      {
                        backgroundColor: BTN_BG,
                        borderColor: C.cardBorder,
                        borderWidth: StyleSheet.hairlineWidth,
                      },
                      pressed && { opacity: 0.92 },
                    ]}
                  >
                    <Ionicons
                      name="open-outline"
                      size={16}
                      style={{ marginRight: 8 }}
                      color={BTN_TXT}
                    />
                    <Text style={[styles.linkText, { color: BTN_TXT }]}>
                      {t("projects.open", { defaultValue: "Öffnen" })}
                    </Text>
                  </Pressable>
                ) : null}
              </View>
            </View>
          </Card>
        ))}
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  logo: { width: 42, height: 42, borderRadius: 8, marginTop: 2 },

  title: { fontWeight: "800", fontSize: 16 },
  meta: { marginBottom: 4 },

  // Button wie auf index: weich, gut lesbar, mit Rand
  linkBtn: {
    marginTop: 12,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  linkText: { fontWeight: "800", letterSpacing: 0.2 },
});
