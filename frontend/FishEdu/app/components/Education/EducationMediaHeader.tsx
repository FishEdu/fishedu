
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  onBack: () => void;
};

export default function EducationMediaHeader({ title, onBack }: Props) {
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={getTranslation("education.detail.back", language)}
        onPress={onBack}
        style={styles.backButton}
      >
        <Ionicons
          name="chevron-back"
          size={23}
          color={colors.text.main}
        />
        <Text style={styles.backText}>
          {getTranslation("education.detail.back", language)}
        </Text>
      </Pressable>

      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 14,
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    backButton: {
      alignItems: "center",
      alignSelf: "flex-start",
      flexDirection: "row",
      gap: 4,
      paddingVertical: 4,
    },
    backText: {
      color: colors.text.main,
      fontSize: 15,
    },
    title: {
      color: colors.text.main,
      fontSize: 22,
      fontWeight: "700",
    },
  });
