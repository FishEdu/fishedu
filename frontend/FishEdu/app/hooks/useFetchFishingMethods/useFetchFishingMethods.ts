import { useCallback, useEffect, useState } from "react"

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage"
import { getFishingMethods } from "@/app/services/fishingMethodsService"

import type { FishingMethodsListResponse } from "@/app/types/fishingMethods"

export const useFetchFishingMethods = () => {
  const { language } = useLanguage()

  const [data, setData] = useState<FishingMethodsListResponse>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((previous) => previous + 1)
  }, [])

  useEffect(() => {
    let isActive = true

    const loadData = async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await getFishingMethods({
          language,
          publicationStatus: "published",
        })

        if (isActive) {
          setData(result)
        }
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error
              ? err
              : new Error("Nie udało się pobrać metod połowu")
          )
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isActive = false
    }
  }, [language, reloadKey])

  return {
    data,
    loading,
    error,
    refetch,
  }
}