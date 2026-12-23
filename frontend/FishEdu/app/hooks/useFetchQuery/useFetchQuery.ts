
import { fetchData } from "@/app/services/api";
import {
  createCache,
  getCache,
  getCacheEntry,
  isCacheValid,
  saveCache,
} from "@/app/services/storage";

import { CacheEntry } from "@/app/types/cache";
import { FetchQueryArguments } from "@/app/types/fetch";
import { UseFetchQueryReturn } from "@/app/types/useFetchQueryReturn";
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl";

import { useNetworkState } from "expo-network";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";

export function useFetchQuery<T>({
  endpoint,
  localStorageId,
  language,
}: FetchQueryArguments): UseFetchQueryReturn<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const [requestVersion, setRequestVersion] = useState(0);

  const forceFetchRef = useRef(false);

  const { isConnected } = useNetworkState();

  const refetch = useCallback(() => {
    forceFetchRef.current = true;
    setRequestVersion((previous) => previous + 1);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadData() {

        setLoading(true);
        setError(null);

        try {
          if (!language) {
            throw new Error("Language not found");
          }

          const cache = await getCache<T>();

          const cachedEntry: CacheEntry<T> | undefined =
            getCacheEntry(cache, localStorageId, language);

          const cacheValid = isCacheValid<T>(cachedEntry);

          if (!isConnected) {
            if (isActive) {
              setData(
                cacheValid && cachedEntry
                  ? cachedEntry.value
                  : []
              );
            }

            return;
          }


          const shouldForceFetch = forceFetchRef.current;
          forceFetchRef.current = false;

          if (
            !shouldForceFetch &&
            cacheValid &&
            cachedEntry
          ) {

            if (isActive) {
              setData(cachedEntry.value);
            }

            return;
          }

          const url = `${getBaseApiUrl()}/${endpoint}`;
          const apiData = await fetchData<T>(url, language);


          if (!isActive) {
            return;
          }

          console.info("[useFetchQuery] API request successful:", {
            receivedItems: apiData.length,
          });

          setData(apiData);

          const newCache = createCache<T>(
            cache,
            localStorageId,
            apiData,
            language
          );

          await saveCache(newCache);

          console.info("[useFetchQuery] Cache successfully updated");

        } catch (err) {
          if (isActive) {
            console.error("[useFetchQuery] Data loading failed:", err);
            setError(err as Error);
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      }

      loadData();

      return () => {
        isActive = false;
      };
    }, [
      endpoint,
      localStorageId,
      language,
      isConnected,
      requestVersion,
    ])
  );

  return {
    data,
    loading,
    error,
    refetch,
  };
}
