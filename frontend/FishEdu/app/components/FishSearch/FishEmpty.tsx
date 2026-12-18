import { AppColors } from "@/app/constants/theme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

export default function FishEmpty() {
  const { colors } = useTheme()
  const { language } =useLanguage()
  const styles = createStyles(colors)

  return (
    <View style={styles.emptyState}>
      <Ionicons
        name="fish-outline"
        size={40}
        color={colors.text.muted}
      />
      <Text style={styles.feedback}>
        {getTranslation("fishSearch.fishNotFound", language)}
      </Text>
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          {getTranslation("fishSearch.results", language)}
        </Text>
      </View>
        <View style={styles.emptyState}>
          <Ionicons
            name="fish-outline"
            size={40}
            color={colors.text.muted}
          />
          <Text style={styles.feedback}>
            {getTranslation(
              "fishSearch.fishNotFound",
              language
            )}
          </Text>
        </View>
    </View>
  )
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    emptyState: {
      alignItems: "center",
      flex: 1,
      gap: 10,
      justifyContent: "center",
      paddingBottom: 80,
    },
    feedback: {
      color: colors.text.muted,
      fontSize: 16,
      textAlign: "center",
    },
     resultsHeader: {
      marginTop: 2,
    },
    resultsTitle: {
      color: colors.text.main,
      fontSize: 18,
      fontWeight: "700",
    },
});
