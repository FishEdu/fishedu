import { FishGetResponse } from "@/app/api/fish"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"


export const useFetchFish = (name: string | undefined, isConnected: boolean | undefined) => {
  const { language } = useLanguage()
   
  const normalizedName = name?.trim();

  const endpoint = normalizedName
    ? `fish/search/${encodeURIComponent(normalizedName)}`
    : "fish";

  const {
    data,
    error,
    loading
  } = useFetchQuery<FishGetResponse>({
    endpoint: endpoint,
    localStorageId: 'fish',
    language,
    isConnected
  })

  return { 
    data,
    error,
    loading,
    fetchFish: useFetchFish 
  }
}