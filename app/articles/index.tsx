// app/articles/index.tsx  (oder dein aktueller Pfad)
import React, { useEffect, useState } from "react";
import { View, FlatList, RefreshControl } from "react-native";
import { useTranslation } from "react-i18next";
import Section from "../../src/components/Section";
import BlogItem from "../../src/components/BlogItem";
import { fetchPosts } from "../../src/lib/wordpress";
import type { SimplePost } from "../../src/lib/types";
import i18n from "../../src/i18n";
import { useThemeColors } from "../../src/theme/colors";

export default function ArticlesScreen() {
  const { t } = useTranslation();
  const C = useThemeColors();

  const [posts, setPosts] = useState<SimplePost[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchPosts({ page: 1, lang: i18n.language });
      setPosts(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [i18n.language]);

  return (
    <View style={{ flex: 1, backgroundColor: C.page }}>
      <Section title={t("articles.title")} />
      <FlatList
        style={{ backgroundColor: C.page }}
        contentContainerStyle={{ padding: 16 }}
        data={posts}
        keyExtractor={(p) => String(p.id)}
        renderItem={({ item }) => <BlogItem post={item} />}
        ListEmptyComponent={
          !loading ? (
            <View style={{ paddingVertical: 24 }}>
              <Section>
                <View>
                  <View>
                    {/* kurzer Hinweis, falls keine Artikel */}
                  </View>
                </View>
              </Section>
            </View>
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={load}
            tintColor={C.text}                // iOS Spinner
            colors={[C.text]}                  // Android Spinner
            progressBackgroundColor={C.card}   // Android Hintergr.
          />
        }
        showsVerticalScrollIndicator
      />
    </View>
  );
}
