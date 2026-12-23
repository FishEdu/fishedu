import { Pressable, StyleSheet, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingMethodId,
  FishingMethodSummary,
} from "@/app/types/fishingMethods";

import { getTranslation } from "@/app/utils/translation/getTranslation";

type Props = {
  method: FishingMethodSummary;
  onPress: (id: FishingMethodId) => void;
};

export default function FishingMethodListElement({
  method,
  onPress,
}: Props) {
  const { colors } = useTheme();
  const { languageCode } = useLanguage();

  return (
    <Pressable
      onPress={() => onPress(method.id)}
      style={[
        styles.card,
        {
          backgroundColor: colors.background.card,
          borderColor: colors.border.card,
        },
      ]}
    >
      <Text style={[styles.name, { color: colors.text.main }]}>
        {method.title}
      </Text>

      <Text
        style={[styles.description, { color: colors.text.muted }]}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {method.content}
      </Text>

      <View
        style={[
          styles.action,
          { backgroundColor: colors.background.primarySoft },
        ]}
      >
        <Text style={[styles.actionText, { color: colors.primary }]}>
          {getTranslation("fishingMethods.viewMethod", languageCode)}
        </Text>

        <Ionicons
          name="arrow-forward"
          size={16}
          color={colors.primary}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
  },
  action: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 14,
  },
  actionText: {
    fontSize: 13,
    fontWeight: "700",
  },
});