// app/contact.tsx (ContactScreen)
import React from "react";
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  Share,
  Alert,
  ToastAndroid,
  useColorScheme,
} from "react-native";
import { useTranslation } from "react-i18next";
import Section from "../src/components/Section";
import Card from "../src/components/Card";
import { profile } from "../src/content/profile";
import * as Linking from "expo-linking";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useThemeColors } from "../src/theme/colors";
import { L } from "../src/lib/locale";

type IconProvider = {
  Comp: React.ComponentType<any>;
  name: string;
};

/** WhatsApp Helper **/
const normalizeForWa = (raw: string) => raw.replace(/[^\d]/g, "").replace(/^00/, "");

async function openWhatsApp(rawPhone: string, text?: string) {
  const phone = normalizeForWa(rawPhone);
  const appUrl = `whatsapp://send?phone=${phone}${text ? `&text=${encodeURIComponent(text)}` : ""}`;
  const webUrl = `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  try {
    const supported = await Linking.canOpenURL(appUrl);
    if (supported) return Linking.openURL(appUrl);
    return Linking.openURL(webUrl);
  } catch {
    return Linking.openURL(webUrl);
  }
}

export default function ContactScreen() {
  const { t } = useTranslation();
  const isDark = useColorScheme() === "dark";
  const C = useThemeColors();

  const open = async (url: string) => {
    try {
      const ok = await Linking.canOpenURL(url);
      if (ok) {
        await Linking.openURL(url);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch {}
  };

  const notify = (msg: string) => {
    if (Platform.OS === "android") ToastAndroid.show(msg, ToastAndroid.SHORT);
    else Alert.alert("", msg);
  };

  const copy = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    notify(t("contact.copied", { defaultValue: "Kopiert" }));
  };

  const openMaps = () => {
    const q = encodeURIComponent(L(profile.location));
    const url =
      Platform.OS === "ios"
        ? `http://maps.apple.com/?q=${q}`
        : Platform.OS === "android"
        ? `geo:0,0?q=${q}`
        : `https://www.google.com/maps/search/?api=1&query=${q}`;
    open(url);
  };

  const shareCard = async () => {
    try {
      await Share.share({
        title: profile.name,
        message: `${profile.name}\n${(profile.roles ?? []).map(L).join(" · ")}\n${profile.email} · ${profile.phone}`,
      });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
  };

  const SocialChip = ({ label, url }: { label: any; url: string }) => {
    const labelStr = L(label);
    const { Comp, name } = getSocialIcon(labelStr);
    return (
      <Pressable
        onPress={() => open(url)}
        style={({ pressed }) => [
          styles.chip,
          { backgroundColor: C.card, borderColor: C.cardBorder },
          pressed && styles.pressed,
        ]}
      >
        <Comp name={name} size={14} style={{ marginRight: 6 }} color={C.text} />
        <Text style={[styles.chipText, { color: C.text }]} numberOfLines={1}>
          {labelStr}
        </Text>
      </Pressable>
    );
  };

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 24, backgroundColor: C.page }}>
      {/* Hero mit Gradient & optionalem Avatar */}
      <LinearGradient
        colors={isDark ? ["#0b1220", "#0b0f14"] : ["#dbeafe", "#ffffff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.hero, { paddingTop: 28 }]}
      >
        <View style={styles.heroRow}>
          {profile.avatar ? (
            <Image source={profile.avatar} style={styles.avatar} contentFit="cover" />
          ) : (
            <View style={[styles.avatar, { backgroundColor: isDark ? "#222" : "#eee" }]} />
          )}
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: C.text }]}>{profile.name}</Text>
            {Array.isArray(profile.roles) && profile.roles.length > 0 ? (
              <Text style={{ color: C.textMuted }}>
                {profile.roles.map(L).join(" · ")}
              </Text>
            ) : null}
          </View>
        </View>

        {/* große Aktionsbuttons */}
        <View style={styles.actions}>
          <BigAction
            icon="mail"
            label={t("contact.email")}
            onPress={() => open(`mailto:${profile.email}`)}
            onLongPress={() => copy(profile.email)}
            colorSet={C}
            isDark={isDark}
          />
          <BigAction
            icon="logo-whatsapp"
            label={t("contact.whatsapp", { defaultValue: "WhatsApp" })}
            onPress={() => openWhatsApp(profile.phone, t("contact.whatsappHello", { defaultValue: "Hallo Kevin " }))}
            onLongPress={() => copy(profile.phone)}
            colorSet={C}
            isDark={isDark}
          />
          <BigAction
            icon="share-social"
            label={t("contact.share", { defaultValue: "Teilen" })}
            onPress={shareCard}
            colorSet={C}
            isDark={isDark}
          />
        </View>
      </LinearGradient>

      <Section title={t("contact.title")}>
        {/* Glas-Karte: Blur auf iOS, Fallback Farbe auf Android */}
        <View style={{ borderRadius: 16, overflow: "hidden", marginHorizontal: 16, marginBottom: 12 }}>
          {Platform.OS === "ios" ? (
            <BlurView intensity={30} tint={isDark ? "dark" : "light"} style={{ padding: 14 }}>
              <ContactRows isDark={isDark} openMaps={openMaps} copy={copy} openWhatsApp={openWhatsApp} colorSet={C} />
            </BlurView>
          ) : (
            <View
              style={{
                padding: 14,
                backgroundColor: C.card,
                borderTopWidth: StyleSheet.hairlineWidth,
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderColor: C.cardBorder,
              }}
            >
              <ContactRows isDark={isDark} openMaps={openMaps} copy={copy} openWhatsApp={openWhatsApp} colorSet={C} />
            </View>
          )}
        </View>

        {/* Socials */}
        {Array.isArray(profile.socials) && profile.socials.length > 0 ? (
          <Card>
            <Text style={[styles.sectionLabel, { color: C.text }]}>
              {t("contact.socials", { defaultValue: "Soziale Profile" })}
            </Text>
            <View style={styles.chipsRow}>
              {profile.socials.map((s, i) => (
                <SocialChip key={i} label={s.label} url={s.url} />
              ))}
            </View>
          </Card>
        ) : null}
      </Section>
    </ScrollView>
  );
}

/** Unterkomponenten **/

function resolveIonName(icon: string) {
  if (!icon) return "help-circle-outline";
  if (icon.startsWith("logo-")) return icon;
  if (icon.endsWith("-outline")) return icon;
  return `${icon}-outline`;
}

function BigAction({
  icon,
  label,
  onPress,
  onLongPress,
  colorSet,
  isDark,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
  colorSet: ReturnType<typeof useThemeColors>;
  isDark: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.bigAction,
        {
          backgroundColor: isDark ? "rgba(255,255,255,0.10)" : "#ffffffcc",
          borderColor: colorSet.cardBorder,
        },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name={resolveIonName(icon) as any} size={18} color={colorSet.text} />
      <Text style={[styles.bigActionText, { color: colorSet.text }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

function ContactRows({
  isDark,
  openMaps,
  copy,
  openWhatsApp,
  colorSet,
}: {
  isDark: boolean;
  openMaps: () => void;
  copy: (s: string) => void;
  openWhatsApp: (phone: string, text?: string) => void;
  colorSet: ReturnType<typeof useThemeColors>;
}) {
  const { t } = useTranslation();
  return (
    <View>
      <Row
        icon="location-outline"
        title={t("contact.address", { defaultValue: "Adresse" })}
        value={L(profile.location)}
        actions={[
          { icon: "navigate-outline", onPress: openMaps },
          { icon: "copy-outline", onPress: () => copy(L(profile.location)) },
        ]}
        isDark={isDark}
        colorSet={colorSet}
      />
      <Row
        icon="mail-outline"
        title={t("contact.email")}
        value={profile.email}
        actions={[
          { icon: "open-outline", onPress: () => Linking.openURL(`mailto:${profile.email}`) },
          { icon: "copy-outline", onPress: () => copy(profile.email) },
        ]}
        isDark={isDark}
        colorSet={colorSet}
      />
      <Row
        icon="logo-whatsapp"
        title={t("contact.whatsapp", { defaultValue: "WhatsApp" })}
        value={profile.phone}
        actions={[
          { icon: "open-outline", onPress: () => openWhatsApp(profile.phone, t("contact.whatsappHello", { defaultValue: "Hallo Kevin " })) },
          { icon: "copy-outline", onPress: () => copy(profile.phone) },
        ]}
        isDark={isDark}
        colorSet={colorSet}
      />
    </View>
  );
}

function Row({
  icon,
  title,
  value,
  actions,
  isDark,
  colorSet,
}: {
  icon: any;
  title: string;
  value: string;
  actions: { icon: any; onPress: () => void }[];
  isDark: boolean;
  colorSet: ReturnType<typeof useThemeColors>;
}) {
  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: colorSet.card,
          borderColor: colorSet.cardBorder,
          borderWidth: StyleSheet.hairlineWidth,
        },
      ]}
    >
      <Ionicons name={icon} size={20} style={{ marginRight: 10 }} color={colorSet.text} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: colorSet.textMuted }]}>{title}</Text>
        <Text style={{ color: colorSet.text }} numberOfLines={1}>
          {value}
        </Text>
      </View>
      <View style={{ flexDirection: "row", gap: 8 }}>
        {actions.map((a, i) => (
          <Pressable
            key={i}
            onPress={a.onPress}
            style={({ pressed }) => [
              styles.iconBtn,
              {
                backgroundColor: isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.06)",
                borderColor: colorSet.cardBorder,
              },
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name={a.icon} size={18} color={colorSet.text} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/** Utils **/
function getSocialIcon(label: string): IconProvider {
  const x = label.toLowerCase();
  if (x.includes("spotify")) return { Comp: MaterialCommunityIcons, name: "spotify" };
  if (x.includes("gitlab"))  return { Comp: MaterialCommunityIcons, name: "gitlab" };
  if (x.includes("xbox"))    return { Comp: MaterialCommunityIcons, name: "microsoft" };
  if (x.includes("dev.to"))  return { Comp: MaterialCommunityIcons, name: "dev-to" };

  if (x.includes("linkedin"))     return { Comp: Ionicons, name: "logo-linkedin" };
  if (x.includes("github"))       return { Comp: Ionicons, name: "logo-github" };
  if (x.includes("twitter") || x === "x") return { Comp: Ionicons, name: "logo-twitter" };
  if (x.includes("instagram"))    return { Comp: Ionicons, name: "logo-instagram" };
  if (x.includes("facebook"))     return { Comp: Ionicons, name: "logo-facebook" };
  if (x.includes("youtube"))      return { Comp: Ionicons, name: "logo-youtube" };
  if (x.includes("snapchat"))     return { Comp: Ionicons, name: "logo-snapchat" };
  if (x.includes("tiktok"))       return { Comp: Ionicons, name: "logo-tiktok" };
  if (x.includes("whatsapp"))     return { Comp: Ionicons, name: "logo-whatsapp" };
  if (x.includes("telegram"))     return { Comp: Ionicons, name: "paper-plane-outline" };
  if (x.includes("pinterest"))    return { Comp: Ionicons, name: "logo-pinterest" };
  if (x.includes("reddit"))       return { Comp: Ionicons, name: "logo-reddit" };
  if (x.includes("twitch"))       return { Comp: Ionicons, name: "logo-twitch" };
  if (x.includes("discord"))      return { Comp: Ionicons, name: "logo-discord" };
  if (x.includes("slack"))        return { Comp: Ionicons, name: "logo-slack" };
  if (x.includes("xing"))         return { Comp: Ionicons, name: "logo-xing" };
  if (x.includes("stackoverflow"))return { Comp: Ionicons, name: "logo-stackoverflow" };
  if (x.includes("steam"))        return { Comp: Ionicons, name: "logo-steam" };
  if (x.includes("soundcloud"))   return { Comp: Ionicons, name: "logo-soundcloud" };

  return { Comp: Ionicons, name: "globe-outline" };
}

/** Styles **/
const styles = StyleSheet.create({
  hero: { paddingHorizontal: 16, paddingBottom: 16, marginBottom: 8 },
  heroRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 72, height: 72, borderRadius: 36 },
  name: { fontSize: 22, fontWeight: "800" },

  actions: { flexDirection: "row", gap: 10, marginTop: 14 },
  bigAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  bigActionText: { fontWeight: "700" },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  rowTitle: {
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },

  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipText: { fontWeight: "600" },

  iconBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  pressed: { opacity: 0.85 },

  sectionLabel: { fontWeight: "800", marginBottom: 8 },
});
