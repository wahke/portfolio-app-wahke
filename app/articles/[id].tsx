// app/articles/[id].tsx
import React, { useEffect, useMemo, useState } from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import {
  ScrollView,
  View,
  Text,
  useWindowDimensions,
  Platform,
} from "react-native";
import RenderHtml, {
  HTMLElementModel,
} from "react-native-render-html";
import * as Linking from "expo-linking";
import { fetchPost } from "../../src/lib/wordpress";
import { Image as ExpoImage } from "expo-image";
import WebView from "react-native-webview";
import { useThemeColors } from "../../src/theme/colors";

/** ---------- Helpers ---------- */

// Wählt bestes Bildattribut (Elementor/Lazy)
function pickImgSrc(attribs: Record<string, string | undefined>) {
  return (
    attribs["data-src"] ||
    attribs["data-lazy-src"] ||
    attribs["data-original"] ||
    attribs["src"] ||
    undefined
  );
}

// Ermittelt Bildgröße; fallback zu contentWidth × auto (mit 3:2 fallback)
function getImgSize(
  attribs: Record<string, string | undefined>,
  contentWidth: number
) {
  const w = Number(attribs.width) || contentWidth;
  const h =
    Number(attribs.height) ||
    Math.round((w * 2) / 3); // 3:2 fallback, falls keine Höhe angegeben
  return { w, h };
}

// 16:9-Fallback für iframes, wenn keine Höhe gesetzt
function getIframeHeight(
  attribs: Record<string, string | undefined>,
  contentWidth: number
) {
  const h = Number(attribs.height);
  if (h && !Number.isNaN(h)) return h;
  return Math.round((contentWidth * 9) / 16);
}

/** ---------- Component ---------- */

export default function ArticleDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [html, setHtml] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [image, setImage] = useState<string | undefined>(undefined);
  const [date, setDate] = useState<string>("");
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width - 32, 900);
  const C = useThemeColors();

  useEffect(() => {
    (async () => {
      const p = await fetchPost(Number(id));
      setTitle(p.title.replace(/<[^>]+>/g, "")); // strip tags
      const cleaned = (p.content ?? "").replace(/<!--.*?-->/gs, ""); // Gutenberg-Kommentare raus
      setHtml(cleaned);
      setImage(p.image);
      setDate(new Date(p.date).toLocaleDateString());
    })();
  }, [id]);

  /** ---------- Styles (Dark/Light via Theme) ---------- */
  const tagsStyles = useMemo(
    () => ({
      body: { color: C.text },
      p: { marginBottom: 12, lineHeight: 22, fontSize: 16, color: C.text },
      h2: {
        fontSize: 22,
        fontWeight: "700",
        marginTop: 16,
        marginBottom: 8,
        color: C.text,
      },
      h3: {
        fontSize: 18,
        fontWeight: "700",
        marginTop: 14,
        marginBottom: 6,
        color: C.text,
      },
      img: { borderRadius: 8, marginVertical: 8 },
      a: { textDecorationLine: "underline", color: C.accent },
      ul: { marginBottom: 12, paddingLeft: 18 },
      ol: { marginBottom: 12, paddingLeft: 18 },
      li: { marginBottom: 6, color: C.text },
      blockquote: {
        borderLeftWidth: 4,
        borderLeftColor: C.cardBorder,
        paddingLeft: 12,
        marginVertical: 12,
        opacity: 0.95,
      },
      pre: {
        backgroundColor: C.card,
        padding: 12,
        borderRadius: 8,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: C.cardBorder,
      },
      code: {
        color: C.text,
        fontFamily:
          Platform.select({
            ios: "Menlo",
            android: "monospace",
            default: "Courier",
          }) || "Courier",
      },
      figure: { marginVertical: 10 },
      figcaption: { textAlign: "center", fontStyle: "italic", opacity: 0.8, color: C.textMuted },

      table: {
        borderWidth: 1,
        borderColor: C.cardBorder,
        borderRadius: 6,
        overflow: "hidden",
        marginVertical: 10,
      },
      thead: { backgroundColor: C.card },
      th: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        backgroundColor: C.card,
        fontWeight: "700",
        borderRightWidth: 1,
        borderColor: C.cardBorder,
        color: C.text,
      },
      td: {
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderColor: C.cardBorder,
        color: C.text,
      },
      hr: {
        height: 1,
        backgroundColor: C.cardBorder,
        borderColor: C.cardBorder,
        marginVertical: 12,
      },
    }),
    [C]
  );

  // Elementor-Klassen hübscher & thematisiert
  const classesStyles = useMemo(
    () => ({
      "elementor-button": {
        backgroundColor: C.accent,
        color: "#fff",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 10,
        textAlign: "center",
        overflow: "hidden",
        alignSelf: "flex-start",
      },
      "elementor-button-link": {
        color: "#fff",
        textDecorationLine: "none",
        fontWeight: "700",
      },
      "wp-block-image": { marginVertical: 12 },
      "wp-caption": { opacity: 0.9, color: C.textMuted },
    }),
    [C]
  );

  /** ---------- Custom renderers ---------- */

  // Markiere iframe als "block" & undurchsichtig, damit unser Renderer greift
  const customHTMLElementModels = useMemo(
    () => ({
      iframe: HTMLElementModel.fromCustomModel({
        tagName: "iframe",
        contentModel: "mixed",
        isOpaque: true,
      }),
    }),
    []
  );

  const renderers = useMemo(
    () => ({
      // Bessere <img>-Unterstützung (expo-image + lazy attributes)
      img: ({ tnode }: any) => {
        const attribs = tnode?.domNode?.attribs ?? {};
        const uri = pickImgSrc(attribs);
        if (!uri) return null;
        const { w } = getImgSize(attribs, contentWidth);
        return (
          <ExpoImage
            source={{ uri }}
            style={{
              width: Math.min(w, contentWidth),
              aspectRatio: 3 / 2, // Platzhalter; contentFit="contain" skaliert korrekt
              borderRadius: 8,
              marginVertical: 8,
            }}
            contentFit="contain"
            transition={150}
            cachePolicy="disk"
          />
        );
      },

      // Iframe → WebView (z. B. YouTube, Google Maps Embed, Vimeo)
      iframe: ({ tnode }: any) => {
        const attribs = tnode?.domNode?.attribs ?? {};
        const src = attribs.src;
        if (!src) return null;
        const h = getIframeHeight(attribs, contentWidth);
        return (
          <View
            style={{
              width: contentWidth,
              height: h,
              marginVertical: 12,
              borderRadius: 8,
              overflow: "hidden",
              backgroundColor: C.card,
              borderWidth: 1,
              borderColor: C.cardBorder,
            }}
          >
            <WebView
              source={{ uri: src }}
              allowsFullscreenVideo
              javaScriptEnabled
              domStorageEnabled
              setSupportMultipleWindows={false}
              originWhitelist={["*"]}
              mediaPlaybackRequiresUserAction={false}
            />
          </View>
        );
      },
    }),
    [contentWidth, C]
  );

  return (
    <>
      <Stack.Screen options={{ title }} />
      <ScrollView style={{ backgroundColor: C.page }} contentContainerStyle={{ padding: 16 }}>
        {/* Header mit Titel, Datum und optionalem Titelbild */}
        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", marginBottom: 4, color: C.text }}>
            {title}
          </Text>
          {!!date && (
            <Text style={{ color: C.textMuted, marginBottom: 12 }}>{date}</Text>
          )}
          {image ? (
            <ExpoImage
              source={{ uri: image }}
              style={{
                width: "100%",
                height: Math.round((contentWidth * 9) / 16),
                borderRadius: 12,
                marginBottom: 12,
              }}
              contentFit="cover"
              transition={150}
            />
          ) : null}
        </View>

        {/* Inhalt */}
        <RenderHtml
          contentWidth={contentWidth}
          source={{ html }}
          tagsStyles={tagsStyles}
          classesStyles={classesStyles}
          renderers={renderers}
          customHTMLElementModels={customHTMLElementModels}
          defaultTextProps={{ selectable: true }}
          onLinkPress={(_, href) => Linking.openURL(href)}
          ignoredDomTags={["script", "style"]}
          enableExperimentalMarginCollapsing
        />
      </ScrollView>
    </>
  );
}
