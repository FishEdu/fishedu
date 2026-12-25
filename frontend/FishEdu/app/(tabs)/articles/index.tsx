import { router } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Container from "@/app/components/ui/Container";

import ArticleCard from "@/app/components/Article/ArticleCard";
import { useFetchArticles } from "@/app/hooks/useFetchArticles/useFetchArticles";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";


export default function ArticlesHome() {
  const { languageCode } = useLanguage();
  const { colors } = useTheme();

  const { data, error, loading, refetch } = useFetchArticles()
 

  return (
    <Container>
      <Text style={[styles.pageTitle, { color: colors.text.main }]}>
        {languageCode === "pl" ? "Artykuły" : "Articles"}
      </Text>

      {loading && data.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error && data.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: colors.danger }}>
            {languageCode === "pl"
              ? "Nie udało się załadować artykułów."
              : "Unable to load articles."}
          </Text>

          <Text
            onPress={refetch}
            style={[styles.retry, { color: colors.primary }]}
          >
            {languageCode === "pl" ? "Spróbuj ponownie" : "Try again"}
          </Text>
        </View>
      ) : data.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: colors.text.muted }}>
            {languageCode === "pl"
              ? "Brak dostępnych artykułów."
              : "No articles available."}
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {data.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/articles/[id]',
                  params: { id: String(article.id) },
                })
              }
            />
          ))}
        </ScrollView>
      )}
    </Container>
  );
}

const styles = StyleSheet.create({
  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 8,
  },
  list: {
    gap: 12,
    paddingVertical: 20,
    paddingBottom: 30,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  retry: {
    marginTop: 12,
    fontWeight: "600",
  },
});