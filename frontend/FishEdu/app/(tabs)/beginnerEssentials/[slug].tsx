
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import Container from "@/app/components/ui/Container";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

export default function BeginnerEssentialsDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { language } = useLanguage();
  const { colors } = useTheme();

  const title =
    slug === "fishHandling"
      ? getTranslation("beginnerEssentials.fishHandling", language)
      : slug === "glossary"
        ? getTranslation("beginnerEssentials.glossary", language)
        : slug === "equipment"
          ? getTranslation("beginnerEssentials.equipment", language)
          : "";

  return (
    <Container>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.text.main }]}>
          {title}
        </Text>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
});
