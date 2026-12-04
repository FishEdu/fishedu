import Container from "@/app/components/ui/Container";
import BackButton from "@/app/components/ui/BackButton";
import RecipeContent from "@/app/components/RecipesSearch/RecipeContent";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { id } from "zod/v4/locales";

type LocalSearchParams = { id: string; name: string; content: string };

export default function RecipeScreen() {
  const { language } = useLanguage();
  const { colors } = useTheme()
  const styles = createStyles(colors)
  const {id, name, content } = useLocalSearchParams<LocalSearchParams>();
  return (
    <ScrollView style={styles.screen}>
      <Container>
        <>
          <BackButton 
            variant="text" 
            label={getTranslation("common.back", language)} 
            onPress={() => router.back()} 
          />
          <RecipeContent 
            id={id}
            name={name} 
            content={content} 
          />
        </>
      </Container>
    </ScrollView>
  );
}

const createStyles = (colors: AppColors) => StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.app,
  },
});
