
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import Container from "@/app/components/ui/Container";
import BackButton from "@/app/components/ui/BackButton";
import EducationFeedback from "@/app/components/Education/EducationFeedback";
import EducationMaterialImage from "@/app/components/Education/EducationMaterialImage";
import EducationMaterialHeader from "@/app/components/Education/EducationMaterialHeader";
import EducationMaterialActions from "@/app/components/Education/EducationMaterialActions";
import EducationVideoView from "@/app/components/Education/EducationVideoView";
import { useFetchEducationMaterial } from "@/app/hooks/useFetchEducationMaterial/useFetchEducationMaterial";
import { useVideoURL } from "@/app/hooks/useVideoURL/useVideoURL";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function EducationMaterialDetails() {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { material, loading } = useFetchEducationMaterial(id, language);

  const videoUrl = useVideoURL(
    material?.type === "video" ? material.file_name : undefined
  );

  const styles = createStyles(colors);

  if (loading) {
    return (
      <EducationFeedback
        loading
        message={getTranslation("education.detail.loading", language)}
      />
    );
  }

  if (!material) {
    return (
      <EducationFeedback
        message={getTranslation("education.detail.unavailable", language)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
      >
        <Container topPadding={20}>
          <View style={styles.page}>
            <BackButton
              label={getTranslation("education.detail.back", language)}
              onPress={() =>
                router.replace("/(tabs)/education" as Parameters<typeof router.replace>[0])
              }
            />

            {material.type === "video" ? (
              <EducationVideoView url={videoUrl} />
            ) : (
              <EducationMaterialImage uri={material.image_url} />
            )}

            <EducationMaterialHeader material={material} />



            <EducationMaterialActions material={material} />
          </View>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {
      backgroundColor: colors.background.app,
      flex: 1,
    },
    content: {
      flexGrow: 1,
    },
    page: {
      gap: 20,
      paddingBlock: 24,
      paddingBottom: 28,
    },
    contentText: {
      color: colors.text.main,
      fontSize: 16,
      lineHeight: 25,
    },
  });
