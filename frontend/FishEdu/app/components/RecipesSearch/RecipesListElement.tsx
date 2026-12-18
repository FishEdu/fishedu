import { RecipesGetResponse } from "@/app/api/recipes";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { router } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

function getRecommendedFish(fish: string) {
  return (fish ?? "")
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map(item => item.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean)
    .join(" · ");
}

export default function RecipesListElement({
  id,
  name,
  content,
  fish,
  ingredients,
  preparation,
  how_to_use,
  language,
}: RecipesGetResponse) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const recommendedFish = getRecommendedFish(fish);

  const handlePress = () => {
    const recipeDetailsHref = {
      pathname: "/recipe/[id]",
      params: {
        id: String(id),
        name,
        content,
        fish,
        ingredients,
        preparation,
        how_to_use,
        language,
      },
    } as unknown as Parameters<typeof router.push>[0];

    router.push(recipeDetailsHref);
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name="fish-outline"
          size={27}
          color={colors.primary}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.name}>
          {name}
        </Text>

        {recommendedFish ? (
          <Text style={styles.description} numberOfLines={2}>
            {recommendedFish}
          </Text>
        ) : null}
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color={colors.primary}
      />
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background.card,
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      paddingVertical: 17,
      paddingHorizontal: 16,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.subtle,
    },

    containerPressed: {
      opacity: 0.75,
      transform: [{ scale: 0.99 }],
    },

    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: colors.background.primarySoft,
      alignItems: "center",
      justifyContent: "center",
    },

    textContainer: {
      flex: 1,
      minWidth: 0,
      gap: 5,
    },

    name: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "600",
      lineHeight: 22,
    },

    description: {
      color: colors.text.muted,
      fontSize: 13,
      lineHeight: 18,
    },
  });