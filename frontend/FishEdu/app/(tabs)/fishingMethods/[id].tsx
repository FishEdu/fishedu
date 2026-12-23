import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

import BackButton from "@/app/components/ui/BackButton";

import { useFetchFishingMethodDetails } from "@/app/hooks/useFetchFishingMethodDetails/useFetchFishingMethodDetails";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingRigApiResponse,
} from "@/app/types/fishingMethods";

import { getTranslation } from "@/app/utils/translation/getTranslation";

export default function FishingMethodDetailsScreen() {
  const { id } = useLocalSearchParams<{
    id: string | string[];
  }>();

  const parsedId = Number(Array.isArray(id) ? id[0] : id);

  const methodId =
    Number.isFinite(parsedId) && parsedId > 0
      ? parsedId
      : null;


  const { colors } = useTheme();
  const { languageCode } = useLanguage();

  const {
    data: method,
    loading,
    error,
    refetch,
  } = useFetchFishingMethodDetails(methodId);

  const [selectedTechniqueId, setSelectedTechniqueId] =
    useState<number | null>(null);

  const [expandedSetupIds, setExpandedSetupIds] =
    useState<number[]>([]);

  useEffect(() => {
    if (!method) return;

    setSelectedTechniqueId(
      method.techniques[0]?.id ?? null
    );

    setExpandedSetupIds([]);
  }, [method?.id]);

  const techniques = method?.techniques ?? [];

  const hasTechniques = techniques.length > 0;

  const selectedTechnique = hasTechniques
    ? techniques.find(
        (technique) => technique.id === selectedTechniqueId
      ) ?? techniques[0]
    : undefined;

  const rigs: FishingRigApiResponse[] = hasTechniques
    ? selectedTechnique?.rigs ?? []
    : method?.rigs ?? [];

  const toggleSetup = (setupId: number) => {
    setExpandedSetupIds((previous) =>
      previous.includes(setupId)
        ? previous.filter((id) => id !== setupId)
        : [...previous, setupId]
    );
  };

  const renderSetup = (rig: FishingRigApiResponse) => {
    const isExpanded = expandedSetupIds.includes(rig.id);

    return (
      <View
        key={rig.id}
        style={[
          styles.setupCard,
          {
            backgroundColor: colors.background.card,
            borderColor: colors.border.card,
          },
        ]}
      >
        <Pressable
          onPress={() => toggleSetup(rig.id)}
          style={styles.setupHeader}
        >
          <View style={styles.setupHeaderContent}>
            <Text
              style={[
                styles.setupName,
                { color: colors.text.main },
              ]}
            >
              {rig.title}
            </Text>
          </View>

          <View
            style={[
              styles.expandButton,
              { backgroundColor: colors.background.primarySoft },
            ]}
          >
            <Ionicons
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={20}
              color={colors.primary}
            />
          </View>
        </Pressable>

        {isExpanded && (
          <View
            style={[
              styles.setupContent,
              { borderTopColor: colors.border.subtle },
            ]}
          >
            <Text
              style={[
                styles.rigContent,
                { color: colors.text.muted },
              ]}
            >
              {rig.content}
            </Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background.app },
      ]}
    >
      <BackButton
        label={getTranslation("common.back", languageCode)}
        onPress={() => router.back()}
        variant="text"
      />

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
            {getTranslation(
              "fishingMethods.loadDetailsError",
              languageCode
            )}
          </Text>

          <Pressable
            onPress={refetch}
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
              Spróbuj ponownie
            </Text>
          </Pressable>
        </View>
      ) : !method ? (
        <View style={styles.stateContainer}>
          <Text
            style={[
              styles.stateText,
              { color: colors.text.muted },
            ]}
          >
            {getTranslation(
              "fishingMethods.methodNotFound",
              languageCode
            )}
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View style={styles.methodHeader}>
            <Text
              style={[
                styles.methodName,
                { color: colors.text.main },
              ]}
            >
              {method.title}
            </Text>

            <Text
              style={[
                styles.methodContent,
                { color: colors.text.muted },
              ]}
            >
              {method.content}
            </Text>
          </View>

          {hasTechniques && (
            <View
              style={[
                styles.section,
                styles.techniquesSection,
                { borderTopColor: colors.border.subtle },
              ]}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.tabsContainer}
              >
                {techniques.map((technique) => {
                  const isSelected =
                    selectedTechnique?.id === technique.id;

                  return (
                    <Pressable
                      key={technique.id}
                      onPress={() => {
                        setSelectedTechniqueId(technique.id);
                        setExpandedSetupIds([]);
                      }}
                      style={[
                        styles.tab,
                        {
                          borderBottomColor: isSelected
                            ? colors.primary
                            : "transparent",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          {
                            color: isSelected
                              ? colors.primary
                              : colors.text.muted,
                            fontWeight: isSelected ? "700" : "500",
                          },
                        ]}
                      >
                        {technique.title}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {selectedTechnique?.content ? (
                <Text
                  style={[
                    styles.techniqueContent,
                    { color: colors.text.muted },
                  ]}
                >
                  {selectedTechnique.content}
                </Text>
              ) : null}
            </View>
          )}

          <View style={styles.section}>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.text.main },
              ]}
            >
              {getTranslation(
                "fishingMethods.setups",
                languageCode
              )}
            </Text>

            {rigs.length > 0 ? (
              rigs.map(renderSetup)
            ) : (
              <Text
                style={[
                  styles.emptyText,
                  { color: colors.text.muted },
                ]}
              >
                {getTranslation(
                  "fishingMethods.emptySetups",
                  languageCode
                )}
              </Text>
            )}
          </View>
        </ScrollView>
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
  content: {
    paddingBottom: 32,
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
  methodHeader: {
    marginTop: 16,
    marginBottom: 28,
  },
  methodName: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 12,
  },
  methodContent: {
    fontSize: 15,
    lineHeight: 23,
  },
  section: {
    marginBottom: 28,
  },
  techniquesSection: {
    borderTopWidth: 1,
    paddingTop: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    flexGrow: 1,
    gap: 22,
    paddingBottom: 2,
  },
  tab: {
    paddingHorizontal: 2,
    paddingVertical: 10,
    borderBottomWidth: 2,
    alignItems: "center",
  },
  tabText: {
    fontSize: 17,
  },
  techniqueContent: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  setupCard: {
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden",
  },
  setupHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  setupHeaderContent: {
    flex: 1,
    paddingRight: 12,
  },
  setupName: {
    fontSize: 16,
    fontWeight: "700",
  },
  expandButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  setupContent: {
    borderTopWidth: 1,
    padding: 16,
  },
  rigContent: {
    fontSize: 14,
    lineHeight: 22,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
  },
});