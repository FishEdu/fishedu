import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingMethodDetailsData,
} from "@/app/types/fishingMethods";
import { useFetchQuery } from "../useFetchQuery/useFetchQuery";

export const useFetchFishingMethodDetails = (
  id: number | null
) => {
  const { language } = useLanguage();
  const endpoints = 'fishingMethods/' + id + '?publicationStatus=published';

  const {
    data,
    error,
    loading
  } =
  useFetchQuery<FishingMethodDetailsData>({
    endpoint: endpoints,
    localStorageId: 'fishingMethodDetails',
    language,
  })

  return {
    data,
    error,
    loading,
    refetch: useFetchFishingMethodDetails
  };
};
