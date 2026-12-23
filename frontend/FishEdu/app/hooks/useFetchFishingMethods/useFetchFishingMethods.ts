
import { useLanguage } from "@/app/hooks/useLanguage/useLanguage";

import type {
  FishingMethodSummary,
} from "@/app/types/fishingMethods";

import { useFetchQuery } from "../useFetchQuery/useFetchQuery";

export const useFetchFishingMethods = () => {
  const { language } = useLanguage();

  const {
    data,
    error,
    loading,
    refetch,
  } = useFetchQuery<FishingMethodSummary>({
    endpoint: "fishingMethods?publicationStatus=published",
    localStorageId: "fishingMethodSummary_v2",
    language,
  });

  return {
    data,
    error,
    loading,
    refetch,
  };
};
