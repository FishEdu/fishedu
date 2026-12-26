
import Container from "@/app/components/ui/Container";
import { AppColors } from "@/app/constants/theme";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from "react-native";
import { useLanguage } from "../hooks/useLanguage/useLanguage";
import { getTranslation } from "../utils/translation/getTranslation";

export default function Index() {
  const { language } = useLanguage();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Container>
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>
            {getTranslation("home.welcome", language)} 👋
          </Text>

        </View>

 

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Odkrywaj
          </Text>

          <View style={styles.tilesContainer}>
            <ButtonRow>

              <Tile
                icon="fish"
                color={colors.primary}
                title= {getTranslation("tabs.fishSearch", language)}
                onPress={() => router.push("/(tabs)/fish/search")}
              />
              
              <Tile
                icon="receipt"
                color={colors.primary}
                title={getTranslation(
                  "home.button.recipes",
                  language
                )}
                onPress={() => router.push("/recipe/search")}
              />


            </ButtonRow>

            <ButtonRow>
              <Tile
                icon="book"
                color={colors.primary}
                title={getTranslation(
                  "fishingMethods.title",
                  language
                )}
                onPress={() =>
                  router.push("/(tabs)/fishingMethods")
                }
              />

              <Tile
                icon="leaf"
                color={colors.secondary}
                title={getTranslation(
                  "home.button.ecoTips",
                  language
                )}
                onPress={() => router.push("/ecoTips")}
              />


            </ButtonRow>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Twoje skróty
          </Text>

          <Pressable
            style={[styles.smallButton, { flex: 0, width: "48%" }]}
            onPress={() =>
              router.push("/(tabs)/favorite/favorites")
            }
          >
            <View style={styles.iconContainer}>
              <Ionicons
                name="star"
                size={28}
                color={colors.favorite}
              />
            </View>

            <Text style={styles.featuredTitle}>
              {getTranslation("home.button.saved", language)}
            </Text>
          </Pressable>
        </View>
    </ScrollView>
  </Container>
  );
}

function ButtonRow({
  children,
}: {
  children: ReactNode;
}) {
  const styles = useRowStyles();

  return (
    <View style={styles.row}>
      {children}
    </View>
  );
}

function useRowStyles() {
  const { colors } = useTheme();
  return createStyles(colors);
}

type TileProps = {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  color: string;
  title: string;
  onPress: () => void;
};

function Tile({
  icon,
  color,
  title,
  onPress,
}: TileProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Pressable
      style={styles.smallButton}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={25}
          color={color}
        />
      </View>

      <Text style={styles.buttonText}>
        {title}
      </Text>
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    page: {
      flexGrow: 1,
      paddingBottom: 28,
      gap: 24,
    },

    header: {
      marginBottom: 2,
    },

    heading: {
      color: colors.text.main,
      fontSize: 32,
      fontWeight: "700",
    },

    subtitle: {
      color: colors.text.muted,
      fontSize: 15,
      marginTop: 5,
    },

    section: {
      gap: 12,
    },

    sectionLabel: {
      color: colors.text.muted,
      fontSize: 12,
      fontWeight: "700",
      letterSpacing: 1.2,
    },

    sectionTitle: {
      color: colors.text.main,
      fontSize: 22,
      fontWeight: "700",
    },

    tilesContainer: {
      gap: 12,
    },

    row: {
      flexDirection: "row",
      width: "100%",
      columnGap: 12,
    },

    fullWidthButton: {
      width: "100%",
      height: 132,
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderWidth: 1,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 12,
      shadowColor: colors.text.main,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
    },

    smallButton: {
      flex: 1,
      minWidth: 0,
      height: 124,
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderWidth: 1,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 8,
      paddingVertical: 12,
      shadowColor: colors.text.main,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
    },

    iconContainer: {
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 7,
    },

    featuredTitle: {
      color: colors.text.main,
      fontSize: 19,
      fontWeight: "600",
      textAlign: "center",
    },

    description: {
      color: colors.text.muted,
      fontSize: 12,
      textAlign: "center",
      marginTop: 3,
    },

    buttonText: {
      color: colors.text.main,
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
      lineHeight: 21,
    },
  });
