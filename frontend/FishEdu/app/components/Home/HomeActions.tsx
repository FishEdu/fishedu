import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import HomeActionCard from "./HomeActionCard";
import { useNavigation, router } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";

export default function HomeActions() {
  const { language } = useLanguage();
  const navigation = useNavigation();
  const tabsNavigation = useNavigation("/(tabs)");

  return (
    <View style={styles.buttonsContainer}>
      <HomeActionCard
        prominent
        icon="library"
        label={getTranslation("home.button.begginerGuide", language)}
      />

      <HomeActionCard
        icon="leaf"
        label={getTranslation("home.button.ecoTips", language)}
        onPress={() => {
          Alert.alert("Test", "Kliknięcie kafelka działa!");
        }}
      />

      <HomeActionCard
        icon="book"
        label={getTranslation("home.button.fishingMethods", language)}
      />

      <HomeActionCard
        icon="receipt"
        label={getTranslation("home.button.recipes", language)}
        onPress={() => navigation.navigate("/(screens)/recipes/search" as never)}
      />

      <HomeActionCard
        icon="time"
        label={getTranslation("home.button.fishProtection", language)}
      />

      <HomeActionCard
        icon="star"
        label={getTranslation("home.button.saved", language)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttonsContainer: {
    flexDirection: "row",
    flexGrow: 1,
    flexWrap: "wrap",
    gap: 12,
  },
});