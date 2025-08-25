// app/_layout.tsx
import React from "react";
import { Tabs } from "expo-router";
import "../src/i18n/init"; // i18n initialisiert sich automatisch (Gerätesprache)
import { useTranslation } from "react-i18next";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useColorScheme } from "react-native";
import {
  ThemeProvider,
  DarkTheme as NavDarkTheme,
  DefaultTheme as NavLightTheme,
} from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const { t } = useTranslation();
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const isDark = useColorScheme() === "dark";

  if (!fontsLoaded) return null;

  // ein paar Design-Tokens, die zum Schema passen
  const C = {
    bg: isDark ? "#0b0f14" : "#ffffff",
    text: isDark ? "#ffffff" : "#111111",
    mut: isDark ? "#9aa0a6" : "#667085",
    border: isDark ? "#1f2933" : "#e5e7eb",
    accent: isDark ? "#7aa2ff" : "#1f6feb",
  };

  return (
    <ThemeProvider value={isDark ? NavDarkTheme : NavLightTheme}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Tabs
        screenOptions={({ route }) => ({
          // Header
          headerStyle: { backgroundColor: C.bg },
          headerTintColor: C.text,
          headerTitleStyle: { fontFamily: "Inter_700Bold", color: C.text },

          // Tabs
          tabBarActiveTintColor: C.accent,
          tabBarInactiveTintColor: C.mut,
          tabBarLabelStyle: { fontFamily: "Inter_600SemiBold" },
          tabBarStyle: {
            backgroundColor: C.bg,
            borderTopColor: C.border,
            borderTopWidth: 1,
            elevation: 8,
          },

          // Szene-Hintergrund (Screen-Container)
          sceneContainerStyle: { backgroundColor: C.bg },

          // Icons dynamisch (outline bei unfocused)
          tabBarIcon: ({ focused, size, color }) => {
            const map: Record<string, string> = {
              index: "home",
              resume: "document-text",
              projects: "briefcase",
              articles: "newspaper",
              contact: "mail",
            };
            const base = map[route.name] ?? "ellipse";
            const name = base + (focused ? "" : "-outline");
            return <Ionicons name={name as any} size={size} color={color} />;
          },
        })}
      >
        <Tabs.Screen name="index" options={{ title: t("nav.home") }} />
        <Tabs.Screen name="resume" options={{ title: t("nav.resume") }} />
        <Tabs.Screen name="projects" options={{ title: t("nav.projects") }} />
        <Tabs.Screen name="articles" options={{ title: t("nav.articles") }} />
        <Tabs.Screen name="contact" options={{ title: t("nav.contact") }} />
      </Tabs>
    </ThemeProvider>
  );
}
