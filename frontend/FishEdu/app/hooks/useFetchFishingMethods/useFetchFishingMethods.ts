import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useNetworkState } from "expo-network";

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import { getFishingMethods } from "@/app/services/fishingMethodsService";

import {
  createCache,
  getCache,
  getCacheEntry,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";

import type { CacheEntry } from "@/app/types/cache";

import type {
  FishingMethodSummary,
  FishingMethodsListResponse,
} from "@/app/types/fishingMethods";

export const useFetchFishingMethods = () => {
  const { language } = useLanguage();
  const { isConnected } = useNetworkState();

  const [data, setData] =
    useState<FishingMethodsListResponse>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((previous) => previous + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadData = async () => {
        setLoading(true);
        setError(null);

        try {
          if (!language) {
            throw new Error("Nie znaleziono języka.");
          }

          const localStorageId = "fishingMethods";

          const cache = await getCache<FishingMethodSummary>();

          const cachedEntry: CacheEntry<FishingMethodSummary> | undefined =
            getCacheEntry(cache, localStorageId, language);

          const cacheValid = isCacheValid(cachedEntry);

          if (!isConnected && cacheValid && cachedEntry) {
            if (isActive) {
              setData(cachedEntry.value);
            }

            return;
          }

          if (!isConnected) {
            if (isActive) {
              setData([]);
            }

            return;
          }


          if (cacheValid && cachedEntry) {
            if (isActive) {
              setData(cachedEntry.value);
            }

            return;
          }

          const result = await getFishingMethods({
            language,
            publicationStatus: "published",
          });

          if (!isActive) return;

          setData(result);

          const newCache = createCache(
            cache,
            localStorageId,
            result,
            language
          );

          await saveCache(newCache);
        } catch (err) {
          if (isActive) {
            setError(
              err instanceof Error
                ? err
                : new Error("Nie udało się pobrać metod połowu.")
            );
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      loadData();

      return () => {
        isActive = false;
      };
    }, [language, isConnected, reloadKey])
  );

  return {
    data,
    loading,
    error,
    refetch,
  };
};