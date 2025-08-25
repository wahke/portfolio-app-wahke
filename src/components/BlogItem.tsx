// src/components/BlogItem.tsx
import React, { useMemo } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import type { SimplePost } from "../lib/types";
import { useThemeColors } from "../theme/colors";

/** ---- kleine Helpers: HTML → Plaintext ---- */
function stripHtml(html?: string) {
  if (!html) return "";
  // Gutenberg-Kommentare raus + Tags killen
  const noComments = html.replace(/<!--[\s\S]*?-->/g, "");
  const noTags = noComments.replace(/<[^>]*>/g, "");
  return noTags;
}
function decodeEntities(s: string) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    // numerische Entities (z.B. &#160;)
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
}
function htmlToText(html?: string) {
  const s = decodeEntities(stripHtml(html));
  // Whitespace säubern
  return s.replace(/\s+/g, " ").trim();
}

type Props = {
  post: SimplePost;
  onPress?: () => void;
};

export default function BlogItem({ post, onPress }: Props) {
  const C = useThemeColors();
  const router = useRouter();
  const go = onPress ?? (() => router.push(`/articles/${post.id}`));

  // Titel/Excerpt aufbereiten
  const titleText = useMemo(() => htmlToText(post.title), [post.title]);
  const excerptText = useMemo(() => htmlToText(post.excerpt || ""), [post.excerpt]);

  return (
    <Pressable
      onPress={go}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: C.card, borderColor: C.cardBorder },
        pressed && { opacity: 0.92 },
      ]}
    >
      {post.image ? (
        <Image source={{ uri: post.image }} style={styles.cover} contentFit="cover" transition={150} />
      ) : null}

      <View style={{ gap: 6 }}>
        <Text style={[styles.title, { color: C.text }]} numberOfLines={2}>
          {titleText}
        </Text>

        {!!excerptText && (
          <Text style={{ color: C.textMuted }} numberOfLines={3}>
            {excerptText}
          </Text>
        )}

        {!!post.date && (
          <Text style={{ color: C.textMuted, fontSize: 12 }}>
            {new Date(post.date).toLocaleDateString()}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    marginBottom: 12,
    overflow: "hidden",
  },
  cover: {
    width: "100%",
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 22,
  },
});
