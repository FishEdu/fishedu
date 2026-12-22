import { StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";

import BackButton from "@/app/components/ui/BackButton";
import Container from "@/app/components/ui/Container";
import EcoTipsList from "@/app/components/EcoTips/EcoTipsList";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useFetchEcoTips } from "@/app/hooks/useFetchEcoTips/useFetchEcoTips";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

export default function EcoTips() {
  const { data: ecoTips } = useFetchEcoTips();
  const { colors } = useTheme();
  const { language } = useLanguage();
  const styles = createStyles(colors);

  const { from } = useLocalSearchParams<{ from?: string }>();

  const handleBack = () => {
    if (from === "beginnerEssentials") {
      router.replace("/(tabs)/beginnerEssentials");
    } else {
      router.replace("/(tabs)");
    }
  };

  return (
    <Container>
      <View style={styles.content}>
        <View style={styles.backButtonContainer}>
          <BackButton
            variant="text"
            label={getTranslation("common.back", language)}
            onPress={handleBack}
          />
        </View>

        <View style={styles.headingRow}>
          <View style={styles.headingIcon}>
            <Ionicons
              name="leaf-outline"
              size={27}
              color={colors.primary}
            />
          </View>

          <Text style={styles.heading}>
            {getTranslation("ecoTips.heading", language)}
          </Text>
        </View>

        <EcoTipsList tips={ecoTips ?? []} />
      </View>
    </Container>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    content: {
      flex: 1,
    },
    headingRow: {
      alignItems: "center",
      flexDirection: "row",
      gap: 14,
      marginBottom: 24,
    },
    headingIcon: {
      alignItems: "center",
      backgroundColor: colors.background.primarySoft,
      borderRadius: 17,
      height: 50,
      justifyContent: "center",
      width: 50,
    },
    heading: {
      color: colors.text.main,
      flex: 1,
      fontSize: 30,
      fontWeight: "800",
      lineHeight: 36,
    },
    backButtonContainer: {
      marginBottom: 20,
    },
  });