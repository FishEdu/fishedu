import { EcoTipsGetResponse } from "@/app/api/ecoTips"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"
import { useNetworkState } from "expo-network"

export const useFetchEcoTips = () => {
  const { language } = useLanguage()
  const networkState = useNetworkState()

  const { data } = useFetchQuery<EcoTipsGetResponse>({
    endpoint: "ecoTips",
    localStorageId: "ecoTips",
    language,
    isConnected: networkState.isConnected,
  })

  return { data }
}