
import { AppColors } from "@/app/constants/theme";
import EducationFeedback from "@/app/components/Education/EducationFeedback";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useEducationPdf } from "@/app/hooks/useEducationPdf/useEducationPdf";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { PdfView } from "@kishannareshpal/expo-pdf";
import { StyleSheet, View } from "react-native";

export default function EducationPdfDocument({ url }: { url: string }) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const {
    loading,
    localUri,
    hasError,
    onError,
    viewerKey,
  } = useEducationPdf(url);

  if (hasError) {
    return (
      <EducationFeedback
        fullScreen={false}
        icon="document-text-outline"
        message={getTranslation("education.pdf.error", language)}
      />
    );
  }

  if (loading) {
    return (
      <EducationFeedback
        fullScreen={false}
        loading
        message={getTranslation("education.pdf.downloading", language)}
      />
    );
  }

  if (!localUri) {
    return null;
  }

  return (
    <View style={styles.viewport}>
      <PdfView
        key={`${localUri}-${viewerKey}`}
        uri={localUri}
        style={styles.pdf}
        onError={onError}
      />
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    viewport: {
      flex: 1,
      width: "100%",
      overflow: "hidden",
    },

    pdf: {
      flex: 1,
      width: "100%",
      backgroundColor: colors.background.app,
    },
  });
