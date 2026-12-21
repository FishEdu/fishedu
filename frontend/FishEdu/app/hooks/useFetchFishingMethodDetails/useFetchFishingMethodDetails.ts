import { useCallback, useEffect, useState } from "react"

import { useLanguage } from "@/app/hooks/useLanguage/useLanguage"
import { getFishingMethodDetails } from "@/app/services/fishingMethodsService"

import type { FishingMethodDetailsResponse } from "@/app/types/fishingMethods"

export const useFetchFishingMethodDetails = (id: number | null) => {
  const { language } = useLanguage()

  const [data, setData] = useState<FishingMethodDetailsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => {
    setReloadKey((previous) => previous + 1)
  }, [])

  useEffect(() => {
    let isActive = true

    const loadData = async () => {
      if (id === null) {
        setData(null)
        setLoading(false)
        setError(null)
        return
      }

      setLoading(true)
      setError(null)
      setData(null)

      try {
        const result = await getFishingMethodDetails(id, {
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
              : new Error("Nie udało się pobrać szczegółów metody połowu")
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
  }, [id, language, reloadKey])

  return {
    data,
    loading,
    error,
    refetch,
  }
}