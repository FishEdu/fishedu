import { FishGetResponse } from "@/app/api/fish"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"

export const useFetchFish = (
  name: string | undefined,
  isConnected: boolean | undefined
) => {
  const { language } = useLanguage()

  const normalizedName = name?.trim()

  const endpoint = normalizedName
    ? `fish/search/${encodeURIComponent(normalizedName)}?language=${encodeURIComponent(language)}&publicationStatus=published`
    : `fish?language=${encodeURIComponent(language)}&publicationStatus=published`

  const {
    data,
    error,
    loading,
  } = useFetchQuery<FishGetResponse>({
    endpoint,
    localStorageId: normalizedName
      ? `fish_search_${normalizedName.toLowerCase()}`
      : "fish_all",
    language,
  })

  return {
    data,
    error,
    loading,
    fetchFish: useFetchFish,
  }
}