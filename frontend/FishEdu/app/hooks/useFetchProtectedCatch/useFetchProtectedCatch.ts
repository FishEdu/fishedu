import { ProtectedCatchGetResponse } from "@/app/api/protectedCatch"
import { useFetchQuery } from "../useFetchQuery/useFetchQuery"
import { useLanguage } from "../useLanguage/useLanguage"


export const useFetchProtectedCatches = () => {
  const { language } = useLanguage()
  

  const endpoint =`protectedCatches?publicationStatus=published`;

  const {
    data,
    error,
    loading
  } = useFetchQuery<ProtectedCatchGetResponse>({
    endpoint: endpoint,
    localStorageId: 'protectedCatches',
    language,
  })

  return { 
    data,
    error,
    loading,
    fetchProtectedCatches: useFetchProtectedCatches
  }
}