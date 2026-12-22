
import Container from "@/app/components/ui/Container";
import LoadingIndicator from "@/app/components/ui/LoadingIndicator";
import BackButton from "@/app/components/ui/BackButton";
import { AppColors } from "@/app/constants/theme";
import { useFetchProtectedCatches } from "@/app/hooks/useFetchProtectedCatch/useFetchProtectedCatch";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type EditedContentProps = {
  content: string;
};

const EditedContent = ({ content }: EditedContentProps) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const paragraphs = content
    .trim()
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <View style={styles.content}>
      {paragraphs.map((paragraph, index) => {
        const isBullet = paragraph.startsWith("•");
        const isNumbered = /^\d+\./.test(paragraph);

        return (
          <Text
            key={index}
            style={[
              styles.paragraph,
              isBullet && styles.bullet,
              isNumbered && styles.numbered,
            ]}
          >
            {paragraph}
          </Text>
        );
      })}
    </View>
  );
};

export default function ProtectedCatch() {
  const {
    data: protectedCatches,
    loading,
    error,
  } = useFetchProtectedCatches();

  const { language } = useLanguage();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Container>
      <BackButton
        label={getTranslation("common.back", language)}
        onPress={() => router.replace("/(tabs)/beginnerEssentials")}
        variant="text"
      />

      {loading ? (
        <LoadingIndicator language={language} />
      ) : error && protectedCatches.length === 0 ? (
        <View>
          <Text style={styles.failTitle}>
            {getTranslation(
              "beginnerEssentials.protectedCatch.errorTitle",
              language
            )}
          </Text>
          <Text style={styles.failContent}>
            {getTranslation(
              "beginnerEssentials.protectedCatch.errorMessage",
              language
            )}
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.container}>
          {protectedCatches?.map((section) => (
            <View key={section.id} style={styles.section}>
              <Text style={styles.title}>
                {section.sectionTitle}
              </Text>

              <EditedContent content={section.sectionContent} />
            </View>
          ))}
        </ScrollView>
      )}
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      paddingBottom: 32,
      paddingTop: 20,
    },
    section: {
      marginBottom: 64,
    },
    title: {
      fontWeight: "bold",
      fontSize: 24,
      paddingBottom: 12,
      color: colors.text.main,
    },
    content: {
      gap: 12,
    },
    paragraph: {
      fontSize: 16,
      lineHeight: 24,
      color: colors.text.main,
    },
    bullet: {
      paddingLeft: 8,
    },
    numbered: {
      fontWeight: "600",
      marginTop: 8,
    },
    failTitle: {
      color: colors.text.main,
      fontWeight: "700",
      fontSize: 24,
      marginBottom: 12,
    },
    failContent: {
      color: colors.text.muted,
      fontSize: 16,
    },
  });
