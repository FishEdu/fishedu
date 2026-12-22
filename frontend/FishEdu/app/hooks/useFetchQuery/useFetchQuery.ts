
import { fetchData } from "@/app/services/api"
import {
  createCache,
  getCache,
  getCacheEntry,
  isCacheValid,
  saveCache,
} from "@/app/services/storage"
import { CacheEntry } from "@/app/types/cache"
import { FetchQueryArguments } from "@/app/types/fetch"
import { UseFetchQueryReturn } from "@/app/types/useFetchQueryReturn"
import { getBaseApiUrl } from "@/app/utils/getBaseApiUrl"
import { useNetworkState } from "expo-network"
import { useFocusEffect } from "expo-router"
import { useCallback, useState } from "react"

export function useFetchQuery<T>({
  endpoint,
  localStorageId,
  language,
}: FetchQueryArguments): UseFetchQueryReturn<T> {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const {isConnected} = useNetworkState()

  useFocusEffect(
    useCallback(() => {
      let isActive = true

      console.info(`[useFetchQuery] Screen focused: ${localStorageId}`)
      console.info(`[useFetchQuery] Endpoint: ${endpoint}`)
      console.info(`[useFetchQuery] Language: ${language}`)
      console.info(`[useFetchQuery] Connected: ${isConnected}`)

      async function loadData() {
        console.info("[useFetchQuery] Starting data loading")

        setLoading(true)
        setError(null)

        try {
          if (!language) {
            console.warn("[useFetchQuery] Language not found")
            throw new Error("Language not found")
          }

          console.info("[useFetchQuery] Retrieving cache...")

          const cache = await getCache<T>()

          console.info("[useFetchQuery] Cache retrieved")

          const cachedEntry: CacheEntry<T> | undefined =
            getCacheEntry(cache, localStorageId, language)

          const cacheValid = isCacheValid<T>(cachedEntry)

          console.info("[useFetchQuery] Cache status:", {
            entryExists: !!cachedEntry,
            cacheValid,
          })

          if (!isConnected && cacheValid && cachedEntry) {
            console.info(
              "[useFetchQuery] Offline mode: using cached data"
            )

            if (isActive) {
              setData(cachedEntry.value)
            }

            return
          }

          if (!isConnected) {
            console.warn(
              "[useFetchQuery] No internet connection and no valid cache available"
            )

            if (isActive) {
              setData([])
            }

            return
          }

          if (cacheValid && cachedEntry) {
            console.info(
              "[useFetchQuery] Cache hit: using cached data instead of API request"
            )

            if (isActive) {
              setData(cachedEntry.value)
            }

            return
          }

          // Online without valid cache
          console.info(
            "[useFetchQuery] Cache miss: fetching data from API"
          )

          const url = `${getBaseApiUrl()}/${endpoint}`

          console.info("[useFetchQuery] API request:", url)

          const apiData = await fetchData<T>(url, language)

          if (!isActive) {
            console.warn(
              "[useFetchQuery] Request completed but screen is no longer active. Ignoring response."
            )
            return
          }

          console.info("[useFetchQuery] API request successful:", {
            receivedItems: apiData.length,
          })

          setData(apiData)

          console.info("[useFetchQuery] Updating local cache...")

          const newCache = createCache<T>(
            cache,
            localStorageId,
            apiData,
            language
          )

          await saveCache(newCache)

          console.info("[useFetchQuery] Cache successfully updated")

        } catch (err) {
          if (isActive) {
            console.error("[useFetchQuery] Data loading failed:", err)
            setError(err as Error)
          }
        } finally {
          if (isActive) {
            console.info("[useFetchQuery] Loading finished")
            setLoading(false)
          } else {
            console.warn(
              "[useFetchQuery] Loading finished, but screen is no longer active"
            )
          }
        }
      }

      loadData()

      return () => {
        console.info(
          `[useFetchQuery] Screen unfocused: ${localStorageId}`
        )

        isActive = false
      }
    }, [endpoint, localStorageId, language, isConnected])
  )

  return {
    data,
    loading,
    error,
  }
}
