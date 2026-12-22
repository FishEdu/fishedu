
import { Cache, CacheEntry } from "@/app/types/cache"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { STALE_TIME } from "../constants/cache"
import { LanguageCode } from "../constants/language"

const KEY = "APP_CACHE"

export async function getCache<T>(): Promise<Cache<T> | null> {
  try {
    const item = await AsyncStorage.getItem(KEY)

    if (!item) {
      console.info("[Cache] No cache found in storage")
      return null
    }

    const cache = JSON.parse(item) as Cache<T>

    console.info("[Cache] Cache successfully retrieved")

    return cache
  } catch (error) {
    console.error("[Cache] Failed to retrieve or parse cache:", error)
    return null
  }
}

export async function saveCache<T>(cache: Cache<T> | null): Promise<void> {
  if (cache === null) {
    console.warn("[Cache] Cannot save an empty cache")
    return
  }

  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(cache))

    console.info("[Cache] Cache successfully saved")
  } catch (error) {
    console.error("[Cache] Failed to save cache:", error)
    throw error
  }
}

export function createCache<T>(
  oldCache: Cache<T> | null,
  localStorageId: string,
  apiData: T[],
  language: LanguageCode
): Cache<T> {
  const newCache: Cache<T> = {
    ...oldCache,
    [localStorageId]: {
      ...oldCache?.[localStorageId],
      [language]: {
        value: apiData,
        lastSaveTime: Date.now(),
      },
    },
  } as Cache<T>

  console.info("[Cache] Cache entry created:", {
    localStorageId,
    language,
    itemCount: apiData.length,
  })

  return newCache
}

export function isCacheValid<T>(
  cacheEntry: CacheEntry<T> | undefined
): boolean {
  if (!cacheEntry) {
    console.info("[Cache] Cache entry does not exist")
    return false
  }

  const age = Date.now() - cacheEntry.lastSaveTime

  const isValid =
    age >= 0 &&
    age < STALE_TIME &&
    Array.isArray(cacheEntry.value)

  console.info("[Cache] Cache validation:", {
    isValid,
    ageInMilliseconds: age,
    staleTime: STALE_TIME,
  })

  return isValid
}

export function getCacheEntry<T>(
  cache: Cache<T> | null,
  localStorageId: string,
  language: LanguageCode
): CacheEntry<T> | undefined {
  const entry = cache?.[localStorageId]?.[language]

  if (!entry) {
    console.info("[Cache] Entry not found:", {
      localStorageId,
      language,
    })
  }

  return entry
}
