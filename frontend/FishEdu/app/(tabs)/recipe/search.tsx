import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";

import { RecipesGetResponse } from "@/app/api/recipes";
import RecipesList from "@/app/components/RecipesSearch/RecipesList";
import RecipesSearchBar from "@/app/components/RecipesSearch/RecipesSearchBar";
import Container from "@/app/components/ui/Container";
import BackButton from "@/app/components/ui/BackButton";
import { useFetchRecipes } from "@/app/hooks/useFetchRecipes/useFetchRecipes";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";


export default function RecipesSearch() {
  const recipes = useFetchRecipes();
  const { languageCode } = useLanguage();

  const [filteredRecipes, setFilteredRecipes] =
    useState<RecipesGetResponse[]>([]);

  useEffect(() => {
    setFilteredRecipes(recipes ?? []);
  }, [recipes]);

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
            label={getTranslation("recipes.search.backButton", languageCode)}
            onPress={() => router.replace("/")}
          />
        </View>

        <RecipesSearchBar
          allRecipes={recipes ?? []}
          setRecipes={setFilteredRecipes}
        />

        <RecipesList recipes={filteredRecipes} />
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  backButtonContainer: {
    marginBottom: 20,
  },
});