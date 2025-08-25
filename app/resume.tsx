// app/resume.tsx
import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Alert,
  ToastAndroid,
  StyleProp,
  ViewStyle,
  useColorScheme,
} from "react-native";
import { useTranslation } from "react-i18next";
import Section from "../src/components/Section";
import Card from "../src/components/Card";
import { profile } from "../src/content/profile";
import * as Linking from "expo-linking";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Asset } from "expo-asset";
import { useThemeColors } from "../src/theme/colors";
import { L } from "../src/lib/locale";

/** Utils */
const notify = (msg: string) =>
  Platform.OS === "android"
    ? ToastAndroid.show(msg, ToastAndroid.SHORT)
    : Alert.alert("", msg);

const img = (src?: any) =>
  typeof src === "string" ? { uri: src } : src ? src : undefined;

async function openPdf(pdf: string | number) {
  try {
    if (typeof pdf === "string") {
      await Linking.openURL(pdf);
      return;
    }
    const asset = Asset.fromModule(pdf);
    if (!asset.downloaded) {
      await asset.downloadAsync();
    }
    const uri = asset.localUri ?? asset.uri;
    if (uri) await Linking.openURL(uri);
    else notify("Konnte PDF nicht öffnen.");
  } catch {
    notify("Konnte PDF nicht öffnen.");
  }
}

/** Typ-kompatible Mapper */
type SkillItem = string | { name: string; icon?: any };
type LangItem = string | { name: any; flag?: any; level?: any }; // name/level können LocalizedText sein

function getSkillName(s: SkillItem) {
  return typeof s === "string" ? s : s.name;
}
function getSkillIcon(s: SkillItem) {
  return typeof s === "string" ? undefined : s.icon;
}
function getLangName(l: LangItem) {
  return typeof l === "string" ? l : l.name;
}
function getLangFlag(l: LangItem) {
  return typeof l === "string" ? undefined : l.flag;
}
function getLangLevel(l: LangItem) {
  return typeof l === "string" ? undefined : l.level;
}
function isEmojiFlag(v: any) {
  return typeof v === "string" && v.length <= 4 && !v.startsWith("http");
}

export default function ResumeScreen() {
  const { t } = useTranslation();
  const C = useThemeColors();
  const isDark = useColorScheme() === "dark";

  return (
    <ScrollView
      style={{ backgroundColor: C.page }}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      {/* EXPERIENCE */}
      <Section title={t("resume.experience", { defaultValue: "Erfahrung" })}>
        {profile.experience.map((e: any, i: number) => {
          // Lokalisierte Range-Berechnung mit "Gegenwärtig/Present/Actuel"
          const startText = L(e?.start);
          const endText = e?.current
            ? t("resume.present", { defaultValue: "Gegenwärtig" })
            : L(e?.end);
          const range = [startText, endText].filter(Boolean).join(" – ");

          return (
            <Card key={i}>
              <View style={styles.row}>
                {e.logo ? (
                  <Image source={img(e.logo)} style={styles.logo} contentFit="cover" />
                ) : (
                  <View
                    style={
                      [
                        styles.logo,
                        {
                          borderRadius: 8,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: C.card,
                          borderWidth: StyleSheet.hairlineWidth,
                          borderColor: C.cardBorder,
                        },
                      ] as StyleProp<ViewStyle>
                    }
                  >
                    <Ionicons name="briefcase-outline" size={18} color={C.text} />
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={[styles.title, { color: C.text }]}>
                    {e.company} — {L(e.role)}
                  </Text>
                  {range ? (
                    <Text style={[styles.meta, { color: C.textMuted }]}>{range}</Text>
                  ) : null}
                  {e.description ? (
                    <Text style={{ color: C.text }}>{L(e.description)}</Text>
                  ) : null}
                </View>
              </View>
            </Card>
          );
        })}
      </Section>

      {/* EDUCATION */}
      <Section title={t("resume.education", { defaultValue: "Ausbildung" })}>
        {profile.education.map((ed: any, i: number) => {
          const hasMeta = !!(ed?.org || ed?.year);
          const metaLine = [L(ed?.org), ed?.year].filter(Boolean).join(" — ");
          return (
            <Card key={i}>
              <View style={styles.row}>
                {ed.logo ? (
                  <Image source={img(ed.logo)} style={styles.logo} contentFit="cover" />
                ) : (
                  <View
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 8,
                      marginTop: 2,
                      backgroundColor: C.card,
                      borderWidth: StyleSheet.hairlineWidth,
                      borderColor: C.cardBorder,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Ionicons name="school-outline" size={18} color={C.text} />
                  </View>
                )}

                <View style={{ flex: 1 }}>
                  <Text style={[styles.title, { color: C.text }]}>{L(ed.title)}</Text>
                  {hasMeta ? (
                    <Text style={[styles.meta, { color: C.textMuted }]}>{metaLine}</Text>
                  ) : null}
                  {ed.details ? (
                    <Text style={[styles.details, { color: C.text }]}>{L(ed.details)}</Text>
                  ) : null}

                  {ed.diplomaPdf ? (
                    <Pressable
                      onPress={() => openPdf(ed.diplomaPdf)}
                      style={({ pressed }) => [
                        styles.linkBtn,
                        { backgroundColor: C.card, borderColor: C.cardBorder },
                        pressed && { opacity: 0.9 },
                      ]}
                    >
                      <Ionicons name="document-text-outline" size={16} color={C.text} />
                      <Text style={[styles.linkBtnText, { color: C.text }]}>
                        {t("resume.openDiploma", { defaultValue: "Diplom anzeigen" })}
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              </View>
            </Card>
          );
        })}
      </Section>

      {/* SKILLS */}
      <Section title={t("resume.skills", { defaultValue: "Skills" })}>
        <View style={styles.chipsWrap}>
          {(profile.skills as SkillItem[]).map((s, i) => {
            const icon = getSkillIcon(s);
            return (
              <View
                key={i}
                style={[
                  styles.chip,
                  {
                    backgroundColor: C.card,
                    borderColor: C.cardBorder,
                  },
                ]}
              >
                {icon ? (
                  <Image source={img(icon)} style={styles.chipIcon} />
                ) : (
                  <Ionicons
                    name="pricetag-outline"
                    size={14}
                    style={{ marginRight: 6 }}
                    color={C.text}
                  />
                )}
                <Text style={[styles.chipText, { color: C.text }]}>{L(getSkillName(s))}</Text>
              </View>
            );
          })}
        </View>
      </Section>

      {/* LANGUAGES + LEVEL */}
      <Section title={t("resume.languages", { defaultValue: "Sprachen" })}>
        <View style={styles.chipsWrap}>
          {(profile.languages as LangItem[]).map((l, i) => {
            const flag = getLangFlag(l);
            const level = getLangLevel(l);
            return (
              <View
                key={i}
                style={[
                  styles.chip,
                  { backgroundColor: C.card, borderColor: C.cardBorder },
                ]}
              >
                {flag ? (
                  isEmojiFlag(flag) ? (
                    <Text style={[styles.flagEmoji, { color: C.text }]}>{flag}</Text>
                  ) : (
                    <Image source={img(flag)} style={styles.flagImg} />
                  )
                ) : (
                  <Ionicons
                    name="language-outline"
                    size={14}
                    style={{ marginRight: 6 }}
                    color={C.text}
                  />
                )}

                <Text style={[styles.chipText, { color: C.text }]}>
                  {L(getLangName(l))}
                </Text>

                {!!level && (
                  <View
                    style={[
                      styles.levelPill,
                      {
                        backgroundColor: isDark
                          ? "rgba(255,255,255,0.12)"
                          : "rgba(0,0,0,0.06)",
                        borderColor: C.cardBorder,
                      },
                    ]}
                  >
                    <Text style={[styles.levelPillText, { color: C.text }]}>
                      {L(level)}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  logo: { width: 42, height: 42, borderRadius: 8, marginTop: 2 },

  title: { fontWeight: "800", fontSize: 16, marginBottom: 2 },
  meta: { marginBottom: 6 },
  details: { marginBottom: 6, lineHeight: 20 },

  linkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  linkBtnText: { fontWeight: "700" },

  chipsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipIcon: { width: 16, height: 16, borderRadius: 4, marginRight: 6 },
  chipText: { fontWeight: "600" },

  flagEmoji: { fontSize: 16, marginRight: 6 },
  flagImg: { width: 16, height: 12, borderRadius: 2, marginRight: 6 },

  levelPill: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  levelPillText: { fontWeight: "700", fontSize: 12, letterSpacing: 0.2 },
});
