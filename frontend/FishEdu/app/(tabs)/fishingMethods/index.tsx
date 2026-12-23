
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router } from "expo-router";

import BackButton from "@/app/components/ui/BackButton";
import FishingMethodList from "@/app/components/FishingMethods/FishingMethodList";

import { useFetchFishingMethods } from "@/app/hooks/useFetchFishingMethods/useFetchFishingMethods";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import { getTranslation } from "@/app/utils/translation/getTranslation";

import type { FishingMethodId } from "@/app/types/fishingMethods";

export default function FishingMethodsScreen() {
  const { colors } = useTheme();
  const { languageCode } = useLanguage();

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetchFishingMethods();

  const methods = data ?? [];

  const handleSelectMethod = (id: FishingMethodId) => {
    router.push({
      pathname: "/(tabs)/fishingMethods/[id]",
      params: {
        id: id.toString(),
      },
    });
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background.app },
      ]}
    >
      <BackButton
        label={getTranslation("fishingMethods.back", languageCode)}
        onPress={() => router.replace("/(tabs)")}
        variant="text"
      />

      <Text
        style={[
          styles.title,
          { color: colors.text.main },
        ]}
      >
        {getTranslation("home.button.fishingMethods", languageCode)}
      </Text>

      {loading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />
        </View>
      ) : error ? (
        <View style={styles.stateContainer}>
          <Text
            style={[
              styles.stateText,
              { color: colors.text.muted },
            ]}
          >
            {getTranslation("fishingMethods.loadError", languageCode)}
          </Text>

          <Pressable
            onPress={() => refetch()}
            style={[
              styles.retryButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text
              style={[
                styles.retryText,
                { color: colors.text.onPrimary },
              ]}
            >
              {getTranslation("fishingMethods.retry", languageCode)}
            </Text>
          </Pressable>
        </View>
      ) : methods.length === 0 ? (
        <View style={styles.stateContainer}>
          <Text
            style={[
              styles.stateText,
              { color: colors.text.muted },
            ]}
          >
            {getTranslation("fishingMethods.empty", languageCode)}
          </Text>
        </View>
      ) : (
        <FishingMethodList
          data={methods}
          onSelect={handleSelectMethod}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 12,
    marginBottom: 20,
  },
  stateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  stateText: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },
  retryText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
