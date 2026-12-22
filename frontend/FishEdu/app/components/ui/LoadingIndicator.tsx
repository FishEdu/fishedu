import { LanguageCode } from "@/app/constants/language";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

type LoadingIndicatorProps = {
  language: LanguageCode
}

export default function LoadingIndicator({
  language,
}: LoadingIndicatorProps) {
  
  const { colors } = useTheme()
  const styles = createStyles(colors)

  return (
     <View style={styles.loadingState}>
      <ActivityIndicator color={colors.primary} />
      <Text style={styles.feedback}>
        {getTranslation("common.loading", language)}
      </Text>
    </View>
  )
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    loadingState: {
      alignItems: "center",
      flex: 1,
      gap: 10,
      justifyContent: "center",
    },
    feedback: {
      color: colors.text.muted,
      fontSize: 16,
      textAlign: "center",
    },
});
