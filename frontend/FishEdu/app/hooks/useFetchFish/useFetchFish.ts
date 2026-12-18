import { FishGetResponse } from "@/app/api/fish"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"


export const useFetchFish = (name: string | undefined) => {
  const { language } = useLanguage()
   
  const normalizedName = name?.trim();

  const endpoint = normalizedName
    ? `fish/search/${encodeURIComponent(normalizedName)}`
    : "fish";

  const {
    data
  } = useFetchQuery<FishGetResponse>({
    endpoint: endpoint,
    localStorageId: 'fish',
    language
  })

  return { 
    data,
    fetchFish: useFetchFish 
  }
}