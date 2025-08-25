// app/index.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  useColorScheme,
  Platform,
  Share,
  Alert,
  ToastAndroid,
  Pressable,
  Modal,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { useTranslation } from "react-i18next";
import Section from "../src/components/Section";
import Card from "../src/components/Card";
import { profile } from "../src/content/profile";
import Gallery from "../src/components/Gallery";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import * as Linking from "expo-linking";
import MapView, { Marker } from "react-native-maps";
import { useThemeColors } from "../src/theme/colors";
import { L } from "../src/lib/locale";

/* Helper: Nummer für WhatsApp normalisieren (nur Ziffern; "00" -> internationale Form) */
const normalizeForWa = (raw: string) => raw.replace(/[^\d]/g, "").replace(/^00/, "");

/* Öffnet WhatsApp (App, sonst Web-Fallback) */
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

export default function HomeScreen() {
  const { t } = useTranslation();
  const isDark = useColorScheme() === "dark";
  const C = useThemeColors();
  const { width, height } = useWindowDimensions();

  const roles = (L(profile.roles) as string[]) || [];
  const rolesLine = roles.join(" · ");

  /* Lightbox-Status (Galerie) */
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);

  const onViewableItemsChanged = React.useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number }> }) => {
      if (viewableItems.length && typeof viewableItems[0].index === "number") {
        setLightboxIndex(viewableItems[0].index!);
      }
    }
  ).current;
  const viewabilityConfig = { viewAreaCoveragePercentThreshold: 60 };

  const openLightboxAt = (i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };
  const closeLightbox = () => setLightboxOpen(false);

  /* Modal für Funfact-Bild */
  const [factModalOpen, setFactModalOpen] = React.useState(false);
  const [factImage, setFactImage] = React.useState<string | number | null>(null);
  const closeFactModal = () => setFactModalOpen(false);

  /* Modal für interaktive Karte (visitedPlaces) */
  const [mapModalOpen, setMapModalOpen] = React.useState(false);
  const mapRef = React.useRef<MapView | null>(null);

  const fitMapToPlaces = React.useCallback(() => {
    const places = profile.visitedPlaces ?? [];
    if (!mapRef.current || !places.length) return;
    const coords = places.map((p: any) => ({ latitude: p.lat, longitude: p.lng }));
    mapRef.current.fitToCoordinates(coords, {
      edgePadding: { top: 80, right: 80, bottom: 80, left: 80 },
      animated: true,
    });
  }, []);

  React.useEffect(() => {
    if (mapModalOpen) {
      const id = setTimeout(fitMapToPlaces, 300);
      return () => clearTimeout(id);
    }
  }, [mapModalOpen, fitMapToPlaces]);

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

  const shareCard = async () => {
    try {
      await Share.share({
        title: profile.name,
        message: `${profile.name}\n${rolesLine}\n${profile.email} · ${profile.phone}`,
      });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}
  };

  /* Einheitlicher Icon-Resolver (Logos ohne "-outline") */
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
  }: {
    icon: string;
    label: string;
    onPress: () => void;
    onLongPress?: () => void;
  }) {
    return (
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        style={({ pressed }) => [
          styles.bigAction,
          {
            backgroundColor: isDark ? "rgba(255,255,255,0.10)" : "#ffffffcc",
            borderColor: C.cardBorder,
          },
          pressed && { opacity: 0.9 },
        ]}
      >
        <Ionicons name={resolveIonName(icon) as any} size={18} color={C.text} />
        <Text style={[styles.bigActionText, { color: C.text }]} numberOfLines={1}>
          {label}
        </Text>
      </Pressable>
    );
  }

  /* Aktionen für Funfacts */
  async function handleFunFactPress(f: any) {
    const a = f?.action;
    if (!a) return;

    switch (a.type) {
      case "url":
      case "spotify":
      case "donate":
        return Linking.openURL(a.href);
      case "image": {
        if (a.src === "AUTO_STATIC_MAP") {
          setMapModalOpen(true);
          return;
        }
        setFactImage(a.src);
        setFactModalOpen(true);
        return;
      }
      case "whatsapp":
        return openWhatsApp(profile.phone, a.message);
      case "share":
        try {
          await Share.share({ title: a.title ?? profile.name, message: a.message });
        } catch {}
        return;
      default:
        return;
    }
  }

  return (
    <>
      <FlatList
        style={{ backgroundColor: C.page }}
        showsVerticalScrollIndicator
        data={["about", "services", "pricing", "clients", "funfacts", "gallery"]}
        keyExtractor={(k) => k}
        ListHeaderComponent={
          <>
            {/* Gradient Hero mit Avatar + Actions */}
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
                  {roles.length > 0 ? (
                    <Text style={{ color: C.textMuted }}>{rolesLine}</Text>
                  ) : null}
                </View>
              </View>

              <View style={styles.actions}>
                <BigAction
                  icon="mail"
                  label={t("contact.email")}
                  onPress={() => open(`mailto:${profile.email}`)}
                  onLongPress={() => copy(profile.email)}
                />
                <BigAction
                  icon="logo-whatsapp"
                  label={t("contact.whatsapp", { defaultValue: "WhatsApp" })}
                  onPress={() =>
                    openWhatsApp(profile.phone, t("contact.whatsappHello", { defaultValue: "Hallo Kevin " }))
                  }
                  onLongPress={() => copy(profile.phone)}
                />
                <BigAction
                  icon="share-social"
                  label={t("contact.share", { defaultValue: "Teilen" })}
                  onPress={shareCard}
                />
              </View>
            </LinearGradient>
          </>
        }
        renderItem={({ item }) => {
          switch (item) {
            case "services":
              return (
                <Section title={t("home.services")}>
                  {profile.services.map((s, i) => (
                    <Card key={i}>
                      <Text style={{ fontWeight: "700", fontSize: 16, color: C.text }}>{L(s.title)}</Text>
                      <Text style={{ color: C.textMuted }}>{L(s.description)}</Text>
                    </Card>
                  ))}
                </Section>
              );
            case "pricing":
              return (
                <Section title={t("home.pricing")}>
                  {profile.pricing.map((p, i) => {
                    const bullets = (L(p.bullets) as string[]) || [];
                    return (
                      <Card key={i}>
                        <Text style={{ fontWeight: "700", fontSize: 16, color: C.text }}>
                          {L(p.title)} – {L(p.price)}
                        </Text>
                        {bullets.map((b, j) => (
                          <Text key={j} style={{ color: C.textMuted }}>
                            • {b}
                          </Text>
                        ))}
                      </Card>
                    );
                  })}
                </Section>
              );
            case "clients":
              return (
                <Section title={t("home.clients")}>
                  {profile.clients.map((c, i) => (
                    <Card key={i}>
                      <Pressable
                        onPress={() => Linking.openURL(c.url)}
                        style={{ flexDirection: "row", alignItems: "center" }}
                      >
                        {"logo" in c && c.logo ? (
                          typeof c.logo === "string" ? (
                            <Image
                              source={{ uri: c.logo }}
                              style={{ width: 48, height: 48, borderRadius: 10, marginRight: 12 }}
                              contentFit="cover"
                            />
                          ) : (
                            <Image
                              source={c.logo}
                              style={{ width: 48, height: 48, borderRadius: 10, marginRight: 12 }}
                              contentFit="cover"
                            />
                          )
                        ) : (
                          <View
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: 10,
                              marginRight: 12,
                              backgroundColor: isDark ? "#222" : "#eee",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Ionicons name="business-outline" size={20} color={C.text} />
                          </View>
                        )}

                        <View style={{ flex: 1 }}>
                          <Text style={{ fontWeight: "800", fontSize: 16, color: C.text }}>{c.name}</Text>
                          {"blurb" in c && c.blurb ? (
                            <Text style={{ color: C.textMuted }} numberOfLines={2}>
                              {L(c.blurb)}
                            </Text>
                          ) : null}
                        </View>

                        <Ionicons name="chevron-forward" size={18} color={C.textMuted} />
                      </Pressable>
                    </Card>
                  ))}
                </Section>
              );
            case "funfacts":
              return (
                <Section title={t("home.funfacts")}>
                  <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                    {profile.funfacts.map((f, i) => (
                      <Pressable
                        key={i}
                        onPress={() => handleFunFactPress(f)}
                        disabled={!f.action}
                        style={({ pressed }) => [
                          {
                            flexBasis: "48%",
                            backgroundColor: C.card,
                            borderRadius: 12,
                            padding: 12,
                            borderWidth: StyleSheet.hairlineWidth,
                            borderColor: C.cardBorder,
                          },
                          pressed && { opacity: 0.92 },
                          !f.action && { opacity: 0.8 },
                        ]}
                      >
                        {f.icon ? (
                          <Ionicons name={f.icon as any} size={20} style={{ marginBottom: 6 }} color={C.text} />
                        ) : (
                          <Ionicons name="sparkles-outline" size={20} style={{ marginBottom: 6 }} color={C.text} />
                        )}
                        <Text style={{ fontSize: 18, fontWeight: "800", color: C.text }}>{L(f.value)}</Text>
                        <Text style={{ color: C.textMuted }}>{L(f.label)}</Text>

                        {f.action ? (
                          <View style={{ marginTop: 6, flexDirection: "row", alignItems: "center", gap: 6 }}>
                            <Ionicons name="open-outline" size={16} color={C.text} />
                            <Text style={{ fontWeight: "700", color: C.text }}>
                              {t("common.open", { defaultValue: "Öffnen" })}
                            </Text>
                          </View>
                        ) : null}
                      </Pressable>
                    ))}
                  </View>
                </Section>
              );
            case "gallery":
              return (
                <Section title={t("home.gallery", { defaultValue: "Galerie" })}>
                  <Gallery images={profile.photos} onPressImage={openLightboxAt} />
                </Section>
              );
            default:
              return (
                <Section title={t("about.title", { defaultValue: "About" })}>
                  <Card>
                    <Text style={{ fontSize: 16, lineHeight: 24, color: C.text }}>{t("about.intro")}</Text>
                  </Card>
                </Section>
              );
          }
        }}
      />

      {/* Lightbox / Vollbild-Modal für Galerie */}
      <Modal visible={lightboxOpen} transparent animationType="fade" onRequestClose={closeLightbox}>
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <StatusBar hidden />
          <FlatList
            data={profile.photos}
            horizontal
            pagingEnabled
            initialScrollIndex={lightboxIndex}
            keyExtractor={(uri, i) => `${typeof uri === "string" ? uri : "local"}-${i}`}
            getItemLayout={(_, idx) => ({ length: width, offset: width * idx, index: idx })}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
            renderItem={({ item }) => (
              <View style={{ width, height, justifyContent: "center", alignItems: "center" }}>
                <Pressable
                  onPress={closeLightbox}
                  style={{
                    position: "absolute",
                    top: 40,
                    right: 20,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    backgroundColor: "#0008",
                    borderRadius: 999,
                    zIndex: 2,
                  }}
                >
                  <Ionicons name="close" size={22} color="#fff" />
                </Pressable>

                {typeof item === "string" ? (
                  <Image source={{ uri: item }} style={{ width, height }} contentFit="contain" />
                ) : (
                  <Image source={item} style={{ width, height }} contentFit="contain" />
                )}
              </View>
            )}
          />

          <View style={{ position: "absolute", bottom: 24, left: 0, right: 0, alignItems: "center" }}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>
              {lightboxIndex + 1}/{profile.photos.length}
            </Text>
          </View>
        </View>
      </Modal>

      {/* Modal: Interaktive Karte mit visitedPlaces */}
      <Modal visible={mapModalOpen} transparent animationType="fade" onRequestClose={() => setMapModalOpen(false)}>
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <StatusBar hidden />
          <Pressable
            onPress={() => setMapModalOpen(false)}
            style={{
              position: "absolute",
              top: 40,
              right: 20,
              paddingHorizontal: 10,
              paddingVertical: 8,
              backgroundColor: "#0008",
              borderRadius: 999,
              zIndex: 2,
            }}
          >
            <Ionicons name="close" size={22} color="#fff" />
          </Pressable>

          <MapView
            ref={mapRef}
            style={StyleSheet.absoluteFill}
            initialRegion={{ latitude: 20, longitude: 0, latitudeDelta: 140, longitudeDelta: 140 }}
            onMapReady={fitMapToPlaces}
            onLayout={fitMapToPlaces}
          >
            {(profile.visitedPlaces ?? []).map((p: any, i: number) => (
              <Marker key={`${p.name ?? "poi"}-${i}`} coordinate={{ latitude: p.lat, longitude: p.lng }} title={p.name} />
            ))}
          </MapView>
        </View>
      </Modal>

      {/* Modal für „normale“ Funfact-Bilder */}
      <Modal visible={factModalOpen} transparent animationType="fade" onRequestClose={closeFactModal}>
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <StatusBar hidden />
          <Pressable
            onPress={closeFactModal}
            style={{
              position: "absolute",
              top: 40,
              right: 20,
              paddingHorizontal: 10,
              paddingVertical: 8,
              backgroundColor: "#0008",
              borderRadius: 999,
              zIndex: 2,
            }}
          >
            <Ionicons name="close" size={22} color="#fff" />
          </Pressable>

          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            {factImage ? (
              typeof factImage === "string" ? (
                <Image source={{ uri: factImage }} style={{ width: "100%", height: "100%" }} contentFit="contain" />
              ) : (
                <Image source={factImage} style={{ width: "100%", height: "100%" }} contentFit="contain" />
              )
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 16, paddingBottom: 16, marginBottom: 8 },
  heroRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 72, height: 72, borderRadius: 36 },
  name: { fontSize: 24, fontWeight: "800" },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 14 },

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
});
