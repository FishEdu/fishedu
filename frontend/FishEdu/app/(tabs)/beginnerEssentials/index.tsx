
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation"
import BackButton from "@/app/components/ui/BackButton"
import Container from "@/app/components/ui/Container";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

export default function BeginnerEssentialsHome() {
  const { languageCode } = useLanguage();
  const { colors } = useTheme();
  const { language } = useLanguage();
  const isEnglish = languageCode === "en";

  console.warn("BeginnerEssentialsHome rendered");
  const items = [
    {
      id: "ecoTips",
      title: getTranslation("beginnerEssentials.ecoTips", languageCode),
      onPress: () =>
        router.push({
          pathname: "/ecoTips",
          params: { from: "beginnerEssentials" },
        }),
    },
    {
      id: "fishHandling",
      title: getTranslation("beginnerEssentials.fishHandling", languageCode),
      onPress: () =>
        router.push({
          pathname: "/(tabs)/beginnerEssentials/[slug]",
          params: { slug: "fishHandling" },
        }),
    },
    {
      id: "glossary",
      title: getTranslation("beginnerEssentials.glossary", languageCode),
      onPress: () =>
        router.push({
          pathname: "/(tabs)/beginnerEssentials/[slug]",
          params: { slug: "glossary" },
        }),
    },
    {
      id: "equipment",
      title: getTranslation("beginnerEssentials.equipment", languageCode),
      onPress: () =>
        router.push({
          pathname: "/(tabs)/beginnerEssentials/[slug]",
          params: { slug: "equipment" },
        }),
    },
    {
      id: "recipes",
      title: getTranslation("beginnerEssentials.recipes", languageCode),
      onPress: () =>
        router.push({
          pathname: "/recipe/search",
          params: { from: "beginnerEssentials" },
        }),
    },
    {
      id: "protectedCatch",
      title: getTranslation("beginnerEssentials.protectedCatch", languageCode),
      onPress: () =>
        router.push("/(tabs)/beginnerEssentials/protectedCatch"),
    },
  ];

  return (
    <Container>

      <BackButton
        label={getTranslation("common.back", language)}
        onPress={() => router.replace("/(tabs)")}
        variant="text"
      />

      <Text style={[styles.pageTitle, { color: colors.text.main }]}>
        {getTranslation("beginnerEssentials.title", languageCode)}
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.card,
              {
                backgroundColor: colors.background.card,
                borderColor: colors.border.card,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.cardTitle,
                { color: colors.text.main },
              ]}
            >
              {item.title}
            </Text>

            <Ionicons
              name="chevron-forward"
              size={21}
              color={colors.text.muted}
            />
          </Pressable>
        ))}
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
    paddingVertical: 8,
    paddingBottom: 20,
    paddingTop: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 8,
  },
  card: {
    minHeight: 64,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
    marginRight: 12,
  },
});
