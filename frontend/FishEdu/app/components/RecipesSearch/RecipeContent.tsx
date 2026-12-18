import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";

type Props = {
  id: string;
  name: string;
  content: string;
  fish: string;
  ingredients: string;
  preparation: string;
  how_to_use: string;
  language: string;
};

type ChecklistState = {
  recipeId: string;
  values: Record<string, boolean>;
  loaded: boolean;
};

function normalizeLineBreaks(value: string): string {
  return (value ?? "")
  
    .replace(/\\r\\n/g, "\n")
    
    .replace(/\\n/g, "\n")
  
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");
}

function splitLines(value: string): string[] {
  return normalizeLineBreaks(value)
    .split("\n")
    .map(line => line.trim().replace(/^[-•*]\s*/, ""))
    .filter(Boolean);
}

export default function RecipeContent({
  id,
  name,
  content,
  fish,
  ingredients,
  preparation,
  how_to_use,
  language,
}: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const isEnglish = (language ?? "pl").toLowerCase().startsWith("en");

  const labels = isEnglish
    ? {
        description: "Description",
        recommendedFor: "Recommended for",
        ingredients: "Ingredients",
        preparation: "Preparation",
        howToUse: "How to use",
      }
    : {
        description: "Opis",
        recommendedFor: "Polecana na",
        ingredients: "Składniki",
        preparation: "Przygotowanie",
        howToUse: "Sposób użycia",
      };

  const fishLines = splitLines(fish);
  const ingredientLines = splitLines(ingredients);
  const preparationLines = splitLines(preparation);
  const howToUseLines = splitLines(how_to_use);

  const storageKey = `recipeIngredients:${id}`;

  const [checklist, setChecklist] = useState<ChecklistState | null>(null);

  useEffect(() => {
    let isActive = true;

    setChecklist({
      recipeId: id,
      values: {},
      loaded: false,
    });

    const loadChecklist = async () => {
      try {
        const saved = await AsyncStorage.getItem(storageKey);

        const values: Record<string, boolean> = saved
          ? JSON.parse(saved)
          : {};

        if (isActive) {
          setChecklist({
            recipeId: id,
            values,
            loaded: true,
          });
        }
      } catch (error) {
        console.error("Nie udało się wczytać składników:", error);

        if (isActive) {
          setChecklist({
            recipeId: id,
            values: {},
            loaded: true,
          });
        }
      }
    };

    loadChecklist();

    return () => {
      isActive = false;
    };
  }, [id, storageKey]);

  useEffect(() => {
    if (
      !checklist ||
      checklist.recipeId !== id ||
      !checklist.loaded
    ) {
      return;
    }

    AsyncStorage.setItem(
      storageKey,
      JSON.stringify(checklist.values)
    ).catch(error => {
      console.error("Nie udało się zapisać składników:", error);
    });
  }, [checklist, id, storageKey]);

  const isChecklistLoaded =
    checklist?.recipeId === id && checklist.loaded;

  const checkedIngredients =
    checklist?.recipeId === id ? checklist.values : {};

  const toggleIngredient = (itemKey: string) => {
    setChecklist(previous => {
      if (
        !previous ||
        previous.recipeId !== id ||
        !previous.loaded
      ) {
        return previous;
      }

      return {
        ...previous,
        values: {
          ...previous.values,
          [itemKey]: !previous.values[itemKey],
        },
      };
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>

      {!!content?.trim() && (
        <View style={styles.card}>
          <Text style={styles.heading}>{labels.description}</Text>
          <Text style={styles.content}>
            {normalizeLineBreaks(content).trim()}
          </Text>
        </View>
      )}

      {fishLines.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.heading}>{labels.recommendedFor}</Text>

          {fishLines.map((line, index) => (
            <View key={index} style={styles.lineRow}>
              <View style={styles.bullet} />
              <Text style={styles.content}>{line}</Text>
            </View>
          ))}
        </View>
      )}

      {ingredientLines.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.heading}>{labels.ingredients}</Text>

          {ingredientLines.map((line, index) => {
            const itemKey = String(index);
            const isChecked = !!checkedIngredients[itemKey];

            return (
              <Pressable
                key={itemKey}
                style={styles.lineRow}
                disabled={!isChecklistLoaded}
                onPress={() => toggleIngredient(itemKey)}
                accessibilityRole="checkbox"
                accessibilityLabel={line}
                accessibilityState={{
                  checked: isChecked,
                  disabled: !isChecklistLoaded,
                }}
              >
                <View
                  style={[
                    styles.checkbox,
                    isChecked && styles.checkboxChecked,
                  ]}
                >
                  {isChecked && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>

                <Text
                  style={[
                    styles.content,
                    isChecked && styles.checkedContent,
                  ]}
                >
                  {line}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}

      {preparationLines.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.heading}>{labels.preparation}</Text>

          {preparationLines.map((line, index) => (
            <View key={index} style={styles.lineRow}>
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>
                  {index + 1}
                </Text>
              </View>

              <Text style={styles.content}>
                {line.replace(/^\d+[.)]\s*/, "")}
              </Text>
            </View>
          ))}
        </View>
      )}

      {howToUseLines.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.heading}>{labels.howToUse}</Text>

          {howToUseLines.map((line, index) => (
            <View key={index} style={styles.lineRow}>
              <View style={styles.bullet} />
              <Text style={styles.content}>{line}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      paddingBottom: 24,
    },

    name: {
      fontSize: 28,
      fontWeight: "700",
      color: colors.text.main,
      marginVertical: 16,
    },

    card: {
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderWidth: 1,
      borderRadius: 16,
      padding: 16,
      marginBottom: 14,
    },

    heading: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.primary,
      marginBottom: 14,
      textTransform: "capitalize",
    },

    lineRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: 12,
    },

    checkbox: {
      width: 22,
      height: 22,
      borderWidth: 1.5,
      borderColor: colors.border.subtle,
      borderRadius: 5,
      marginRight: 11,
      alignItems: "center",
      justifyContent: "center",
    },

    checkboxChecked: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    checkmark: {
      color: colors.text.onPrimary,
      fontSize: 14,
      fontWeight: "700",
      lineHeight: 17,
    },

    checkedContent: {
      color: colors.text.muted,
      textDecorationLine: "line-through",
    },

    numberBadge: {
      width: 27,
      height: 27,
      borderRadius: 14,
      backgroundColor: colors.background.primarySoft,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 11,
    },

    numberText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: "700",
    },

    bullet: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.primary,
      marginTop: 8,
      marginRight: 11,
    },

    content: {
      flex: 1,
      fontSize: 16,
      lineHeight: 23,
      color: colors.text.main,
    },
  });