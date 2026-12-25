import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import BackButton from "@/app/components/ui/BackButton";
import Container from "@/app/components/ui/Container";

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

import ArticleContent from "@/app/components/Article/ArticleContent";
import { useFetchArticleById } from "@/app/hooks/useFetchArticles/useFetchArticleById";

export default function ArticleDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const numberId = Number(id)
  
  const { languageCode } = useLanguage();
  const { colors } = useTheme();

  const { article, loading, error, refetch } = useFetchArticleById(numberId)

  if (loading && !article) {
    return (
      <Container>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </Container>
    );
  }

  if (error && !article) {
    return (
      <Container>
        <BackButton
          label={languageCode === "pl" ? "Wróć" : "Back"}
          onPress={() => router.push('/(tabs)/articles/index')}
          variant="text"
        />

        <View style={styles.center}>
          <Text style={{ color: colors.danger }}>
            {languageCode === "pl"
              ? "Nie udało się załadować artykułu."
              : "Unable to load the article."}
          </Text>

          <Text
            onPress={() => refetch(numberId)}
            style={[styles.retry, { color: colors.primary }]}
          >
            {languageCode === "pl" ? "Spróbuj ponownie" : "Try again"}
          </Text>
        </View>
      </Container>
    );
  }

  if (!article) {
    return (
      <Container>
        <BackButton
          label={languageCode === "pl" ? "Wróć" : "Back"}
          onPress={() => router.push('/(tabs)/articles/index')}
          variant="text"
        />

        <View style={styles.center}>
          <Text style={{ color: colors.text.muted }}>
            {languageCode === "pl"
              ? "Nie znaleziono artykułu."
              : "Article not found."}
          </Text>
        </View>
      </Container>
    );
  }

  return (
    <Container>
      <BackButton
        label={languageCode === "pl" ? "Wróć" : "Back"}
        onPress={() => router.push('/(tabs)/articles')}
        variant="text"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.title, { color: colors.text.main }]}>
          {article.title}
        </Text>

        <Text style={[styles.date, { color: colors.text.muted }]}>
          {new Date(article.createdAt).toLocaleDateString(
            languageCode === "pl" ? "pl-PL" : "en-GB",
            {
              year: "numeric",
              month: "long",
              day: "numeric",
            }
          )}
        </Text>

        {article.articleTags?.length > 0 && (
          <View style={styles.tags}>
            {article.articleTags.map((tag) => (
              <View
                key={tag.id}
                style={[
                  styles.tag,
                  {
                    backgroundColor: colors.background.primarySoft,
                    borderColor: colors.border.subtle,
                  },
                ]}
              >
                <Text style={{ color: colors.primary, fontSize: 12 }}>
                  {tag.name}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.articleBody}>
          <ArticleContent content={article.content.content ?? []} />
        </View>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    lineHeight: 36,
  },
  date: {
    fontSize: 13,
    marginTop: 10,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  articleBody: {
    marginTop: 24,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  retry: {
    marginTop: 12,
    fontWeight: "600",
  },
});