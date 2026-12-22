import { useCallback, useState } from "react";

import { useFocusEffect } from "expo-router";
import { useNetworkState } from "expo-network";

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import { getFishingMethodDetails } from "@/app/services/fishingMethodsService";

import {
  createCache,
  getCache,
  getCacheEntry,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";

import type { CacheEntry } from "@/app/types/cache";

import type {
  FishingMethodDetailsData,
} from "@/app/types/fishingMethods";

export const useFetchFishingMethodDetails = (
  id: number | null
) => {
  const { language } = useLanguage();
  const { isConnected } = useNetworkState();

  const [data, setData] =
    useState<FishingMethodDetailsData | null>(null);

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
        if (id === null) {
          setData(null);
          setLoading(false);
          setError(null);
          return;
        }

        setLoading(true);
        setError(null);

        try {
          if (!language) {
            throw new Error("Nie znaleziono języka.");
          }

          const localStorageId = `fishingMethodDetails_${id}`;

          const cache = await getCache<FishingMethodDetailsData>();

          const cachedEntry: CacheEntry<FishingMethodDetailsData> | undefined =
            getCacheEntry(cache, localStorageId, language);

          const cacheValid = isCacheValid(cachedEntry);

          if (!isConnected) {
            if (cacheValid && cachedEntry) {
              if (isActive) {
                setData(cachedEntry.value[0] ?? null);
              }
            } else if (isActive) {
              setData(null);
              setError(
                new Error("Brak internetu i zapisanych danych.")
              );
            }

            return;
          }

          if (cacheValid && cachedEntry) {
            if (isActive) {
              setData(cachedEntry.value[0] ?? null);
            }

            return;
          }

          const result = await getFishingMethodDetails(id, {
            language,
            publicationStatus: "published",
          });

          if (!isActive) return;

          setData(result);

          const newCache = createCache(
            cache,
            localStorageId,
            [result],
            language
          );

          await saveCache(newCache);
        } catch (err) {
          if (isActive) {
            setError(
              err instanceof Error
                ? err
                : new Error(
                    "Nie udało się pobrać szczegółów metody połowu."
                  )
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
    }, [id, language, isConnected, reloadKey])
  );

  return {
    data,
    loading,
    error,
    refetch,
  };
};