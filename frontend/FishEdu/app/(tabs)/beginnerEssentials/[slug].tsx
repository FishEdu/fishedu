
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import Container from "@/app/components/ui/Container";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

const pageTitles: Record<string, { pl: string; en: string }> = {
  fishHandling: {
    pl: "Jak obchodzić się z rybami",
    en: "How to handle fish",
  },
  glossary: {
    pl: "Podstawowy słownik wędkarski",
    en: "Basic fishing glossary",
  },
  equipment: {
    pl: "Niezbędne wyposażenie",
    en: "Essential fishing equipment",
  },
};

export default function BeginnerEssentialsDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { language } = useLanguage();
  const { colors } = useTheme();

  const page = pageTitles[slug];
  const title = page
    ? language === "en"
      ? page.en
      : page.pl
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
