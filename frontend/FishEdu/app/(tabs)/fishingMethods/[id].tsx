import { useEffect, useState } from "react";
import {ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View,} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import BackButton from "@/app/components/ui/BackButton";

import { useFetchFishingMethodDetails } from "@/app/hooks/useFetchFishingMethodDetails/useFetchFishingMethodDetails";
import { useTheme } from "@/app/hooks/useTheme/useTheme";
import Ionicons from "@expo/vector-icons/Ionicons";

import type {FishingSetup, FishingSetupItem, FishingSubmethod, } from "@/app/types/fishingMethods";
import { getTranslation } from "@/app/utils/translation/getTranslation";
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

export default function FishingMethodDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string | string[] }>();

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

  const [selectedSubmethodId, setSelectedSubmethodId] =
    useState<number | null>(null);

  const [expandedSetupIds, setExpandedSetupIds] =
    useState<number[]>([]);

  useEffect(() => {
    if (!method) return;

    setSelectedSubmethodId(method.submethods[0]?.id ?? null);
    setExpandedSetupIds([]);
  }, [method?.id]);

  const submethods = [...(method?.submethods ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order
  );

  const hasSubmethods = submethods.length > 0;

  const selectedSubmethod: FishingSubmethod | undefined =
    hasSubmethods
      ? submethods.find(
          (submethod) => submethod.id === selectedSubmethodId
        ) ?? submethods[0]
      : undefined;

  const setups: FishingSetup[] = [
    ...(hasSubmethods
      ? selectedSubmethod?.setups ?? []
      : method?.setups ?? []),
  ].sort((a, b) => a.sort_order - b.sort_order);

  const toggleSetup = (setupId: number) => {
    setExpandedSetupIds((previous) =>
      previous.includes(setupId)
        ? previous.filter((id) => id !== setupId)
        : [...previous, setupId]
    );
  };

  const renderSetupItem = (
    item: FishingSetupItem,
    index: number
  ) => (
    <View key={item.id} style={styles.itemRow}>
      <View
        style={[
          styles.itemNumber,
          { backgroundColor: colors.background.primarySoft },
        ]}
      >
        <Text
          style={[
            styles.itemNumberText,
            { color: colors.primary },
          ]}
        >
          {index + 1}
        </Text>
      </View>

      <View style={styles.itemContent}>
        <Text
          style={[
            styles.itemName,
            { color: colors.text.main },
          ]}
        >
          {item.name}
        </Text>

        {item.quantity ? (
          <Text
            style={[
              styles.itemQuantity,
              { color: colors.primary },
            ]}
          >
            {item.quantity}
          </Text>
        ) : null}

        {item.description ? (
          <Text
            style={[
              styles.itemDescription,
              { color: colors.text.muted },
            ]}
          >
            {item.description}
          </Text>
        ) : null}
      </View>
    </View>
  );

  const renderSetup = (setup: FishingSetup) => {
    const isExpanded = expandedSetupIds.includes(setup.id);

    const items = [...(setup.items ?? [])].sort(
      (a, b) => a.sort_order - b.sort_order
    );

    return (
      <View
        key={setup.id}
        style={[
          styles.setupCard,
          {
            backgroundColor: colors.background.card,
            borderColor: colors.border.card,
          },
        ]}
      >
        <Pressable
          onPress={() => toggleSetup(setup.id)}
          style={styles.setupHeader}
        >
          <View style={styles.setupHeaderContent}>
            <Text
              style={[
                styles.setupName,
                { color: colors.text.main },
              ]}
            >
              {setup.name}
            </Text>

            {setup.description ? (
              <Text
                style={[
                  styles.setupDescription,
                  { color: colors.text.muted },
                ]}
                numberOfLines={isExpanded ? undefined : 2}
              >
                {setup.description}
              </Text>
            ) : null}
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
              styles.setupItems,
              { borderTopColor: colors.border.subtle },
            ]}
          >
            <Text
              style={[
                styles.itemsTitle,
                { color: colors.text.main },
              ]}
            >
              {getTranslation("fishingMethods.setupComponents", languageCode)} ({items.length})
            </Text>

            {items.length > 0 ? (
              items.map(renderSetupItem)
            ) : (
              <Text
                style={[
                  styles.emptyText,
                  { color: colors.text.muted },
                ]}
              >
                {getTranslation("fishingMethods.emptySetupComponents", languageCode)}
              </Text>
            )}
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
            {getTranslation("fishingMethods.loadDetailsError", languageCode)}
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
            {getTranslation("fishingMethods.methodNotFound", languageCode)}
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
              {method.name}
            </Text>

            <Text
              style={[
                styles.methodDescription,
                { color: colors.text.muted },
              ]}
            >
              {method.description}
            </Text>
          </View>

          {hasSubmethods && (
            <View
              style={[
                styles.section,
                styles.submethodsSection,
                { borderTopColor: colors.border.subtle },
              ]}
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.tabsContainer}
              >
                {submethods.map((submethod) => {
                  const isSelected =
                    selectedSubmethod?.id === submethod.id;

                  return (
                    <Pressable
                      key={submethod.id}
                      onPress={() =>
                        setSelectedSubmethodId(submethod.id)
                      }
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
                        {submethod.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {selectedSubmethod?.description ? (
                <Text
                  style={[
                    styles.submethodDescription,
                    { color: colors.text.muted },
                  ]}
                >
                  {selectedSubmethod.description}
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
              {getTranslation("fishingMethods.setups", languageCode)}
            </Text>

            {setups.length > 0 ? (
              setups.map(renderSetup)
            ) : (
              <Text
                style={[
                  styles.emptyText,
                  { color: colors.text.muted },
                ]}
              >
              {getTranslation("fishingMethods.emptySetups", languageCode)}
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
  methodDescription: {
    fontSize: 15,
    lineHeight: 23,
  },
  section: {
    marginBottom: 28,
  },
  submethodsSection: {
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
  submethodDescription: {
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
    marginBottom: 6,
  },
  setupDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  expandButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  expandButtonText: {
    fontSize: 22,
    fontWeight: "500",
    lineHeight: 25,
  },
  setupItems: {
    borderTopWidth: 1,
    padding: 16,
  },
  itemsTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  itemNumber: {
    width: 27,
    height: 27,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  itemNumberText: {
    fontSize: 13,
    fontWeight: "700",
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 21,
  },
});