import { ProtectedCatchGetResponse } from "@/app/api/protectedCatch"
import { useNetworkState } from "expo-network"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"


export const useFetchProtectedCatches = () => {
  const { language } = useLanguage()
  const networkState = useNetworkState()
  const isConnected = networkState.isConnected
  

  const endpoint =`protectedCatches?publicationStatus=published`;

  const {
    data,
    error,
    loading
  } = useFetchQuery<ProtectedCatchGetResponse>({
    endpoint: endpoint,
    localStorageId: 'protectedCatches',
    language,
    isConnected,
  })

  return { 
    data,
    error,
    loading,
    fetchProtectedCatches: useFetchProtectedCatches
  }
}