
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";
import type {
  FishingMethodSummary,
} from "@/app/types/fishingMethods";
import { useFetchQuery } from "../useFetchQuery/useFetchQuery";

export const useFetchFishingMethods = () => {
  const { language } = useLanguage();
    const endpoints = 'fishingMethods/' + '?publicationStatus=published';
  
    const {
      data,
      error,
      loading
    } =
    useFetchQuery<FishingMethodSummary[]>({
      endpoint: endpoints,
      localStorageId: 'fishingMethodSummary',
      language,
    })
  
    return {
      data,
      error,
      loading,
      refetch: useFetchFishingMethods
    };
};