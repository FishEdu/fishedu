
import { ProtectedCatchGetResponse } from "@/app/api/protectedCatch";
import { LanguageCode } from "@/app/constants/language";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchApi } from "../fetchApi";

export type ProtectedCatchLocalStorage = {
  protectedCatches: Partial<
    Record<LanguageCode, ProtectedCatchGetResponse[]>
  >;
  lastSaveTime: number;
};

export type FetchProtectedCatchesReturn = {
  protectedCatches: ProtectedCatchGetResponse[];
  isDataStale: boolean;
};

const PROTECTED_CATCH_STORAGE_KEY = "protectedCatches";
const LANGUAGE_STORAGE_KEY = "language";
const CACHE_VALIDITY_DURATION = 5 * 60 * 1000;
const DEFAULT_LANGUAGE: LanguageCode = "pl"  as LanguageCode;

const getStoredLanguage = async (): Promise<LanguageCode> => {
  const storedLanguage = await AsyncStorage.getItem(
    LANGUAGE_STORAGE_KEY
  );

  return (storedLanguage || DEFAULT_LANGUAGE) as LanguageCode;
};

const createEmptyCache = (): ProtectedCatchLocalStorage => ({
  protectedCatches: {},
  lastSaveTime: 0,
});

const readProtectedCatchCache =
  async (): Promise<ProtectedCatchLocalStorage> => {
    const rawCache = await AsyncStorage.getItem(
      PROTECTED_CATCH_STORAGE_KEY
    );

    if (!rawCache) {
      return createEmptyCache();
    }

    try {
      const parsedCache = JSON.parse(rawCache);

      return {
        protectedCatches: parsedCache?.protectedCatches ?? {},
        lastSaveTime:
          typeof parsedCache?.lastSaveTime === "number"
            ? parsedCache.lastSaveTime
            : 0,
      };
    } catch {
      console.warn(
        "[ProtectedCatch] Failed to parse local cache."
      );

      return createEmptyCache();
    }
  };

const saveProtectedCatchCache = async (
  cache: ProtectedCatchLocalStorage
): Promise<void> => {
  await AsyncStorage.setItem(
    PROTECTED_CATCH_STORAGE_KEY,
    JSON.stringify(cache)
  );
};

const isCacheStale = (lastSaveTime: number): boolean => {
  return Date.now() - lastSaveTime > CACHE_VALIDITY_DURATION;
};

const getCachedProtectedCatches = (
  cache: ProtectedCatchLocalStorage,
  language: LanguageCode
): ProtectedCatchGetResponse[] | null => {
  const cachedData = cache.protectedCatches[language];

  return Array.isArray(cachedData) ? cachedData : null;
};

const getLocalProtectedCatches = async (
  language: LanguageCode,
  isConnected: boolean | undefined
): Promise<FetchProtectedCatchesReturn | null> => {
  const cache = await readProtectedCatchCache();

  const cachedProtectedCatches = getCachedProtectedCatches(
    cache,
    language
  );

  if (cachedProtectedCatches === null) {
    return null;
  }

  const cacheIsStale = isCacheStale(cache.lastSaveTime);

  if (!cacheIsStale || isConnected === false) {
    return {
      protectedCatches: cachedProtectedCatches,
      isDataStale: cacheIsStale,
    };
  }

  return null;
};

const fetchProtectedCatchesFromApi = async (
  language: LanguageCode
): Promise<ProtectedCatchGetResponse[]> => {
  const queryParams = new URLSearchParams({
    language,
    publicationStatus: "published",
  });

  const response: unknown = await fetchApi(
    `protectedCatches?${queryParams.toString()}`
  );

  if (Array.isArray(response)) {
    return response as ProtectedCatchGetResponse[];
  }

  if (
    response &&
    typeof response === "object" &&
    "protectedCatch" in response &&
    Array.isArray(response.protectedCatch)
  ) {
    return response.protectedCatch as ProtectedCatchGetResponse[];
  }

  throw new Error(
    "API returned an invalid protectedCatches response."
  );
};

const saveProtectedCatchesToCache = async (
  language: LanguageCode,
  protectedCatches: ProtectedCatchGetResponse[]
): Promise<void> => {
  const cache = await readProtectedCatchCache();

  cache.protectedCatches[language] = protectedCatches;
  cache.lastSaveTime = Date.now();

  await saveProtectedCatchCache(cache);
};

export const fetchProtectedCatch = async (
  isConnected: boolean | undefined
): Promise<FetchProtectedCatchesReturn> => {
  const language = await getStoredLanguage();

  const localData = await getLocalProtectedCatches(
    language,
    isConnected
  );

  if (localData) {
    return localData;
  }

  if (isConnected === false) {
    return {
      protectedCatches: [],
      isDataStale: true,
    };
  }

  try {
    const protectedCatches = await fetchProtectedCatchesFromApi(
      language
    );

    await saveProtectedCatchesToCache(
      language,
      protectedCatches
    );

    return {
      protectedCatches,
      isDataStale: false,
    };
    
  } catch (error) {
    console.error(
      "[ProtectedCatch] Failed to fetch protected catches:",
      error
    );

    const cache = await readProtectedCatchCache();

    const cachedProtectedCatches = getCachedProtectedCatches(
      cache,
      language
    );

    if (cachedProtectedCatches !== null) {
      console.warn(
        "[ProtectedCatch] Falling back to stale local cache."
      );

      return {
        protectedCatches: cachedProtectedCatches,
        isDataStale: true,
      };
    }

    throw error;
  }
};
