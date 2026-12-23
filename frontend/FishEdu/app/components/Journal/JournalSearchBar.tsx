
import type { JournalSearchMode } from "@/app/services/journal/localJournalService";
import type { AppColors } from "@/app/constants/theme";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import { getTranslation } from "@/app/utils/translation/getTranslation";

import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import SearchField from "@/app/components/ui/SearchField";

type Props = {
  query: string;
  mode: JournalSearchMode;
  onQueryChange: (query: string) => void;
  onModeChange: (mode: JournalSearchMode) => void;
};

export default function JournalSearchBar({
  query,
  mode,
  onQueryChange,
  onModeChange,
}: Props) {
  const { colors } = useTheme();
  const { languageCode } = useLanguage();
  const styles = createStyles(colors);

  const modes: {
    value: JournalSearchMode;
    key:
      | "journal.filter.all"
      | "journal.filter.fish"
      | "journal.filter.spot";
    icon: "search" | "fish-outline" | "location-outline";
  }[] = [
    {
      value: "all",
      key: "journal.filter.all",
      icon: "search",
    },
    {
      value: "fish",
      key: "journal.filter.fish",
      icon: "fish-outline",
    },
    {
      value: "spot",
      key: "journal.filter.spot",
      icon: "location-outline",
    },
  ];

  return (
    <View style={styles.container}>
      <SearchField
        value={query}
        onChangeText={onQueryChange}
        placeholder={getTranslation("journal.search", languageCode)}
        onClear={() => onQueryChange("")}
        clearLabel={getTranslation(
          "journal.clearSearch",
          languageCode
        )}
      />

      <View style={styles.filters}>
        {modes.map((item) => (
          <Pressable
            key={item.value}
            accessibilityRole="button"
            onPress={() =>
              onModeChange(
                mode === item.value ? "all" : item.value
              )
            }
            style={[
              styles.filter,
              mode === item.value && styles.filterActive,
            ]}
          >
            <Ionicons
              name={item.icon}
              size={15}
              color={
                mode === item.value
                  ? colors.primary
                  : colors.text.muted
              }
            />

            <Text
              style={[
                styles.filterText,
                mode === item.value && styles.filterTextActive,
              ]}
            >
              {getTranslation(item.key, languageCode)}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      gap: 10,
      marginBottom: 16,
    },
    filters: {
      flexDirection: "row",
      gap: 8,
    },
    filter: {
      alignItems: "center",
      backgroundColor: colors.background.card,
      borderColor: colors.border.card,
      borderRadius: 14,
      borderWidth: 1,
      flexDirection: "row",
      gap: 5,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    filterActive: {
      backgroundColor: colors.background.primarySoft,
      borderColor: colors.primary,
    },
    filterText: {
      color: colors.text.muted,
      fontSize: 12,
      fontWeight: "600",
    },
    filterTextActive: {
      color: colors.primary,
    },
  });
